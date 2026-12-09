import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import CartCard from "@/components/CartCard";
import Reveal from "@/components/Reveal";
import BarnWalkthrough from "@/components/inventory/BarnWalkthrough";


export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Barn Carts Customs" };

const conditions = ["All", "New", "Pre-Owned", "Custom Build"];
const powerTypes = ["All", "Electric", "Gas"];
const sorts = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{ condition?: string; power?: string; sort?: string }>;
}) {
  const { condition = "All", power = "All", sort = "newest" } = await searchParams;

  const where: Prisma.CartWhereInput = {};
  if (condition !== "All") where.condition = condition;
  if (power !== "All") where.powerType = power;

  const orderBy: Prisma.CartOrderByWithRelationInput =
    sort === "price-asc"
      ? { price: "asc" }
      : sort === "price-desc"
        ? { price: "desc" }
        : { createdAt: "desc" };

  const [carts, carouselCarts] = await Promise.all([
    prisma.cart.findMany({
      where,
      orderBy,
      include: { images: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.cart.findMany({
      where: { status: { not: "Sold" } },
      include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
      orderBy: { displayOrder: "asc" },
      take: 8,
    }),
  ]);

  const buildHref = (patch: Record<string, string>) => {
    const params = new URLSearchParams({ condition, power, sort, ...patch });
    for (const key of ["condition", "power"]) {
      if (params.get(key) === "All") params.delete(key);
    }
    if (params.get("sort") === "newest") params.delete("sort");
    const qs = params.toString();
    return `/${qs ? `?${qs}` : ""}`;
  };

  const isFiltered = condition !== "All" || power !== "All" || sort !== "newest";

  return (
    <>
      {/* Cinematic barn entrance */}
      {!isFiltered && (
        <>
          <BarnWalkthrough carts={carouselCarts} />
        </>
      )}

      {/* Full inventory */}
      <section id="full-inventory" className="bg-ink py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Every Cart On The Floor</p>
              <h2 className="mt-4 font-display text-4xl font-semibold text-cream md:text-5xl">
                Full Inventory
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Every cart is inspected, detailed, and ready for delivery. Found the
              one? Send an inquiry and we&apos;ll hold it for you.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted">
                Condition
              </span>
              {conditions.map((c) => (
                <Link
                  key={c}
                  href={buildHref({ condition: c })}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                    condition === c
                      ? "bg-red text-cream"
                      : "border border-slate-line text-muted hover:border-red/50 hover:text-cream"
                  }`}
                >
                  {c}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted">
                Power
              </span>
              {powerTypes.map((p) => (
                <Link
                  key={p}
                  href={buildHref({ power: p })}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                    power === p
                      ? "bg-red text-cream"
                      : "border border-slate-line text-muted hover:border-red/50 hover:text-cream"
                  }`}
                >
                  {p}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted">
                Sort
              </span>
              {sorts.map((s) => (
                <Link
                  key={s.value}
                  href={buildHref({ sort: s.value })}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                    sort === s.value
                      ? "bg-navy text-cream"
                      : "border border-slate-line text-muted hover:border-red/50 hover:text-cream"
                  }`}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hairline mt-10" />

          {carts.length === 0 ? (
            <div className="py-32 text-center">
              <p className="font-display text-2xl text-cream">No carts match those filters.</p>
              <p className="mt-3 text-muted">Try broadening your search, or contact us — we source carts on request.</p>
            </div>
          ) : (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {carts.map((cart, i) => (
                <Reveal key={cart.id} delay={(i % 3) * 100}>
                  <CartCard cart={cart} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
