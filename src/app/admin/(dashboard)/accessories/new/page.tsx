import AccessoryForm from "@/components/admin/AccessoryForm";

export default function NewAccessoryPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="eyebrow">Inventory Management</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-cream">Add Accessory</h1>
      <div className="mt-10">
        <AccessoryForm />
      </div>
    </div>
  );
}
