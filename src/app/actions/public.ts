"use server";

import { prisma } from "@/lib/prisma";

export type InquiryState = { ok: boolean; error?: string } | null;

export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const cartId = String(formData.get("cartId") ?? "").trim() || null;

  if (!name || !email || !message) {
    return { ok: false, error: "Please fill in your name, email, and message." };
  }

  await prisma.inquiry.create({
    data: { name, email, phone: phone || null, message, cartId },
  });

  return { ok: true };
}
