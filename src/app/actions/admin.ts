"use server";

import { prisma } from "@/lib/prisma";
import {
  requireAdmin,
  setSessionCookie,
  clearSessionCookie,
} from "@/lib/auth";
import { slugify } from "@/lib/format";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import sharp from "sharp";
import { redirect } from "next/navigation";

export type ActionState = { ok: boolean; error?: string } | null;

/* Simple brute-force guard: lock a username out after repeated failures.
   In-memory is fine — single instance, and the worst case of a restart
   is the counter resetting. */
const attempts = new Map<string, { count: number; lockedUntil: number }>();
const MAX_ATTEMPTS = 5;
const LOCK_MS = 10 * 60 * 1000;

function loginLocked(username: string): boolean {
  const a = attempts.get(username);
  if (!a) return false;
  if (a.lockedUntil > Date.now()) return true;
  if (a.lockedUntil && a.lockedUntil <= Date.now()) attempts.delete(username);
  return false;
}

function recordFailure(username: string) {
  const a = attempts.get(username) ?? { count: 0, lockedUntil: 0 };
  a.count += 1;
  if (a.count >= MAX_ATTEMPTS) {
    a.lockedUntil = Date.now() + LOCK_MS;
    a.count = 0;
  }
  attempts.set(username, a);
}

const UPLOAD_ROOT = process.env.UPLOAD_ROOT ?? path.join(process.cwd(), "uploads");
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".svg"]);

/* ---------------- Auth ---------------- */

export async function login(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (loginLocked(username)) {
    return { ok: false, error: "Too many failed attempts. Try again in 10 minutes." };
  }
  const user = await prisma.adminUser.findUnique({ where: { username } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    recordFailure(username);
    return { ok: false, error: "Invalid username or password." };
  }
  attempts.delete(username);
  await setSessionCookie(username);
  redirect("/admin");
}

export async function logout() {
  await clearSessionCookie();
  redirect("/admin/login");
}

/* ---------------- Uploads ---------------- */

async function saveUploadedFile(file: File, subdir: string): Promise<string | null> {
  if (!file || file.size === 0) return null;
  const ext = path.extname(file.name).toLowerCase() || ".jpg";
  if (!ALLOWED_EXT.has(ext)) return null;
  const dir = path.join(UPLOAD_ROOT, subdir);
  await fs.mkdir(dir, { recursive: true });
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  let buffer = Buffer.from(await file.arrayBuffer());
  // Trim dead padding — transparent margins on cutouts (or uniform borders)
  // otherwise make the subject render small and off-center.
  if (ext !== ".svg" && ext !== ".gif") {
    try {
      const trimmed = await sharp(buffer).trim({ threshold: 10 }).toBuffer();
      // Only keep the trim if it actually removed something meaningful
      if (trimmed.length !== buffer.length) buffer = trimmed;
    } catch {
      // non-trimmable image — keep original
    }
  }
  await fs.writeFile(path.join(dir, filename), buffer);
  return `/uploads/${subdir}/${filename}`;
}

async function uniqueSlug(
  base: string,
  exists: (slug: string) => Promise<boolean>
): Promise<string> {
  let slug = slugify(base) || crypto.randomBytes(4).toString("hex");
  let i = 2;
  while (await exists(slug)) slug = `${slugify(base)}-${i++}`;
  return slug;
}

/* ---------------- Carts ---------------- */

export async function saveCart(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim() || null;
  const name = String(formData.get("name") ?? "").trim();
  const brand = String(formData.get("brand") ?? "").trim();
  const model = String(formData.get("model") ?? "").trim();
  const year = parseInt(String(formData.get("year") ?? ""), 10);
  const price = parseFloat(String(formData.get("price") ?? ""));

  if (!name || !brand || !model || isNaN(year) || isNaN(price)) {
    return { ok: false, error: "Name, brand, model, year, and price are required." };
  }

  const data = {
    name,
    brand,
    model,
    year,
    price,
    condition: String(formData.get("condition") ?? "New"),
    status: String(formData.get("status") ?? "Available"),
    featured: formData.get("featured") === "on",
    seats: parseInt(String(formData.get("seats") ?? "4"), 10) || 4,
    powerType: String(formData.get("powerType") ?? "Electric"),
    battery: String(formData.get("battery") ?? "").trim() || null,
    range: String(formData.get("range") ?? "").trim() || null,
    topSpeed: String(formData.get("topSpeed") ?? "").trim() || null,
    color: String(formData.get("color") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim(),
    features: String(formData.get("features") ?? "").trim(),
  };

  let cartId = id;
  if (id) {
    await prisma.cart.update({ where: { id }, data });
  } else {
    const slug = await uniqueSlug(`${year} ${name}`, async (s) =>
      Boolean(await prisma.cart.findUnique({ where: { slug: s } }))
    );
    const maxOrder = await prisma.cart.aggregate({ _max: { displayOrder: true } });
    const created = await prisma.cart.create({
      data: { ...data, slug, displayOrder: (maxOrder._max.displayOrder ?? 0) + 1 },
    });
    cartId = created.id;
  }

  const files = formData.getAll("images") as File[];
  if (files.some((f) => f && f.size > 0)) {
    const maxSort = await prisma.cartImage.aggregate({
      where: { cartId: cartId! },
      _max: { sortOrder: true },
    });
    let sort = (maxSort._max.sortOrder ?? -1) + 1;
    for (const file of files) {
      const url = await saveUploadedFile(file, "carts");
      if (url) {
        await prisma.cartImage.create({ data: { cartId: cartId!, url, sortOrder: sort++ } });
      }
    }
  }

  revalidatePath("/");
  revalidatePath("/inventory");
  redirect("/admin/carts");
}

export async function deleteCart(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id) await prisma.cart.delete({ where: { id } });
  revalidatePath("/inventory");
  revalidatePath("/admin/carts");
}

export async function deleteCartImage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("imageActionId") ?? "");
  if (id) await prisma.cartImage.delete({ where: { id } });
  revalidatePath("/admin/carts");
}

