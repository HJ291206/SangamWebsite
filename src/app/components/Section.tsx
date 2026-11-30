import { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#B5651D]">{children}</p>;
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[#7A1F1F] text-white">
      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(#F5C26B 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C26B]">{eyebrow}</p>
        <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
        {children && <p className="mt-4 max-w-2xl text-lg text-white/80">{children}</p>}
      </div>
    </section>
  );
}
