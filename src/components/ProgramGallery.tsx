import { useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
};

export default function ProgramGallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<GalleryImage | null>(null);

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
        {images.map((img) => (
          <button
            key={img.src + img.alt}
            type="button"
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-black/20"
            onClick={() => setOpen(img)}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="h-32 sm:h-36 md:h-44 lg:h-52 w-full object-cover group-hover:scale-[1.03] transition"
              loading="lazy"
            />
            <div className="absolute inset-0 ring-0 group-hover:ring-2 ring-brand-peach/40 transition" />
          </button>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-[95vw] max-h-[95vh] w-full">
            <img
              src={open.src}
              alt={open.alt}
              className="w-full h-auto max-h-[75vh] object-contain rounded-lg md:rounded-xl border border-white/10"
            />
            <div className="mt-3 text-center text-brand-text text-sm md:text-base font-semibold">{open.alt}</div>
          </div>
        </div>
      )}
    </div>
  );
}

