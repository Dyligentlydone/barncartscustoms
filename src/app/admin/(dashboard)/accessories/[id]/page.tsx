import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AccessoryForm from "@/components/admin/AccessoryForm";

export const dynamic = "force-dynamic";

export default async function EditAccessoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const accessory = await prisma.accessory.findUnique({ where: { id } });
  if (!accessory) notFound();

  return (
    <div className="mx-auto max-w-4xl">
      <p className="eyebrow">Inventory Management</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-cream">
        Edit: {accessory.name}
      </h1>
      <div className="mt-10">
        <AccessoryForm accessory={accessory} />
      </div>
    </div>
  );
}
