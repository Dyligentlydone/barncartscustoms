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

  const inquiry = await prisma.inquiry.create({
    data: { name, email, phone: phone || null, message, cartId },
  });

  // Notify the owners by email when Resend is configured. Failure here
  // must never lose the inquiry — it is already safe in the database.
  if (process.env.RESEND_API_KEY) {
    try {
      const cart = cartId
        ? await prisma.cart.findUnique({ where: { id: cartId }, select: { name: true, slug: true } })
        : null;
      const subject = cart
        ? `New inquiry: ${cart.name} — ${name}`
        : `New website inquiry — ${name}`;
      const lines = [
        `<strong>Name:</strong> ${escapeHtml(name)}`,
        `<strong>Email:</strong> ${escapeHtml(email)}`,
        phone ? `<strong>Phone:</strong> ${escapeHtml(phone)}` : null,
        cart ? `<strong>Cart:</strong> ${escapeHtml(cart.name)}` : null,
        `<strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}`,
      ].filter(Boolean);
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.INQUIRY_FROM_EMAIL ?? "Barn Carts Customs <onboarding@resend.dev>",
          to: [process.env.INQUIRY_TO_EMAIL ?? "info@barncartscustoms.com"],
          reply_to: email,
          subject,
          html: `<div style="font-family:sans-serif;line-height:1.6">${lines.join("<br/>")}</div>`,
        }),
      });
    } catch {
      // swallow — inquiry is already stored
    }
  }

  return { ok: true };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
