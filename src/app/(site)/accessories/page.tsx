import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AccessoryCard from "@/components/AccessoryCard";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Accessories" };

export default async function AccessoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "All" } = await searchParams;

  const allCategories = await prisma.accessory.findMany({
    select: { category: true },
    distinct: ["category"],
    orderBy: { category: "asc" },
  });
  const categories = ["All", ...allCategories.map((c) => c.category)];

  const accessories = await prisma.accessory.findMany({
    where: category === "All" ? {} : { category },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-line bg-navy-deep pb-16 pt-40">
        <div className="absolute inset-0 hero-grid-lines" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow">Upgrade Your Ride</p>
          <h1 className="mt-4 font-display text-5xl font-semibold text-cream md:text-6xl">
            Premium Accessories
          </h1>
          <p className="mt-5 max-w-xl text-muted">
            Wheels, lighting, audio, lithium conversions, and more — professionally
            installed in-house or shipped to your door. Contact us to order.
          </p>
        </div>
      </section>

      <section className="bg-ink py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <Link
                key={c}
                href={c === "All" ? "/accessories" : `/accessories?category=${encodeURIComponent(c)}`}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                  category === c
                    ? "bg-red text-cream"
                    : "border border-slate-line text-muted hover:border-red/50 hover:text-cream"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>

          <div className="hairline mt-10" />

          {accessories.length === 0 ? (
            <div className="py-32 text-center">
              <p className="font-display text-2xl text-cream">No accessories in this category yet.</p>
            </div>
          ) : (
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {accessories.map((a, i) => (
                <Reveal key={a.id} delay={(i % 4) * 80}>
                  <AccessoryCard accessory={a} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-20 border border-slate-line bg-coal p-10 text-center">
            <h2 className="font-display text-2xl font-semibold text-cream">
              Want it installed?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              Our in-house shop installs everything we sell. Send us an inquiry
              with the accessories you want and we&apos;ll quote parts and labor.
            </p>
            <Link href="/contact" className="btn-primary mt-7">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
