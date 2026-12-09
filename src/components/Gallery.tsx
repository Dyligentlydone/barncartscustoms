"use client";

import { useState } from "react";

export default function Gallery({
  images,
  alt,
}: {
  images: { url: string }[];
  alt: string;
}) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[3/2] items-center justify-center border border-slate-line bg-navy-deep text-muted">
        Photos coming soon
      </div>
    );
  }

  return (
    <div>
      <div className="aspect-[3/2] overflow-hidden border border-slate-line bg-navy-deep">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[active].url}
          alt={alt}
          className="h-full w-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-3">
          {images.map((img, i) => (
            <button
              key={img.url + i}
              onClick={() => setActive(i)}
              className={`aspect-[3/2] overflow-hidden border transition-colors ${
                i === active ? "border-red" : "border-slate-line hover:border-muted"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt={`${alt} ${i + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
