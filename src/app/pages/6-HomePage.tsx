import { Link } from "react-router";
import { ArrowRight, Music2, BookOpen, PartyPopper, Puzzle } from "lucide-react";
import { events, formatDate, gallery, img, pillars, stats } from "../../data/site";
import { Eyebrow } from "../components/Section";

const icons = [Music2, BookOpen, PartyPopper, Puzzle];

export function HomePage() {
  const featured = events.filter((e) => e.category === "Flagship" && e.image).slice(0, 3);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#2A1210] text-white">
        <img src={img("holi-2.jpg")} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2A1210] via-[#2A1210]/85 to-[#7A1F1F]/40" />
        <div className="mx-auto max-w-6xl px-5 py-24 md:py-36">
          <p className="font-hindi text-5xl text-[#F5C26B] md:text-6xl">संगम</p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Where the culture of Uttar Pradesh meets campus life.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Sangam is the UP culture club of VIT Chennai. We bring music, dance, literature, festivals and folklore to students from every state.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/events" className="inline-flex items-center gap-2 rounded-full bg-[#E8892B] px-6 py-3 font-semibold text-[#2A1210] transition hover:bg-[#F5A04A]">
              See our events <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/about" className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10">About the club</Link>
          </div>
        </div>
      </section>

      <section className="border-b border-[#7A1F1F]/10 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-bold text-[#7A1F1F]">{s.value}</p>
              <p className="mt-1 text-sm font-semibold">{s.label}</p>
              <p className="text-xs text-[#6b5446]">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="font-display max-w-2xl text-3xl font-bold md:text-4xl">Tradition, made fun for the people who live on campus.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <div key={p.title} className="flex gap-4 rounded-2xl border border-[#7A1F1F]/10 bg-white p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#7A1F1F]/10 text-[#7A1F1F]"><Icon className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-display text-lg font-bold">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#4b3a30]">{p.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#F3E7D3] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between gap-4">
            <div><Eyebrow>Highlights of 2025-26</Eyebrow><h2 className="font-display text-3xl font-bold md:text-4xl">Our flagship events</h2></div>
            <Link to="/events" className="hidden items-center gap-1 text-sm font-semibold text-[#7A1F1F] md:flex">All events <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((e) => (
              <article key={e.name} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img src={e.image} alt={e.name} loading="lazy" className="h-52 w-full object-cover" />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B5651D]">{formatDate(e.date)} · {e.participants} participants</p>
                  <h3 className="font-display mt-2 text-xl font-bold">{e.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4b3a30]">{e.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-4">
          <div><Eyebrow>Moments</Eyebrow><h2 className="font-display text-3xl font-bold md:text-4xl">From the stage and the stalls</h2></div>
          <Link to="/gallery" className="hidden items-center gap-1 text-sm font-semibold text-[#7A1F1F] md:flex">Full gallery <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.slice(0, 8).map((g, i) => (
            <img key={g.src} src={g.src} alt={g.alt} loading="lazy" className={`h-44 w-full rounded-xl object-cover md:h-56 ${i === 0 ? "col-span-2 md:col-span-2" : ""}`} />
          ))}
        </div>
      </section>

      <section className="bg-[#7A1F1F] py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="font-display text-3xl font-bold">Want to perform, organise or just join in?</h2>
          <p className="mt-3 text-white/80">Every event is open to students from any state. Get in touch and we will tell you what is coming next.</p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F5C26B] px-6 py-3 font-semibold text-[#2A1210] hover:bg-[#ffd68a]">Contact us <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </>
  );
}
