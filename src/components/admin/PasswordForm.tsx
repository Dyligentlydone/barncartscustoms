"use client";

import { useActionState, useRef, useEffect } from "react";
import { changePassword, type ActionState } from "@/app/actions/admin";

export default function PasswordForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(changePassword, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="mt-6 space-y-5">
      <div>
        <label className="label-lux" htmlFor="current">Current Password</label>
        <input id="current" name="current" type="password" required className="input-lux" autoComplete="current-password" />
      </div>
      <div>
        <label className="label-lux" htmlFor="next">New Password</label>
        <input id="next" name="next" type="password" required minLength={10} className="input-lux" autoComplete="new-password" />
      </div>
      <div>
        <label className="label-lux" htmlFor="confirm">Confirm New Password</label>
        <input id="confirm" name="confirm" type="password" required minLength={10} className="input-lux" autoComplete="new-password" />
      </div>
      {state?.error && <p className="text-sm text-red-bright">{state.error}</p>}
      {state?.ok && <p className="text-sm text-gold">Password updated successfully.</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full disabled:opacity-60">
        {pending ? "Updating..." : "Update Password"}
      </button>
    </form>
  );
}
