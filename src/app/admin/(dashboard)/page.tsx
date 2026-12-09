import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [cartCount, availableCount, soldCount, accessoryCount, newInquiries, recentInquiries, inventoryValue] =
    await Promise.all([
      prisma.cart.count(),
      prisma.cart.count({ where: { status: "Available" } }),
      prisma.cart.count({ where: { status: "Sold" } }),
      prisma.accessory.count(),
      prisma.inquiry.count({ where: { status: "New" } }),
      prisma.inquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { cart: { select: { name: true } } },
      }),
      prisma.cart.aggregate({
        where: { status: "Available" },
        _sum: { price: true },
      }),
    ]);

  const stats = [
    { label: "Carts Available", value: availableCount, href: "/admin/carts" },
    { label: "Carts Sold", value: soldCount, href: "/admin/carts" },
    { label: "Accessories", value: accessoryCount, href: "/admin/accessories" },
    { label: "New Inquiries", value: newInquiries, href: "/admin/inquiries", highlight: newInquiries > 0 },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Dealer Portal</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-cream">Dashboard</h1>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/carts/new" className="btn-primary !px-6 !py-3">+ Add Cart</Link>
          <Link href="/admin/accessories/new" className="btn-ghost !px-6 !py-3">+ Add Accessory</Link>
        </div>
      </div>

      <div className="mt-10 grid gap-px bg-slate-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="group bg-coal p-7 transition-colors hover:bg-navy-deep">
            <div className={`font-display text-4xl font-bold ${s.highlight ? "text-red-bright" : "text-cream"}`}>
              {s.value}
            </div>
            <div className="mt-2 text-[0.65rem] uppercase tracking-[0.25em] text-muted group-hover:text-cream/70">
              {s.label}
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 border border-slate-line bg-coal p-7">
        <div className="text-[0.65rem] uppercase tracking-[0.25em] text-muted">
          Available Inventory Value ({cartCount} carts total)
        </div>
        <div className="mt-2 font-display text-3xl font-bold text-cream">
          {formatPrice(inventoryValue._sum.price ?? 0)}
        </div>
      </div>

      <div className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-cream">Recent Inquiries</h2>
          <Link href="/admin/inquiries" className="text-xs font-semibold uppercase tracking-[0.2em] text-red-bright hover:text-red">
            View All →
          </Link>
        </div>
        <div className="mt-6 divide-y divide-slate-line border border-slate-line bg-coal">
          {recentInquiries.length === 0 && (
            <p className="p-7 text-sm text-muted">No inquiries yet.</p>
          )}
          {recentInquiries.map((inq) => (
            <div key={inq.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <span className="font-semibold text-cream">{inq.name}</span>
                <span className="ml-3 text-sm text-muted">{inq.email}</span>
                {inq.cart && (
                  <span className="ml-3 text-sm text-red-bright">re: {inq.cart.name}</span>
                )}
              </div>
              <div className="flex items-center gap-4">
                <span className={`px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${
                  inq.status === "New" ? "bg-red text-cream" : "border border-slate-line text-muted"
                }`}>
                  {inq.status}
                </span>
                <span className="text-xs text-muted">
                  {inq.createdAt.toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
