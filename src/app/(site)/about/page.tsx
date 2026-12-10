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
                <div className="flex aspect-square w-full items-center justify-center border border-slate-line bg-coal">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.jpg"
                    alt="Barn Carts Customs LLC"
                    className="h-2/3 w-2/3 rounded-full object-cover ring-1 ring-slate-line"
                  />
                </div>
                <div className="absolute -bottom-5 -right-5 h-full w-full border border-red/30 -z-10" />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div>
                <p className="eyebrow">Est. In The Barn</p>
                <h2 className="mt-4 font-display text-4xl font-semibold text-cream">
                  A Family Business, Built In The Barn
                </h2>
                <div className="mt-6 space-y-5 leading-relaxed text-muted">
                  <p>
                    Barn Carts Customs is a family business owned by Randy &amp;
                    Julie Haverkamp, located in Allendale, Michigan. What started
                    as a hobby — bringing old golf carts back to new life — has
                    become a passion of ours, and we love offering our customers
                    high-quality used carts built with their vision.
                  </p>
                  <p>
                    Every cart on our floor has been gone through with care, so
                    what you see is what you get: a cart we&apos;d be proud to put
                    our own family in. Speaking of which — that&apos;s us in the
                    photo, and yes, the barn is real.
                  </p>
                  <p>
                    You can choose from the built carts we have ready to go, or
                    create a customized cart exactly the way you want it. We offer
                    gas and electric carts from Yamaha and Club Car.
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
                  Built Carts & Custom Builds — Under One Roof
                </h2>
                <p className="mt-6 leading-relaxed text-muted">
                  Whether you&apos;re after a ready-to-roll cart or a custom build
                  tailored to your vision, we handle it right here in Allendale.
                  We work with gas and electric carts from Yamaha and Club Car —
                  brands we trust and know inside out.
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
                  ["Quality Used Carts", "Pre-owned carts brought back to life — gone through with care before they ever hit the floor."],
                  ["Custom Builds", "Tell us your vision — colors, wheels, seating, accessories — and we build the cart around it."],
                  ["Accessories & Parts", "Everything we install in-house is also available to order, professionally fitted or shipped to your door."],
                  ["Gas & Electric", "Yamaha and Club Car, gas and electric — we help you pick the right powertrain for how you ride."],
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
