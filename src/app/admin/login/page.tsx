"use client";

import { useActionState } from "react";
import { login, type ActionState } from "@/app/actions/admin";

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState<ActionState, FormData>(login, null);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-6">
      <div className="absolute inset-0 hero-grid-lines" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(16,33,58,0.6),transparent_70%)]" />
      <div className="relative w-full max-w-md border border-slate-line bg-coal p-10">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-red bg-red/10 font-display text-lg font-bold text-red-bright">
            B
          </span>
          <div>
            <div className="font-display text-lg font-semibold text-cream">
              Barn Carts Customs
            </div>
            <div className="text-[0.6rem] uppercase tracking-[0.35em] text-muted">
              Dealer Portal
            </div>
          </div>
        </div>

        <form action={action} className="mt-10 space-y-5">
          <div>
            <label className="label-lux" htmlFor="username">Username</label>
            <input id="username" name="username" required className="input-lux" autoComplete="username" />
          </div>
          <div>
            <label className="label-lux" htmlFor="password">Password</label>
            <input id="password" name="password" type="password" required className="input-lux" autoComplete="current-password" />
          </div>
          {state?.error && <p className="text-sm text-red-bright">{state.error}</p>}
          <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
            {pending ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
