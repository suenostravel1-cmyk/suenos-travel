import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { X, Phone, Menu } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

const defaultNavLinks = [
  { label: "Home", path: "/" },
  { label: "Circuits", path: "/circuits" },
  { label: "Destinations", path: "/destinations" },
  { label: "MICE", path: "/mice" },
  { label: "B2B", path: "/b2b" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { get, getJson } = useSettings();

  const headerNavLinks = getJson<{ id: string; label: string; url: string }[]>("headerNavLinks") || [];
  const navLinks = headerNavLinks.length > 0
    ? headerNavLinks.map((l) => ({ label: l.label, path: l.url }))
    : defaultNavLinks;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[rgba(30,41,59,0.06)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 flex items-center justify-between h-16 md:h-18">
          <Link to="/" className="font-display text-xl md:text-2xl text-[#0f172a] tracking-tight">
            {get("headerLogoText") || "Suenos Travel"}
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.slice(0, 5).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-[#9b2335]"
                    : "text-[#64748b] hover:text-[#0f172a]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={get("headerCtaLink")}
              className="hidden md:inline-flex items-center px-5 py-2.5 bg-[#9b2335] text-white text-sm font-medium rounded-lg hover:bg-[#7a1c2a] transition-colors"
            >
              {get("headerCtaText")}
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 text-[#0f172a]"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-white transition-all duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-full flex flex-col">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="font-display text-xl text-[#0f172a]" onClick={() => setMenuOpen(false)}>
              {get("headerLogoText")}
            </Link>
            <button onClick={() => setMenuOpen(false)} className="p-2 text-[#0f172a]" aria-label="Close menu">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-center">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 font-display text-2xl text-[#0f172a] hover:text-[#9b2335] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="py-8 flex flex-col gap-4">
            <Link to={get("headerCtaLink")} className="btn-primary w-full" onClick={() => setMenuOpen(false)}>
              {get("headerCtaText")}
            </Link>
            {get("headerShowWhatsApp") === "true" && (
            <a
              href={get("whatsappLink")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full"
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp {get("phoneMain")}
            </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
