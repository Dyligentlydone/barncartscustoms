"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/accessories", label: "Accessories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        open
          ? "bg-ink/90 backdrop-blur-md border-b border-slate-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="group flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpg"
            alt="Barn Carts Customs LLC"
            className="h-14 w-14 rounded-full object-cover ring-1 ring-slate-line transition-shadow group-hover:ring-red/60"
          />
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-xs font-semibold uppercase tracking-[0.22em] transition-colors ${
                pathname === l.href
                  ? "text-red-bright"
                  : "text-cream/80 hover:text-cream"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/#full-inventory" className="btn-primary !px-6 !py-3">
            View Inventory
          </Link>
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-6 bg-cream transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-cream transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-slate-line px-6 pb-6 pt-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`py-3 text-sm font-semibold uppercase tracking-[0.22em] ${
                pathname === l.href ? "text-red-bright" : "text-cream/80"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/#full-inventory" className="btn-primary mt-3 text-center">
            View Inventory
          </Link>
        </nav>
      )}
    </header>
  );
}
