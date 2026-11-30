import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { club } from "../../data/site";
import { PageHeader } from "../components/Section";

export function ContactPage() {
  const c = club.contact;
  const items = [
    { icon: MapPin, label: "Visit", value: "VIT Chennai, Vandalur-Kelambakkam Road, Chennai 600127", href: undefined },
    c.email && { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    c.instagram && { icon: Instagram, label: "Instagram", value: c.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@").replace(/\/$/, ""), href: c.instagram },
    c.phone && { icon: Phone, label: "Phone", value: c.phone, href: `tel:${c.phone}` },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href?: string }[];

  return (
    <>
      <PageHeader eyebrow="Contact" title="Come say hello">Questions, collaborations or want to join the next event? Find us here.</PageHeader>
      <section className="mx-auto max-w-3xl px-5 py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="rounded-2xl border border-[#7A1F1F]/10 bg-white p-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#7A1F1F]/10 text-[#7A1F1F]"><Icon className="h-5 w-5" /></span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#B5651D]">{label}</p>
              {href ? <a href={href} className="mt-1 block break-words font-medium hover:underline">{value}</a> : <p className="mt-1 font-medium">{value}</p>}
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-[#4b3a30]">Sangam is part of the clubs run through the Office of Students' Welfare at VIT Chennai.</p>
      </section>
    </>
  );
}
