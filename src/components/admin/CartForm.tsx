"use client";

import { useActionState, useState } from "react";
import {
  saveCart,
  deleteCartImage,
  moveCartImage,
  type ActionState,
} from "@/app/actions/admin";

type CartData = {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  condition: string;
  status: string;
  featured: boolean;
  seats: number;
  powerType: string;
  battery: string | null;
  range: string | null;
  topSpeed: string | null;
  color: string | null;
  description: string;
  features: string;
  images: { id: string; url: string }[];
};

export default function CartForm({ cart }: { cart?: CartData }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveCart, null);
  const [previews, setPreviews] = useState<string[]>([]);

  const onFilesSelected = (files: FileList | null) => {
    previews.forEach((p) => URL.revokeObjectURL(p));
    setPreviews(files ? Array.from(files).map((f) => URL.createObjectURL(f)) : []);
  };

  return (
    <form action={action} className="space-y-8">
      {cart && <input type="hidden" name="id" value={cart.id} />}

      <section className="border border-slate-line bg-coal p-7">
        <h2 className="font-display text-xl font-semibold text-cream">Basics</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label-lux">Listing Name *</label>
            <input name="name" required defaultValue={cart?.name} className="input-lux" placeholder="ICON i40L Signature Edition" />
          </div>
          <div>
            <label className="label-lux">Brand *</label>
            <input name="brand" required defaultValue={cart?.brand} className="input-lux" placeholder="ICON" />
          </div>
          <div>
            <label className="label-lux">Model *</label>
            <input name="model" required defaultValue={cart?.model} className="input-lux" placeholder="i40L" />
          </div>
          <div>
            <label className="label-lux">Year *</label>
            <input name="year" type="number" required defaultValue={cart?.year ?? new Date().getFullYear()} className="input-lux" />
          </div>
          <div>
            <label className="label-lux">Price (USD) *</label>
            <input name="price" type="number" step="0.01" required defaultValue={cart?.price} className="input-lux" placeholder="13995" />
          </div>
          <div>
            <label className="label-lux">Condition</label>
            <select name="condition" defaultValue={cart?.condition ?? "New"} className="input-lux">
              <option>New</option>
              <option>Pre-Owned</option>
              <option>Custom Build</option>
            </select>
          </div>
          <div>
            <label className="label-lux">Status</label>
            <select name="status" defaultValue={cart?.status ?? "Available"} className="input-lux">
              <option>Available</option>
              <option>Pending</option>
              <option>Sold</option>
            </select>
          </div>
        </div>
        <label className="mt-6 flex items-center gap-3 text-sm text-cream">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={cart?.featured}
            className="h-4 w-4 accent-[#8b1e24]"
          />
          Feature on homepage
        </label>
      </section>

      <section className="border border-slate-line bg-coal p-7">
        <h2 className="font-display text-xl font-semibold text-cream">Specifications</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="label-lux">Power Type</label>
            <select name="powerType" defaultValue={cart?.powerType ?? "Electric"} className="input-lux">
              <option>Electric</option>
              <option>Gas</option>
            </select>
          </div>
          <div>
            <label className="label-lux">Seats</label>
            <input name="seats" type="number" defaultValue={cart?.seats ?? 4} className="input-lux" />
          </div>
          <div>
            <label className="label-lux">Color</label>
            <input name="color" defaultValue={cart?.color ?? ""} className="input-lux" placeholder="Midnight Black" />
          </div>
          <div>
            <label className="label-lux">Battery</label>
            <input name="battery" defaultValue={cart?.battery ?? ""} className="input-lux" placeholder="48V Lithium-Ion" />
          </div>
          <div>
            <label className="label-lux">Range</label>
            <input name="range" defaultValue={cart?.range ?? ""} className="input-lux" placeholder="45 miles" />
          </div>
          <div>
            <label className="label-lux">Top Speed</label>
            <input name="topSpeed" defaultValue={cart?.topSpeed ?? ""} className="input-lux" placeholder="25 mph" />
          </div>
        </div>
      </section>

      <section className="border border-slate-line bg-coal p-7">
        <h2 className="font-display text-xl font-semibold text-cream">Description & Features</h2>
        <div className="mt-6 space-y-5">
          <div>
            <label className="label-lux">Description</label>
            <textarea name="description" rows={4} defaultValue={cart?.description} className="input-lux resize-none" placeholder="Tell the story of this cart..." />
          </div>
          <div>
            <label className="label-lux">Features (one per line)</label>
            <textarea name="features" rows={6} defaultValue={cart?.features} className="input-lux resize-none" placeholder={"14\" alloy wheels\nLED light package\nBluetooth soundbar"} />
          </div>
        </div>
      </section>

      <section className="border border-slate-line bg-coal p-7">
        <h2 className="font-display text-xl font-semibold text-cream">Photos</h2>

        {cart && cart.images.length > 0 && (
          <div className="mt-6">
            <p className="label-lux">Current photos (first photo is the cover)</p>
            <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-5">
              {cart.images.map((img, i) => (
                <div key={img.id} className="group relative border border-slate-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt="" className="aspect-[3/2] w-full object-cover" />
                  {i === 0 && (
                    <span className="absolute left-1.5 top-1.5 bg-ink/80 px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.15em] text-gold">
                      Cover
                    </span>
                  )}
                  <div className="absolute inset-x-0 bottom-0 flex justify-between bg-ink/85 p-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      type="submit"
                      formAction={moveCartImage}
                      name="direction"
                      value="up"
                      formNoValidate
                      onClick={(e) => {
                        const form = e.currentTarget.form!;
                        (form.elements.namedItem("imageActionId") as HTMLInputElement).value = img.id;
                      }}
                      className="px-2 text-xs text-cream hover:text-red-bright"
                      title="Move earlier"
                    >
                      ←
                    </button>
                    <button
                      type="submit"
                      formAction={deleteCartImage}
                      formNoValidate
                      onClick={(e) => {
                        if (!window.confirm("Delete this photo?")) {
                          e.preventDefault();
                          return;
                        }
                        const form = e.currentTarget.form!;
                        (form.elements.namedItem("imageActionId") as HTMLInputElement).value = img.id;
                      }}
                      className="px-2 text-xs text-red-bright hover:text-red"
                      title="Delete photo"
                    >
                      ✕
                    </button>
                    <button
                      type="submit"
                      formAction={moveCartImage}
                      name="direction"
                      value="down"
                      formNoValidate
                      onClick={(e) => {
                        const form = e.currentTarget.form!;
                        (form.elements.namedItem("imageActionId") as HTMLInputElement).value = img.id;
                      }}
                      className="px-2 text-xs text-cream hover:text-red-bright"
                      title="Move later"
                    >
                      →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <label className="label-lux">Add photos (you can select multiple)</label>
          <input
            type="file"
            name="images"
            multiple
            accept="image/*"
            onChange={(e) => onFilesSelected(e.target.files)}
            className="block w-full cursor-pointer border border-dashed border-slate-line bg-ink p-6 text-sm text-muted file:mr-4 file:cursor-pointer file:border-0 file:bg-red file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-[0.15em] file:text-cream"
          />
          {previews.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-5">
              {previews.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="preview" className="aspect-[3/2] w-full border border-slate-line object-cover opacity-80" />
              ))}
            </div>
          )}
        </div>
      </section>

      <input type="hidden" name="imageActionId" />

      {state?.error && <p className="text-sm text-red-bright">{state.error}</p>}

      <div className="flex gap-4">
        <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
          {pending ? "Saving..." : cart ? "Save Changes" : "Create Listing"}
        </button>
      </div>
    </form>
  );
}
