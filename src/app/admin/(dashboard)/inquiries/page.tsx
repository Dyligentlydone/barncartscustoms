import ConfirmButton from "@/components/admin/ConfirmButton";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { updateInquiryStatus, deleteInquiry } from "@/app/actions/admin";

export const dynamic = "force-dynamic";

const statusStyles: Record<string, string> = {
  New: "bg-red text-cream",
  Contacted: "bg-navy text-cream",
  Closed: "border border-slate-line text-muted",
};

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { cart: { select: { name: true, slug: true } } },
  });

  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">Customer Leads</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-cream">Inquiries</h1>

      <div className="mt-10 space-y-5">
        {inquiries.length === 0 && (
          <p className="border border-slate-line bg-coal p-8 text-sm text-muted">
            No inquiries yet. They&apos;ll appear here when customers reach out.
          </p>
        )}
        {inquiries.map((inq) => (
          <div key={inq.id} className="border border-slate-line bg-coal p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-display text-lg font-semibold text-cream">{inq.name}</span>
                  <span className={`px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${statusStyles[inq.status] ?? statusStyles.Closed}`}>
                    {inq.status}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
                  <a href={`mailto:${inq.email}`} className="hover:text-red-bright">{inq.email}</a>
                  {inq.phone && <a href={`tel:${inq.phone}`} className="hover:text-red-bright">{inq.phone}</a>}
                  <span>{inq.createdAt.toLocaleString()}</span>
                </div>
                {inq.cart && (
                  <Link
                    href={`/inventory/${inq.cart.slug}`}
                    className="mt-2 inline-block text-sm font-semibold text-red-bright hover:text-red"
                  >
                    Regarding: {inq.cart.name} →
                  </Link>
                )}
              </div>

              <div className="flex items-center gap-2">
                {["New", "Contacted", "Closed"]
                  .filter((s) => s !== inq.status)
                  .map((s) => (
                    <form key={s} action={updateInquiryStatus}>
                      <input type="hidden" name="id" value={inq.id} />
                      <input type="hidden" name="status" value={s} />
                      <button
                        type="submit"
                        className="border border-slate-line px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:border-red/60 hover:text-cream"
                      >
                        Mark {s}
                      </button>
                    </form>
                  ))}
                <form action={deleteInquiry}>
                  <input type="hidden" name="id" value={inq.id} />
                  <ConfirmButton
                    message={`Delete this inquiry from ${inq.name}? This cannot be undone.`}
                    className="border border-slate-line px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:border-red hover:text-red-bright"
                  >
                    Delete
                  </ConfirmButton>
                </form>
              </div>
            </div>
            <p className="mt-4 border-l-2 border-red/50 pl-4 text-sm leading-relaxed text-cream/85">
              {inq.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
