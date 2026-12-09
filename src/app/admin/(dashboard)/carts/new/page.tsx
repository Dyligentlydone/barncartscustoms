import CartForm from "@/components/admin/CartForm";

export default function NewCartPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="eyebrow">Inventory Management</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-cream">Add Golf Cart</h1>
      <div className="mt-10">
        <CartForm />
      </div>
    </div>
  );
}
