import { useState } from "react";
import { FaSpotify } from "react-icons/fa";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  { label: "Programação", href: "#agenda" },
  {
    label: "Vibe Reggae",
    href: "https://open.spotify.com/playlist/3fOv088EHdfr3TJMSIG3RZ?si=8183102d96b449ba",
    external: true,
  },
  { label: "Contato", href: "#contato" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <a href="#inicio" className="font-heading font-black text-xl text-gradient-reggae">
          REGGAE NO CRISTO
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  l.external
                    ? "text-primary hover:text-primary/80 font-semibold"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {l.external && <FaSpotify className="w-4 h-4" aria-hidden="true" />}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground"
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-b border-border">
          <ul className="flex flex-col py-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 px-6 py-3 text-sm font-medium transition-colors ${
                    l.external
                      ? "text-primary hover:text-primary/80 font-semibold"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {l.external && <FaSpotify className="w-4 h-4" aria-hidden="true" />}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
