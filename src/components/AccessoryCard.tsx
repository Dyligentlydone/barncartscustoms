import { formatPrice } from "@/lib/format";

type Accessory = {
  name: string;
  category: string;
  price: number;
  inStock: boolean;
  description: string;
  imageUrl: string | null;
};

export default function AccessoryCard({ accessory }: { accessory: Accessory }) {
  return (
    <div className="card-lux group overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy-deep">
        {accessory.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={accessory.imageUrl}
            alt={accessory.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            Photo coming soon
          </div>
        )}
        <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-sm">
          {accessory.category}
        </span>
        {!accessory.inStock && (
          <span className="absolute right-4 top-4 bg-red px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-cream">
            Out of Stock
          </span>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg font-semibold text-cream">
          {accessory.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {accessory.description}
        </p>
        <div className="mt-4 font-display text-xl font-bold text-cream">
          {formatPrice(accessory.price)}
        </div>
      </div>
    </div>
  );
}
