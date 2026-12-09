import Link from "next/link";
import { formatPrice } from "@/lib/format";

type CartWithImages = {
  slug: string;
  name: string;
  year: number;
  price: number;
  condition: string;
  status: string;
  seats: number;
  powerType: string;
  range: string | null;
  images: { url: string }[];
};

export default function CartCard({ cart }: { cart: CartWithImages }) {
  const img = cart.images[0]?.url;
  return (
    <Link href={`/inventory/${cart.slug}`} className="card-lux group block overflow-hidden">
      <div className="relative aspect-[3/2] overflow-hidden bg-navy-deep">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={cart.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            Photo coming soon
          </div>
        )}
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="bg-ink/80 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
            {cart.condition}
          </span>
          {cart.status !== "Available" && (
            <span className="bg-red px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-cream">
              {cart.status}
            </span>
          )}
        </div>
      </div>
      <div className="p-6">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-muted">
          {cart.year} · {cart.powerType} · {cart.seats} Seats
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold text-cream transition-colors group-hover:text-red-bright">
          {cart.name}
        </h3>
        <div className="mt-4 flex items-end justify-between">
          <span className="font-display text-2xl font-bold text-cream">
            {formatPrice(cart.price)}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-bright opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
}
