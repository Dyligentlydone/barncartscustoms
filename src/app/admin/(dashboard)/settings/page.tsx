import type { Metadata } from "next";
import PasswordForm from "@/components/admin/PasswordForm";

export const metadata: Metadata = { title: "Settings | Barn Carts Customs" };

export default function SettingsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-cream">Settings</h1>
      <p className="mt-2 text-sm text-muted">Dealer portal settings.</p>

      <div className="mt-10 max-w-lg border border-slate-line bg-coal p-8">
        <h2 className="font-display text-xl font-semibold text-cream">Change Password</h2>
        <p className="mt-2 text-sm text-muted">
          Update the password used to sign in to this portal. Minimum 10 characters.
        </p>
        <PasswordForm />
      </div>
    </div>
  );
}
