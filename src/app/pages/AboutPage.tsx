import { img, stats } from "../../data/site";
import { Eyebrow, PageHeader } from "../components/Section";

export function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="A home for UP's culture at VIT Chennai">
        Sangam celebrates and preserves the heritage of Uttar Pradesh, and builds a community around it.
      </PageHeader>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <Eyebrow>Our objective</Eyebrow>
          <h2 className="font-display text-3xl font-bold">Culture you can take part in</h2>
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-[#4b3a30]">
            <p>Sangam is a platform where the traditions, art forms and regional diversity of Uttar Pradesh come alive. Through music, dance, literature, festivals and folklore, we show what the state is about and build pride in it among our members.</p>
            <p>Beyond performance, we want an inclusive community where people connect, collaborate and grow. Our events encourage creativity, leadership and active participation, whether you are on stage or helping behind it.</p>
            <p>We try to bridge tradition and modern expression, so the spirit of Uttar Pradesh keeps inspiring the youth.</p>
          </div>
        </div>
        <img src={img("uday-1.jpg")} alt="Sangam members at UDAY" className="h-full max-h-[420px] w-full rounded-2xl object-cover" />
      </section>

      <section className="bg-[#F3E7D3] py-16">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>2025-26 in numbers</Eyebrow>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white p-6">
                <p className="font-display text-4xl font-bold text-[#7A1F1F]">{s.value}</p>
                <p className="mt-2 font-semibold">{s.label}</p>
                <p className="text-sm text-[#6b5446]">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="font-display text-3xl font-bold">Three kinds of events</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["Our own events", "Flagship shows like UDAY and Rang Manch, plus smaller sessions on literature, debate, Sanskrit recitation and games."],
            ["Collaborations", "Joint events with other clubs and initiatives, such as the Trekking Club and Project Mathura."],
            ["Campus support", "Performances and volunteering at VIT-wide events, from Vibrance to Republic Day and Anti-Ragging Week."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-[#7A1F1F]/10 bg-white p-6">
              <h3 className="font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 leading-relaxed text-[#4b3a30]">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
