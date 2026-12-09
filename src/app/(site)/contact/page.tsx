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
