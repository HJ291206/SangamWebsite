import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { Instagram, Mail, MapPin, Menu, X } from "lucide-react";
import { club } from "../../data/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-[#7A1F1F] text-[#F5C26B] font-hindi text-2xl ring-2 ring-[#C99A3B]/70">स</span>
      <span className="leading-tight">
        <span className={`font-display block text-xl font-bold ${light ? "text-white" : "text-[#2A1A12]"}`}>Sangam</span>
        <span className={`block text-[11px] uppercase tracking-[0.14em] ${light ? "text-white/70" : "text-[#6b5446]"}`}>UP Culture Club · VIT Chennai</span>
      </span>
    </Link>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF5EA] text-[#2A1A12]">
      <header className="sticky top-0 z-50 border-b border-[#7A1F1F]/10 bg-[#FBF5EA]/90 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"}
                className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-medium transition-colors ${isActive ? "bg-[#7A1F1F] text-white" : "text-[#2A1A12] hover:bg-[#7A1F1F]/10"}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <button className="rounded-lg p-2 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-[#7A1F1F]/10 bg-[#FBF5EA] px-5 pb-4 md:hidden" aria-label="Mobile">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"}
                className={({ isActive }) => `block rounded-lg px-3 py-3 text-base font-medium ${isActive ? "bg-[#7A1F1F] text-white" : ""}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="bg-[#2A1210] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              A student club at VIT Chennai that keeps the music, dance, literature and festivals of Uttar Pradesh alive on campus.
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg text-[#F5C26B]">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {links.map((l) => (<li key={l.to}><Link className="hover:text-[#F5C26B]" to={l.to}>{l.label}</Link></li>))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg text-[#F5C26B]">Find us</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> VIT Chennai, Vandalur-Kelambakkam Road, Chennai 600127</li>
              {club.contact.email && <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4" /><a href={`mailto:${club.contact.email}`}>{club.contact.email}</a></li>}
              {club.contact.instagram && <li className="flex gap-2"><Instagram className="mt-0.5 h-4 w-4" /><a href={club.contact.instagram} target="_blank" rel="noreferrer">Instagram</a></li>}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Sangam Club, VIT Chennai
        </div>
      </footer>
    </div>
  );
}
