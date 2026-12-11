import Link from "next/link";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import { deleteAccessory } from "@/app/actions/admin";

export const dynamic = "force-dynamic";

export default async function AdminAccessoriesPage() {
  const accessories = await prisma.accessory.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Inventory Management</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-cream">Accessories</h1>
        </div>
        <Link href="/admin/accessories/new" className="btn-primary !px-6 !py-3">+ Add Accessory</Link>
      </div>

      <div className="mt-10 divide-y divide-slate-line border border-slate-line bg-coal">
        {accessories.length === 0 && (
          <p className="p-8 text-sm text-muted">No accessories yet. Add your first one.</p>
        )}
        {accessories.map((a) => (
          <div key={a.id} className="flex flex-wrap items-center gap-5 p-5">
            <div className="h-16 w-20 shrink-0 overflow-hidden border border-slate-line bg-navy-deep">
              {a.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.imageUrl} alt={a.name} className="h-full w-full object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display font-semibold text-cream">{a.name}</span>
                {a.featured && (
                  <span className="border border-gold/50 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-gold">
                    Featured
                  </span>
                )}
              </div>
              <div className="mt-1 text-xs text-muted">
                {a.category} · {formatPrice(a.price)}
              </div>
            </div>
            <span className={`px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${
              a.inStock ? "bg-navy text-cream" : "bg-red text-cream"
            }`}>
              {a.inStock ? "In Stock" : "Out of Stock"}
            </span>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/accessories/${a.id}`}
                className="border border-slate-line px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:border-red/60"
              >
                Edit
              </Link>
              <form action={deleteAccessory}>
                <input type="hidden" name="id" value={a.id} />
                <ConfirmButton
                  message={`Delete "${a.name}" permanently? This cannot be undone.`}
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
