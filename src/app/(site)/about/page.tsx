import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "About Us" };

const values = [
  {
    title: "Craftsmanship First",
    body: "Every cart that rolls out of the barn has been torn down, inspected, and hand-finished by people who treat it like their own. No shortcuts, no exceptions.",
  },
  {
    title: "Honest Dealing",
    body: "What you see is what you get. Every flaw is disclosed, every upgrade is documented, and every price is fair. We'd rather lose a sale than lose your trust.",
  },
  {
    title: "Built To Last",
    body: "We don't do disposable. From lithium conversions to marine-grade upholstery, every part we touch is chosen to outlast the cart it's bolted to.",
  },
  {
    title: "Small-Town Service",
    body: "When you call, a person answers. When you visit, you're family. Delivery, service, and support — handled the way neighbors handle things.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-line bg-navy-deep pb-16 pt-40">
        <div className="absolute inset-0 hero-grid-lines" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow">Our Story</p>
          <h1 className="mt-4 font-display text-5xl font-semibold text-cream md:text-6xl">
            About Barn Carts Customs
          </h1>
          <p className="mt-5 max-w-xl text-muted">
            A small shop with big standards — building some of the finest custom
            golf carts in the country, one cart at a time.
          </p>
        </div>
      </section>

      {/* The story */}
      <section className="bg-ink py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.jpg"
                  alt="Barn Carts Customs LLC"
                  className="w-full border border-slate-line object-cover"
                />
                <div className="absolute -bottom-5 -right-5 h-full w-full border border-red/30 -z-10" />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div>
                <p className="eyebrow">Est. In The Barn</p>
                <h2 className="mt-4 font-display text-4xl font-semibold text-cream">
                  It Started With One Cart And A Old Barn
                </h2>
                <div className="mt-6 space-y-5 leading-relaxed text-muted">
                  <p>
                    Barn Carts Customs began the way most good things do — in a
                    family barn, with a worn-out cart, a set of tools, and the
                    stubborn belief that it could be built better than new. That
                    first restoration turned into a second, then a third, and
                    before long the barn wasn&apos;t a workshop anymore. It was a
                    showroom.
                  </p>
                  <p>
                    Today, that barn is still the heart of everything we do. Every
                    cart on our floor — whether it&apos;s a factory-fresh build or a
                    full custom restoration — is inspected, detailed, and finished
                    under the same roof where it all started. When you browse our
                    inventory, you&apos;re quite literally stepping inside.
                  </p>
                  <p>
                    We&apos;re not a mega-dealer, and we don&apos;t want to be. We
                    carry a small, carefully chosen inventory so that every cart
                    gets the attention it deserves — and every customer does too.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-slate-line bg-navy-deep py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow">What We Stand For</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-cream">
              The Barn Standard
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden border border-slate-line bg-slate-line sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="h-full bg-navy-deep p-10">
                  <span className="font-display text-sm font-semibold text-red-bright">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-cream">
                    {v.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-ink py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2">
            <Reveal>
              <div>
                <p className="eyebrow">What We Do</p>
                <h2 className="mt-4 font-display text-4xl font-semibold text-cream">
                  Sales, Customs, Service — Under One Roof
                </h2>
                <p className="mt-6 leading-relaxed text-muted">
                  Whether you&apos;re buying your first cart or building your dream
                  machine, the barn handles it end to end. We stock new and
                  pre-owned carts from the brands we trust, build one-of-one
                  customs to order, and service everything we sell for as long as
                  you own it.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/" className="btn-primary">
                    Browse Inventory
                  </Link>
                  <Link href="/contact" className="btn-secondary">
                    Get In Touch
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <ul className="divide-y divide-slate-line border-y border-slate-line">
                {[
                  ["Curated Inventory", "New, pre-owned, and custom builds — each one inspected and detailed before it hits the floor."],
                  ["Custom Builds", "Lift kits, lithium conversions, premium audio, bespoke upholstery — designed with you, built by us."],
                  ["Accessories & Parts", "Everything we install in-house is also available to order, professionally fitted or shipped to your door."],
                  ["Service & Support", "Pickup and delivery, routine service, and honest advice for the life of your cart."],
                ].map(([title, body]) => (
                  <li key={title} className="py-6">
                    <h3 className="font-display text-lg font-semibold text-cream">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-line bg-navy-deep py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="eyebrow">Come See Us</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-cream">
              The Barn Doors Are Always Open
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted">
              Browse the floor online, or reach out and plan a visit — we&apos;d
              love to show you around in person.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Contact Us
              </Link>
              <Link href="/accessories" className="btn-secondary">
                Shop Accessories
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
