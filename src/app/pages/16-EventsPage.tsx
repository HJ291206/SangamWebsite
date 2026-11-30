import { useMemo, useState } from "react";
import { ExternalLink, Users } from "lucide-react";
import { categories, events, formatDate } from "../../data/site";
import { PageHeader } from "../components/Section";

export function EventsPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const list = useMemo(
    () => events.filter((e) => cat === "All" || e.category === cat).sort((a, b) => b.date.localeCompare(a.date)),
    [cat],
  );
  return (
    <>
      <PageHeader eyebrow="Events" title="What we did in 2025-26">
        Every event from the year, from the big stages to the small sessions. Tap a write-up to read the full report.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter events">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} role="tab" aria-selected={cat === c}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${cat === c ? "bg-[#7A1F1F] text-white" : "bg-white text-[#2A1A12] ring-1 ring-[#7A1F1F]/15 hover:bg-[#7A1F1F]/10"}`}>
              {c}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#6b5446]">{list.length} activities, newest first</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {list.map((e) => (
            <article key={e.name + e.date} className="flex overflow-hidden rounded-2xl border border-[#7A1F1F]/10 bg-white">
              {e.image && <img src={e.image} alt="" loading="lazy" className="hidden w-36 shrink-0 object-cover sm:block" />}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-[#E8892B]/15 px-2.5 py-1 font-semibold text-[#9a4f0c]">{e.category}</span>
                  <span className="text-[#6b5446]">{formatDate(e.date)}</span>
                </div>
                <h3 className="font-display mt-2 text-xl font-bold">{e.name}</h3>
                <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-[#4b3a30]">{e.summary}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-[#6b5446]"><Users className="h-4 w-4" />{e.participants}</span>
                  {e.writeup && (
                    <a href={e.writeup} target="_blank" rel="noreferrer" className="flex items-center gap-1 font-semibold text-[#7A1F1F] hover:underline">
                      Read write-up <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
