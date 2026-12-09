"use client";

import { useActionState } from "react";
import { submitInquiry, type InquiryState } from "@/app/actions/public";

export default function InquiryForm({
  cartId,
  defaultMessage,
}: {
  cartId?: string;
  defaultMessage?: string;
}) {
  const [state, action, pending] = useActionState<InquiryState, FormData>(
    submitInquiry,
    null
  );

  if (state?.ok) {
    return (
      <div className="border border-red/40 bg-red/10 p-8 text-center">
        <p className="font-display text-2xl font-semibold text-cream">
          Thank you — we&apos;ve received your inquiry.
        </p>
        <p className="mt-3 text-sm text-muted">
          A member of our team will reach out within one business day.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      {cartId && <input type="hidden" name="cartId" value={cartId} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-lux" htmlFor="name">Full Name *</label>
          <input id="name" name="name" required className="input-lux" placeholder="John Smith" />
        </div>
        <div>
          <label className="label-lux" htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" className="input-lux" placeholder="(555) 555-0199" />
        </div>
      </div>
      <div>
        <label className="label-lux" htmlFor="email">Email *</label>
        <input id="email" name="email" type="email" required className="input-lux" placeholder="you@example.com" />
      </div>
      <div>
        <label className="label-lux" htmlFor="message">Message *</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="input-lux resize-none"
          placeholder="Tell us what you're looking for..."
          defaultValue={defaultMessage}
        />
      </div>
      {state?.error && (
        <p className="text-sm text-red-bright">{state.error}</p>
      )}
      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
        {pending ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
