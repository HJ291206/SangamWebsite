import { useState } from "react";
import { X } from "lucide-react";
import { gallery } from "../../data/site";
import { PageHeader } from "../components/Section";

export function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <PageHeader eyebrow="Gallery" title="Moments from our events">Photos from UDAY, Rasleela and Rang Manch.</PageHeader>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="columns-2 gap-4 md:columns-3">
          {gallery.map((g, i) => (
            <button key={g.src} onClick={() => setActive(i)} className="group mb-4 block w-full overflow-hidden rounded-xl text-left">
              <img src={g.src} alt={g.alt} loading="lazy" className="w-full transition duration-300 group-hover:scale-[1.03]" />
              <span className="block bg-white px-3 py-2 text-xs text-[#6b5446]">{g.caption}</span>
            </button>
          ))}
        </div>
      </section>
      {active !== null && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-4" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <button className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white" aria-label="Close"><X className="h-6 w-6" /></button>
          <figure onClick={(e) => e.stopPropagation()} className="max-h-full max-w-4xl">
            <img src={gallery[active].src} alt={gallery[active].alt} className="max-h-[80vh] rounded-lg object-contain" />
            <figcaption className="mt-2 text-center text-sm text-white/80">{gallery[active].caption}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
