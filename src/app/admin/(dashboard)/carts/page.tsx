import Link from "next/link";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { deleteCart, moveCart } from "@/app/actions/admin";

export const dynamic = "force-dynamic";

export default async function AdminCartsPage() {
  const carts = await prisma.cart.findMany({
    orderBy: { displayOrder: "asc" },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
  });

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Inventory Management</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-cream">Golf Carts</h1>
          <p className="mt-2 text-sm text-muted">Numbers set the display order — cart #1 is the first on the pad in the barn.</p>
        </div>
        <Link href="/admin/carts/new" className="btn-primary !px-6 !py-3">+ Add Cart</Link>
      </div>

      <div className="mt-10 divide-y divide-slate-line border border-slate-line bg-coal">
        {carts.length === 0 && (
          <p className="p-8 text-sm text-muted">No carts yet. Add your first one.</p>
        )}
        {carts.map((cart) => (
          <div key={cart.id} className="flex flex-wrap items-center gap-5 p-5">
            <div className="flex shrink-0 flex-col items-center gap-1">
              <form action={moveCart}>
                <input type="hidden" name="id" value={cart.id} />
                <input type="hidden" name="direction" value="up" />
                <button
                  type="submit"
                  className="px-2 text-xs text-muted transition-colors hover:text-red-bright"
                  title="Move up in display order"
                >
                  ▲
                </button>
              </form>
              <span className="flex h-9 w-9 items-center justify-center border border-red/50 bg-red/10 font-display text-base font-bold text-red-bright">
                {cart.displayOrder}
              </span>
              <form action={moveCart}>
                <input type="hidden" name="id" value={cart.id} />
                <input type="hidden" name="direction" value="down" />
                <button
                  type="submit"
                  className="px-2 text-xs text-muted transition-colors hover:text-red-bright"
                  title="Move down in display order"
                >
                  ▼
                </button>
              </form>
            </div>
            <div className="h-16 w-24 shrink-0 overflow-hidden border border-slate-line bg-navy-deep">
              {cart.images[0] && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cart.images[0].url} alt={cart.name} className="h-full w-full object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display font-semibold text-cream">{cart.name}</span>
                {cart.featured && (
                  <span className="border border-gold/50 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-gold">
                    Featured
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs text-muted">
                {cart.year} · {cart.condition} · {cart.powerType} · {formatPrice(cart.price)}
              </div>
            </div>
            <span className={`px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${
              cart.status === "Available"
                ? "bg-navy text-cream"
                : cart.status === "Sold"
                  ? "bg-red text-cream"
                  : "border border-gold/50 text-gold"
            }`}>
              {cart.status}
            </span>
            <div className="flex items-center gap-2">
              <Link
                href={`/inventory/${cart.slug}`}
                className="border border-slate-line px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-cream"
              >
                View
              </Link>
              <Link
                href={`/admin/carts/${cart.id}`}
                className="border border-slate-line px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:border-red/60"
              >
                Edit
              </Link>
              <form action={deleteCart}>
                <input type="hidden" name="id" value={cart.id} />
                <ConfirmButton
                  message={`Delete "${cart.name}" permanently? This also removes its photos and cannot be undone.`}
                  className="border border-slate-line px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:border-red hover:text-red-bright"
                >
                  Delete
                </ConfirmButton>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
