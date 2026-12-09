import Link from "next/link";
import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth";
import { logout } from "@/app/actions/admin";
import AdminNav from "@/components/admin/AdminNav";

export const metadata = { title: "Admin | Barn Carts Customs" };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();

  return (
    <div className="flex min-h-screen bg-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-slate-line bg-coal md:flex">
        <Link href="/admin" className="flex items-center gap-3 border-b border-slate-line px-6 py-5">
          <span className="flex h-9 w-9 items-center justify-center border border-red bg-red/10 font-display text-base font-bold text-red-bright">
            B
          </span>
          <div>
            <div className="font-display text-sm font-semibold text-cream">Barn Carts</div>
            <div className="text-[0.55rem] uppercase tracking-[0.3em] text-muted">Dealer Portal</div>
          </div>
        </Link>

        <AdminNav />

        <div className="border-t border-slate-line p-4">
          <Link
            href="/"
            className="block px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-cream"
          >
            ← View Site
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="w-full px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-red-bright"
            >
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 border-b border-slate-line bg-coal md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center border border-red bg-red/10 font-display text-sm font-bold text-red-bright">
              B
            </span>
            <span className="font-display text-sm font-semibold text-cream">Barn Carts</span>
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              Sign Out
            </button>
          </form>
        </div>
        <div className="overflow-x-auto">
          <AdminNav horizontal />
        </div>
      </div>

      <main className="flex-1 px-4 pb-10 pt-32 md:ml-64 md:px-10 md:pt-10">{children}</main>
    </div>
  );
}