export async function moveCartImage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("imageActionId") ?? "");
  const direction = String(formData.get("direction") ?? "");
  const image = await prisma.cartImage.findUnique({ where: { id } });
  if (!image) return;
  const siblings = await prisma.cartImage.findMany({
    where: { cartId: image.cartId },
    orderBy: { sortOrder: "asc" },
  });
  const index = siblings.findIndex((s) => s.id === id);
  const swapWith = direction === "up" ? siblings[index - 1] : siblings[index + 1];
  if (!swapWith) return;
  await prisma.$transaction([
    prisma.cartImage.update({ where: { id: image.id }, data: { sortOrder: swapWith.sortOrder } }),
    prisma.cartImage.update({ where: { id: swapWith.id }, data: { sortOrder: image.sortOrder } }),
  ]);
  revalidatePath("/admin/carts");
}

export async function moveCart(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const direction = String(formData.get("direction") ?? "");
  const cart = await prisma.cart.findUnique({ where: { id } });
  if (!cart) return;
  const neighbor = await prisma.cart.findFirst({
    where:
      direction === "up"
        ? { displayOrder: { lt: cart.displayOrder } }
        : { displayOrder: { gt: cart.displayOrder } },
    orderBy: { displayOrder: direction === "up" ? "desc" : "asc" },
  });
  if (!neighbor) return;
  await prisma.$transaction([
    prisma.cart.update({ where: { id: cart.id }, data: { displayOrder: neighbor.displayOrder } }),
    prisma.cart.update({ where: { id: neighbor.id }, data: { displayOrder: cart.displayOrder } }),
  ]);
  revalidatePath("/admin/carts");
  revalidatePath("/inventory");
  revalidatePath("/");
}

/* ---------------- Settings ---------------- */

export async function changePassword(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const username = await requireAdmin();
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (!current || !next || !confirm) {
    return { ok: false, error: "All fields are required." };
  }
  if (next.length < 10) {
    return { ok: false, error: "New password must be at least 10 characters." };
  }
  if (next !== confirm) {
    return { ok: false, error: "New passwords don't match." };
  }

  const user = await prisma.adminUser.findUnique({ where: { username } });
  if (!user || !(await bcrypt.compare(current, user.passwordHash))) {
    return { ok: false, error: "Current password is incorrect." };
  }

  await prisma.adminUser.update({
    where: { username },
    data: { passwordHash: await bcrypt.hash(next, 10) },
  });
  return { ok: true };
}

/* ---------------- Accessories ---------------- */

export async function saveAccessory(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim() || null;
  const name = String(formData.get("name") ?? "").trim();
  const price = parseFloat(String(formData.get("price") ?? ""));

  if (!name || isNaN(price)) {
    return { ok: false, error: "Name and price are required." };
  }

  const imageFile = formData.get("image") as File | null;
  const uploadedUrl = imageFile ? await saveUploadedFile(imageFile, "accessories") : null;

  const data = {
    name,
    price,
    category: String(formData.get("category") ?? "General").trim() || "General",
    inStock: formData.get("inStock") === "on",
    featured: formData.get("featured") === "on",
    description: String(formData.get("description") ?? "").trim(),
    ...(uploadedUrl ? { imageUrl: uploadedUrl } : {}),
  };

  if (id) {
    await prisma.accessory.update({ where: { id }, data });
  } else {
    const slug = await uniqueSlug(name, async (s) =>
      Boolean(await prisma.accessory.findUnique({ where: { slug: s } }))
    );
    await prisma.accessory.create({ data: { ...data, slug } });
  }

  revalidatePath("/");
  revalidatePath("/accessories");
  redirect("/admin/accessories");
}

export async function deleteAccessory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id) await prisma.accessory.delete({ where: { id } });
  revalidatePath("/accessories");
  revalidatePath("/admin/accessories");
}

/* ---------------- Inquiries ---------------- */

export async function updateInquiryStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "New");
  if (id) await prisma.inquiry.update({ where: { id }, data: { status } });
  revalidatePath("/admin/inquiries");
}

export async function deleteInquiry(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id) await prisma.inquiry.delete({ where: { id } });
  revalidatePath("/admin/inquiries");
}
