import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-line bg-coal">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.jpg" alt="Barn Carts Customs LLC" className="h-12 w-12 rounded-full object-cover ring-1 ring-slate-line" />
              <span className="font-display text-xl font-semibold text-cream">
                Barn Carts Customs
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Premium new, pre-owned, and custom-built golf carts — delivered
              with the attention to detail of a luxury showroom. Every cart is
              inspected, detailed, and backed by our team.
            </p>
          </div>

          <div>
            <h4 className="eyebrow mb-5">Explore</h4>
            <ul className="space-y-3 text-sm text-cream/75">
              <li><Link href="/" className="hover:text-red-bright transition-colors">Inventory</Link></li>
              <li><Link href="/accessories" className="hover:text-red-bright transition-colors">Accessories</Link></li>
              <li><Link href="/about" className="hover:text-red-bright transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-red-bright transition-colors">Contact Us</Link></li>
              <li><Link href="/admin" className="hover:text-red-bright transition-colors">Dealer Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-5">Get In Touch</h4>
            <ul className="space-y-3 text-sm text-muted">
              <li>Allendale, Michigan</li>
              <li>
                <a href="tel:+16162875349" className="text-cream/75 transition-colors hover:text-red-bright">
                  (616) 287-5349
                </a>
              </li>
              <li>
                <a href="mailto:info@barncartscustoms.com" className="text-cream/75 transition-colors hover:text-red-bright">
                  info@barncartscustoms.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-14" />
        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-xs tracking-wide text-muted md:flex-row">
          <span>© {new Date().getFullYear()} Barn Carts Customs. All rights reserved.</span>
          <span className="text-muted">
            Website by:{" "}
            <a
              href="https://dyligent.solutions/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold transition-colors hover:text-cream"
            >
              {'{dyligent}'}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
