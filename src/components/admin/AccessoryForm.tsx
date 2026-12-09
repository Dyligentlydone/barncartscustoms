"use client";

import { useActionState, useState } from "react";
import { saveAccessory, type ActionState } from "@/app/actions/admin";

type AccessoryData = {
  id: string;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
  featured: boolean;
  description: string;
  imageUrl: string | null;
};

const categories = [
  "Wheels & Tires",
  "Lighting",
  "Seating",
  "Audio",
  "Storage",
  "Performance",
  "General",
];

export default function AccessoryForm({ accessory }: { accessory?: AccessoryData }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveAccessory, null);
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <form action={action} className="space-y-8">
      {accessory && <input type="hidden" name="id" value={accessory.id} />}

      <section className="border border-slate-line bg-coal p-7">
        <h2 className="font-display text-xl font-semibold text-cream">Details</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label-lux">Name *</label>
            <input name="name" required defaultValue={accessory?.name} className="input-lux" placeholder='14" Gloss Black Alloy Wheel Set' />
          </div>
          <div>
            <label className="label-lux">Category</label>
            <select name="category" defaultValue={accessory?.category ?? "General"} className="input-lux">
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-lux">Price (USD) *</label>
            <input name="price" type="number" step="0.01" required defaultValue={accessory?.price} className="input-lux" placeholder="899" />
          </div>
          <div className="sm:col-span-2">
            <label className="label-lux">Description</label>
            <textarea name="description" rows={4} defaultValue={accessory?.description} className="input-lux resize-none" />
          </div>
        </div>
        <div className="mt-6 flex gap-8">
          <label className="flex items-center gap-3 text-sm text-cream">
            <input type="checkbox" name="inStock" defaultChecked={accessory?.inStock ?? true} className="h-4 w-4 accent-[#8b1e24]" />
            In stock
          </label>
          <label className="flex items-center gap-3 text-sm text-cream">
            <input type="checkbox" name="featured" defaultChecked={accessory?.featured} className="h-4 w-4 accent-[#8b1e24]" />
            Feature on homepage
          </label>
        </div>
      </section>

      <section className="border border-slate-line bg-coal p-7">
        <h2 className="font-display text-xl font-semibold text-cream">Photo</h2>
        <div className="mt-6 flex flex-wrap items-start gap-6">
          {(preview || accessory?.imageUrl) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview ?? accessory!.imageUrl!}
              alt="preview"
              className="aspect-[4/3] w-48 border border-slate-line object-cover"
            />
          )}
          <div className="min-w-64 flex-1">
            <label className="label-lux">
              {accessory?.imageUrl ? "Replace photo" : "Upload photo"}
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={(e) => {
                if (preview) URL.revokeObjectURL(preview);
                const f = e.target.files?.[0];
                setPreview(f ? URL.createObjectURL(f) : null);
              }}
              className="block w-full cursor-pointer border border-dashed border-slate-line bg-ink p-6 text-sm text-muted file:mr-4 file:cursor-pointer file:border-0 file:bg-red file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-[0.15em] file:text-cream"
            />
          </div>
        </div>
      </section>

      {state?.error && <p className="text-sm text-red-bright">{state.error}</p>}

      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        {pending ? "Saving..." : accessory ? "Save Changes" : "Create Accessory"}
      </button>
    </form>
  );
}
