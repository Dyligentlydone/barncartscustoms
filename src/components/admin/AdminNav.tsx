"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/carts", label: "Golf Carts" },
  { href: "/admin/accessories", label: "Accessories" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/settings", label: "Settings" },
];

export default function AdminNav({ horizontal = false }: { horizontal?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={horizontal ? "flex items-center gap-1" : "flex-1 space-y-1 p-4"}>
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${horizontal ? "shrink-0 border-b-2 px-4 py-3" : "block border-l-2 px-4 py-3"} text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
              active
                ? "border-red bg-red/10 text-cream"
                : "border-transparent text-muted hover:bg-cream/5 hover:text-cream"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
