import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-line bg-navy-deep pb-16 pt-40">
        <div className="absolute inset-0 hero-grid-lines" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow">We&apos;re Here To Help</p>
          <h1 className="mt-4 font-display text-5xl font-semibold text-cream md:text-6xl">
            Contact Us
          </h1>
          <p className="mt-5 max-w-xl text-muted">
            Questions about a cart, a custom build, or an accessory install?
            Reach out — a real person will get back to you within one business day.
          </p>
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-cream">
              Get In Touch
            </h2>
            <div className="mt-8 space-y-6">
              {[
                ["Phone", "(616) 287-5349"],
                ["Email", "info@barncartscustoms.com"],
                ["Location", "Allendale, Michigan"],
                ["Owners", "Randy & Julie Haverkamp"],
              ].map(([label, value]) => (
                <div key={label} className="border-l-2 border-red pl-5">
                  <div className="text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-muted">
                    {label}
                  </div>
                  <div className="mt-1 text-cream">{value}</div>
                </div>
              ))}
            </div>
            <a
              href="https://www.facebook.com/people/Barn-Carts-Customs/61593689236131/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 border border-slate-line px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-cream/80 transition-colors hover:border-red/60 hover:text-cream"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.6-.1-1.4-.2-2.3-.2-2.3 0-3.8 1.4-3.8 3.9V11H8v3h2.3v7h3.2Z" />
              </svg>
              Follow Us On Facebook
            </a>
            <div className="mt-10 border border-slate-line bg-coal p-8">
              <h3 className="font-display text-xl font-semibold text-cream">
                Custom Builds
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Dreaming of a one-of-one? Tell us your vision — colors, wheels,
                audio, lift, lithium — and our build team will spec it out with
                a detailed quote and timeline.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <InquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
