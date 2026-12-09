import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import CartForm from "@/components/admin/CartForm";

export const dynamic = "force-dynamic";

export default async function EditCartPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cart = await prisma.cart.findUnique({
    where: { id },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
  if (!cart) notFound();

  return (
    <div className="mx-auto max-w-4xl">
      <p className="eyebrow">Inventory Management</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-cream">
        Edit: {cart.name}
      </h1>
      <div className="mt-10">
        <CartForm cart={cart} />
      </div>
    </div>
  );
}
