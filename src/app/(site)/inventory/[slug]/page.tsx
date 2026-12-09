import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import Gallery from "@/components/Gallery";
import InquiryForm from "@/components/InquiryForm";
import CartCard from "@/components/CartCard";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function CartDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cart = await prisma.cart.findUnique({
    where: { slug },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
  if (!cart) notFound();

  const similar = await prisma.cart.findMany({
    where: { slug: { not: slug }, status: { not: "Sold" } },
    include: { images: { orderBy: { sortOrder: "asc" } } },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  const features = cart.features.split("\n").map((f) => f.trim()).filter(Boolean);

  const specs: [string, string][] = [
    ["Year", String(cart.year)],
    ["Brand", cart.brand],
    ["Model", cart.model],
    ["Condition", cart.condition],
    ["Power", cart.powerType],
    ["Seats", String(cart.seats)],
    ...(cart.battery ? ([["Battery", cart.battery]] as [string, string][]) : []),
    ...(cart.range ? ([["Range", cart.range]] as [string, string][]) : []),
    ...(cart.topSpeed ? ([["Top Speed", cart.topSpeed]] as [string, string][]) : []),
    ...(cart.color ? ([["Color", cart.color]] as [string, string][]) : []),
  ];

  return (
    <>
      <section className="bg-ink pb-20 pt-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-muted transition-colors hover:text-red-bright"
          >
            ← Back to Inventory
          </Link>

          <div className="mt-8 grid gap-14 lg:grid-cols-[1.25fr_1fr]">
            <Reveal>
              <Gallery images={cart.images} alt={cart.name} />
            </Reveal>

            <Reveal delay={120}>
              <div className="flex items-center gap-3">
                <span className="border border-slate-line px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">
                  {cart.condition}
                </span>
                <span
                  className={`px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${
                    cart.status === "Available"
                      ? "bg-navy text-cream"
                      : "bg-red text-cream"
                  }`}
                >
                  {cart.status}
                </span>
              </div>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-cream md:text-5xl">
                {cart.name}
              </h1>
              <div className="mt-5 font-display text-4xl font-bold text-red-bright">
                {formatPrice(cart.price)}
              </div>
              <p className="mt-6 leading-relaxed text-muted">{cart.description}</p>

              <div className="hairline my-8" />

              <dl className="grid grid-cols-2 gap-x-8 gap-y-5">
                {specs.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.25em] text-muted">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-cream">{value}</dd>
                  </div>
                ))}
              </dl>

              <a href="#inquire" className="btn-primary mt-10 w-full">
                {cart.status === "Sold" ? "Ask About Similar Carts" : "Inquire About This Cart"}
              </a>
            </Reveal>
          </div>

          {features.length > 0 && (
            <Reveal className="mt-20">
              <p className="eyebrow">What&apos;s Included</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-cream">
                Features & Equipment
              </h2>
              <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-cream/85">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-red" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      <section id="inquire" className="border-t border-slate-line bg-coal py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <p className="eyebrow">Make It Yours</p>
            <h2 className="mt-4 font-display text-4xl font-semibold text-cream">
              Inquire About This Cart
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Send us a message and our team will confirm availability, answer
              questions, and arrange a viewing or delivery. No pressure, no
              obligation.
            </p>
            <div className="mt-8 space-y-3 text-sm text-cream/80">
              <p>
                Questions? Call{" "}
                <a href="tel:+16162875349" className="text-red-bright hover:underline">
                  (616) 287-5349
                </a>{" "}
                or email{" "}
                <a href="mailto:info@barncartscustoms.com" className="text-red-bright hover:underline">
                  info@barncartscustoms.com
                </a>
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <InquiryForm
              cartId={cart.id}
              defaultMessage={`Hi, I'm interested in the ${cart.year} ${cart.name}. Is it still available?`}
            />
          </Reveal>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="bg-ink py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold text-cream">
                You May Also Like
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {similar.map((c, i) => (
                <Reveal key={c.id} delay={i * 100}>
                  <CartCard cart={c} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
