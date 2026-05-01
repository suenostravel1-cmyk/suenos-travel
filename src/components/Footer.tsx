import { Link } from "react-router";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { useSettings } from "@/hooks/useSettings";

const footerLinkClass = "text-slate-400 text-sm hover:text-[#c9a84c] transition-colors duration-200 inline-flex items-center group";

export default function Footer() {
  const { get, getJson } = useSettings();

  // Get active addresses
  const addresses = getJson<{ id: string; title: string; fullAddress: string; city: string; postalCode: string; country: string; googleMaps: string; isActive: boolean }[]>("addresses") || [];
  const activeAddresses = addresses.filter((a) => a.isActive);

  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-display text-2xl text-white block mb-4 hover:text-[#c9a84c] transition-colors">
              {get("siteName")}
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              {get("footerDescription")}
            </p>
            <div className="space-y-2.5 text-sm text-slate-400">
              {/* Addresses */}
              {activeAddresses.map((addr) => (
                <div key={addr.id} className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#c9a84c] flex-shrink-0 mt-0.5" />
                  <div>
                    {addr.title && <span className="text-white text-xs block">{addr.title}</span>}
                    <span>{addr.fullAddress || `${addr.city}, ${addr.country}`}</span>
                  </div>
                </div>
              ))}
              {activeAddresses.length === 0 && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#c9a84c] flex-shrink-0" />
                  <span>{get("addresses") ? JSON.parse(get("addresses"))[0]?.city : "" || "Morocco"}</span>
                </div>
              )}
              <a href={`mailto:${get("emailMain")}`} className="flex items-center gap-2 hover:text-[#c9a84c] transition-colors">
                <Mail className="w-4 h-4 text-[#c9a84c] flex-shrink-0" />
                <span>{get("emailMain")}</span>
              </a>
              <a href={get("whatsappLink")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#c9a84c] transition-colors">
                <Phone className="w-4 h-4 text-[#c9a84c] flex-shrink-0" />
                <span>{get("phoneMain")}</span>
              </a>
            </div>
          </div>

          {/* Column 1 Links */}
          <div>
            <h4 className="font-display text-lg text-white mb-5">{get("footerColumn1Title")}</h4>
            <ul className="space-y-3">
              {getJson("footerColumn1Links") || [].map((link) => (
                <li key={link.id}>
                  <Link to={link.url} className={footerLinkClass}>
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 Links */}
          <div>
            <h4 className="font-display text-lg text-white mb-5">{get("footerColumn2Title")}</h4>
            <ul className="space-y-3">
              {getJson("footerColumn2Links") || [].map((link) => (
                <li key={link.id}>
                  <Link to={link.url} className={footerLinkClass}>
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Column */}
          <div>
            <h4 className="font-display text-lg text-white mb-5">{get("footerColumn3Title")}</h4>
            <p className="text-slate-400 text-sm mb-5">
              {get("footerColumn3Text")}
            </p>
            <div className="flex flex-col gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#9b2335] text-white text-sm font-medium rounded-lg hover:bg-[#7a1c2a] hover:shadow-md transition-all duration-200"
              >
                {get("headerCtaText")}
              </Link>
              <a
                href={get("whatsappLink")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 border border-[#25D366] text-[#25D366] text-sm font-medium rounded-lg hover:bg-[#25D366]/10 hover:shadow-md transition-all duration-200"
              >
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} {get("siteName")}. All rights reserved. {get("copyrightText")}
          </p>
          <div className="flex items-center gap-6">
            <Link to={get("footerPrivacyLink")} className="text-slate-500 text-xs hover:text-[#c9a84c] transition-colors">Privacy</Link>
            <Link to={get("footerTermsLink")} className="text-slate-500 text-xs hover:text-[#c9a84c] transition-colors">Terms</Link>
            {get("footerShowAdminLink") === "true" && (
              <Link to="/admin/login" className="text-slate-600 text-xs hover:text-[#c9a84c] transition-colors">Admin</Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
