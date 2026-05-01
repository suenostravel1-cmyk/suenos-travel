import { useState } from "react";
import { useLocalSettings, type Address, type NavLink, type TrustBadge } from "@/hooks/useLocalSettings";
import { Save, Plus, Trash2, GripVertical, ToggleLeft, ToggleRight, RefreshCw } from "lucide-react";

const tabs = [
  { id: "general", label: "General" },
  { id: "contact", label: "Contact" },
  { id: "addresses", label: "Addresses" },
  { id: "legal", label: "Legal" },
  { id: "social", label: "Social Media" },
  { id: "header", label: "Header" },
  { id: "footer", label: "Footer" },
  { id: "homepage", label: "Homepage" },
  { id: "languages", label: "Languages" },
];

// ── Reusable Input Components ──
function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-medium text-[#64748b]">{label}</label>
      {children}
      {hint && <p className="text-[10px] text-[#94a3b8]">{hint}</p>}
    </div>
  );
}

function TextInput({ value, onChange, placeholder = "", type = "text" }: { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="input-field w-full" />;
}

function TextArea({ value, onChange, placeholder = "", rows = 3 }: { value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows} className="textarea-field w-full" />;
}

function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!value)} className="flex items-center gap-2 text-sm">
      {value ? <ToggleRight className="w-5 h-5 text-green-500" /> : <ToggleLeft className="w-5 h-5 text-[#cbd5e1]" />}
      <span className="text-[#0f172a]">{label}</span>
    </button>
  );
}

// ── Address Manager ──
function AddressManager({ addresses, onChange }: { addresses: Address[]; onChange: (a: Address[]) => void }) {
  const add = () => {
    const newId = Date.now().toString();
    onChange([...addresses, { id: newId, title: "", fullAddress: "", city: "", postalCode: "", country: "Morocco", googleMaps: "", isActive: true }]);
  };
  const update = (id: string, field: keyof Address, value: any) => {
    onChange(addresses.map((a) => a.id === id ? { ...a, [field]: value } : a));
  };
  const remove = (id: string) => {
    if (confirm("Delete this address?")) onChange(addresses.filter((a) => a.id !== id));
  };

  return (
    <div className="space-y-4">
      {addresses.map((addr, i) => (
        <div key={addr.id} className="border border-custom rounded-lg p-4 space-y-3 bg-[#fafafa]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748b]">Address #{i + 1}</span>
            <div className="flex items-center gap-2">
              <Toggle label="Active" value={addr.isActive} onChange={(v) => update(addr.id, "isActive", v)} />
              <button onClick={() => remove(addr.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Field label="Title"><TextInput value={addr.title} onChange={(v) => update(addr.id, "title", v)} placeholder="Agadir Office" /></Field>
            <Field label="City"><TextInput value={addr.city} onChange={(v) => update(addr.id, "city", v)} placeholder="Agadir" /></Field>
          </div>
          <Field label="Full Address"><TextArea value={addr.fullAddress} onChange={(v) => update(addr.id, "fullAddress", v)} placeholder="Street, building, floor, office number" rows={2} /></Field>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Field label="Postal Code"><TextInput value={addr.postalCode} onChange={(v) => update(addr.id, "postalCode", v)} placeholder="80000" /></Field>
            <Field label="Country"><TextInput value={addr.country} onChange={(v) => update(addr.id, "country", v)} placeholder="Morocco" /></Field>
            <Field label="Google Maps Link"><TextInput value={addr.googleMaps} onChange={(v) => update(addr.id, "googleMaps", v)} placeholder="https://goo.gl/maps/..." /></Field>
          </div>
        </div>
      ))}
      <button onClick={add} className="btn-ghost w-full"><Plus className="w-4 h-4 mr-1" />Add Address</button>
    </div>
  );
}

// ── Nav Link Manager ──
function NavLinkManager({ links, onChange }: { links: NavLink[]; onChange: (l: NavLink[]) => void }) {
  const add = () => { onChange([...links, { id: Date.now().toString(), label: "", url: "" }]); };
  const update = (id: string, field: keyof NavLink, value: string) => { onChange(links.map((l) => l.id === id ? { ...l, [field]: value } : l)); };
  const remove = (id: string) => { onChange(links.filter((l) => l.id !== id)); };

  return (
    <div className="space-y-2">
      {links.map((link, i) => (
        <div key={link.id} className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-[#cbd5e1] flex-shrink-0" />
          <span className="text-xs text-[#94a3b8] w-5">{i + 1}</span>
          <input value={link.label} onChange={(e) => update(link.id, "label", e.target.value)} placeholder="Label" className="input-field flex-1 text-sm py-1.5" />
          <input value={link.url} onChange={(e) => update(link.id, "url", e.target.value)} placeholder="/path" className="input-field flex-1 text-sm py-1.5" />
          <button onClick={() => remove(link.id)} className="text-red-400 hover:text-red-600 flex-shrink-0"><Trash2 className="w-4 h-4" /></button>
        </div>
      ))}
      <button onClick={add} className="btn-ghost text-sm py-1.5"><Plus className="w-3 h-3 mr-1" />Add Link</button>
    </div>
  );
}

// ── Trust Badge Manager ──
function TrustBadgeManager({ badges, onChange }: { badges: TrustBadge[]; onChange: (b: TrustBadge[]) => void }) {
  const add = () => { onChange([...badges, { id: Date.now().toString(), icon: "Star", title: "", subtitle: "" }]); };
  const update = (id: string, field: keyof TrustBadge, value: string) => { onChange(badges.map((b) => b.id === id ? { ...b, [field]: value } : b)); };
  const remove = (id: string) => { if (confirm("Delete this badge?")) onChange(badges.filter((b) => b.id !== id)); };
  const icons = ["Shield", "MapPin", "Users", "Star", "Globe", "Clock", "Phone", "Mail", "Check", "Award"];

  return (
    <div className="space-y-3">
      {badges.map((badge, i) => (
        <div key={badge.id} className="flex items-center gap-2">
          <span className="text-xs text-[#94a3b8] w-5">{i + 1}</span>
          <select value={badge.icon} onChange={(e) => update(badge.id, "icon", e.target.value)} className="input-field text-sm py-1.5 w-[100px]">
            {icons.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
          </select>
          <input value={badge.title} onChange={(e) => update(badge.id, "title", e.target.value)} placeholder="Title" className="input-field flex-1 text-sm py-1.5" />
          <input value={badge.subtitle} onChange={(e) => update(badge.id, "subtitle", e.target.value)} placeholder="Subtitle" className="input-field flex-1 text-sm py-1.5" />
          <button onClick={() => remove(badge.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
        </div>
      ))}
      <button onClick={add} className="btn-ghost text-sm py-1.5"><Plus className="w-3 h-3 mr-1" />Add Badge</button>
    </div>
  );
}

// ── MAIN SETTINGS SECTION ──
export default function SettingsSection() {
  const { settings, setSettings, resetToDefaults } = useLocalSettings();
  const [activeTab, setActiveTab] = useState("general");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg text-[#0f172a]">Website Settings</h3>
        <div className="flex items-center gap-2">
          {saved && <span className="text-xs text-green-600 font-medium">Saved!</span>}
          <button onClick={handleSave} className="btn-primary text-sm"><Save className="w-4 h-4 mr-1" />Save Changes</button>
          <button onClick={resetToDefaults} className="btn-ghost text-sm text-red-400 hover:text-red-600"><RefreshCw className="w-4 h-4 mr-1" />Reset</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 border-b border-custom pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-3 py-2 text-xs font-medium rounded-t-lg transition-colors ${activeTab === t.id ? "bg-[#9b2335] text-white" : "text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9]"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl border p-6 max-w-[900px]">
        {/* ── GENERAL ── */}
        {activeTab === "general" && (
          <div className="space-y-5">
            <h4 className="text-sm font-medium text-[#0f172a] mb-4">Company Identity</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Website Name"><TextInput value={settings.siteName} onChange={(v) => setSettings({ siteName: v })} /></Field>
              <Field label="Main Slogan"><TextInput value={settings.siteSlogan} onChange={(v) => setSettings({ siteSlogan: v })} /></Field>
            </div>
            <Field label="Short Description"><TextArea value={settings.siteDescription} onChange={(v) => setSettings({ siteDescription: v })} rows={2} /></Field>
            <Field label="Long About Description"><TextArea value={settings.aboutLong} onChange={(v) => setSettings({ aboutLong: v })} rows={4} /></Field>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Logo URL" hint="Leave empty to use text logo"><TextInput value={settings.logo} onChange={(v) => setSettings({ logo: v })} placeholder="/logo.png" /></Field>
              <Field label="Favicon URL"><TextInput value={settings.favicon} onChange={(v) => setSettings({ favicon: v })} placeholder="/favicon.ico" /></Field>
            </div>
          </div>
        )}

        {/* ── CONTACT ── */}
        {activeTab === "contact" && (
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Phone & WhatsApp</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Main Phone"><TextInput value={settings.phoneMain} onChange={(v) => setSettings({ phoneMain: v })} /></Field>
                <Field label="Secondary Phone"><TextInput value={settings.phoneSecondary} onChange={(v) => setSettings({ phoneSecondary: v })} /></Field>
                <Field label="WhatsApp Number"><TextInput value={settings.whatsappNumber} onChange={(v) => setSettings({ whatsappNumber: v })} /></Field>
                <Field label="WhatsApp Link"><TextInput value={settings.whatsappLink} onChange={(v) => setSettings({ whatsappLink: v })} /></Field>
              </div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Email Addresses</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Main Email"><TextInput value={settings.emailMain} onChange={(v) => setSettings({ emailMain: v })} /></Field>
                <Field label="Secondary Email"><TextInput value={settings.emailSecondary} onChange={(v) => setSettings({ emailSecondary: v })} /></Field>
                <Field label="Admin Email"><TextInput value={settings.emailAdmin} onChange={(v) => setSettings({ emailAdmin: v })} /></Field>
                <Field label="Contact Form Receiving Email"><TextInput value={settings.emailContactForm} onChange={(v) => setSettings({ emailContactForm: v })} /></Field>
              </div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Working Hours</h4>
              <Field label="Working Hours"><TextArea value={settings.workingHours} onChange={(v) => setSettings({ workingHours: v })} rows={3} /></Field>
            </div>
          </div>
        )}

        {/* ── ADDRESSES ── */}
        {activeTab === "addresses" && (
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-[#0f172a] mb-2">Address Manager</h4>
            <p className="text-xs text-[#64748b] mb-4">Add, edit, or delete office addresses. Each address can have a title, full address, city, postal code, and Google Maps link.</p>
            <AddressManager addresses={settings.addresses} onChange={(a) => setSettings({ addresses: a })} />
          </div>
        )}

        {/* ── LEGAL ── */}
        {activeTab === "legal" && (
          <div className="space-y-5">
            <h4 className="text-sm font-medium text-[#0f172a] mb-4">Legal & License Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="ODV License Number"><TextInput value={settings.odvLicense} onChange={(v) => setSettings({ odvLicense: v })} /></Field>
              <Field label="IATA Code"><TextInput value={settings.iataCode} onChange={(v) => setSettings({ iataCode: v })} /></Field>
              <Field label="Company Legal Name"><TextInput value={settings.legalName} onChange={(v) => setSettings({ legalName: v })} /></Field>
              <Field label="ICE"><TextInput value={settings.ice} onChange={(v) => setSettings({ ice: v })} /></Field>
              <Field label="RC (Registre de Commerce)"><TextInput value={settings.rc} onChange={(v) => setSettings({ rc: v })} /></Field>
              <Field label="IF (Identifiant Fiscal)"><TextInput value={settings.ifNumber} onChange={(v) => setSettings({ ifNumber: v })} /></Field>
              <Field label="Patente / TP"><TextInput value={settings.patente} onChange={(v) => setSettings({ patente: v })} /></Field>
            </div>
            <Field label="Copyright / Footer Legal Text"><TextInput value={settings.copyrightText} onChange={(v) => setSettings({ copyrightText: v })} /></Field>
          </div>
        )}

        {/* ── SOCIAL ── */}
        {activeTab === "social" && (
          <div className="space-y-5">
            <h4 className="text-sm font-medium text-[#0f172a] mb-4">Social Media Links</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Instagram"><TextInput value={settings.instagram} onChange={(v) => setSettings({ instagram: v })} placeholder="https://instagram.com/..." /></Field>
              <Field label="Facebook"><TextInput value={settings.facebook} onChange={(v) => setSettings({ facebook: v })} placeholder="https://facebook.com/..." /></Field>
              <Field label="TikTok"><TextInput value={settings.tiktok} onChange={(v) => setSettings({ tiktok: v })} placeholder="https://tiktok.com/@..." /></Field>
              <Field label="LinkedIn"><TextInput value={settings.linkedin} onChange={(v) => setSettings({ linkedin: v })} placeholder="https://linkedin.com/company/..." /></Field>
              <Field label="YouTube"><TextInput value={settings.youtube} onChange={(v) => setSettings({ youtube: v })} placeholder="https://youtube.com/..." /></Field>
              <Field label="Google Business Profile"><TextInput value={settings.googleBusiness} onChange={(v) => setSettings({ googleBusiness: v })} placeholder="https://g.page/..." /></Field>
            </div>
          </div>
        )}

        {/* ── HEADER ── */}
        {activeTab === "header" && (
          <div className="space-y-5">
            <div>
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Logo & CTA</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Logo Text"><TextInput value={settings.headerLogoText} onChange={(v) => setSettings({ headerLogoText: v })} /></Field>
                <Field label="CTA Button Text"><TextInput value={settings.headerCtaText} onChange={(v) => setSettings({ headerCtaText: v })} /></Field>
                <Field label="CTA Button Link"><TextInput value={settings.headerCtaLink} onChange={(v) => setSettings({ headerCtaLink: v })} /></Field>
              </div>
              <div className="flex flex-wrap gap-6 mt-4">
                <Toggle label="Show Phone in Header" value={settings.headerShowPhone} onChange={(v) => setSettings({ headerShowPhone: v })} />
                <Toggle label="Show WhatsApp in Header" value={settings.headerShowWhatsApp} onChange={(v) => setSettings({ headerShowWhatsApp: v })} />
              </div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Navigation Links</h4>
              <NavLinkManager links={settings.headerNavLinks} onChange={(l) => setSettings({ headerNavLinks: l })} />
            </div>
          </div>
        )}

        {/* ── FOOTER ── */}
        {activeTab === "footer" && (
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Footer Settings</h4>
              <Field label="Footer Description"><TextArea value={settings.footerDescription} onChange={(v) => setSettings({ footerDescription: v })} rows={2} /></Field>
              <div className="flex flex-wrap gap-6 mt-3">
                <Toggle label="Show Admin Link" value={settings.footerShowAdminLink} onChange={(v) => setSettings({ footerShowAdminLink: v })} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <Field label="Privacy Page Link"><TextInput value={settings.footerPrivacyLink} onChange={(v) => setSettings({ footerPrivacyLink: v })} /></Field>
                <Field label="Terms Page Link"><TextInput value={settings.footerTermsLink} onChange={(v) => setSettings({ footerTermsLink: v })} /></Field>
              </div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Column 1: {settings.footerColumn1Title}</h4>
              <Field label="Column Title"><TextInput value={settings.footerColumn1Title} onChange={(v) => setSettings({ footerColumn1Title: v })} /></Field>
              <div className="mt-3"><NavLinkManager links={settings.footerColumn1Links} onChange={(l) => setSettings({ footerColumn1Links: l })} /></div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Column 2: {settings.footerColumn2Title}</h4>
              <Field label="Column Title"><TextInput value={settings.footerColumn2Title} onChange={(v) => setSettings({ footerColumn2Title: v })} /></Field>
              <div className="mt-3"><NavLinkManager links={settings.footerColumn2Links} onChange={(l) => setSettings({ footerColumn2Links: l })} /></div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Column 3: CTA</h4>
              <Field label="Column Title"><TextInput value={settings.footerColumn3Title} onChange={(v) => setSettings({ footerColumn3Title: v })} /></Field>
              <Field label="CTA Text"><TextArea value={settings.footerColumn3Text} onChange={(v) => setSettings({ footerColumn3Text: v })} rows={2} /></Field>
            </div>
          </div>
        )}

        {/* ── HOMEPAGE ── */}
        {activeTab === "homepage" && (
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Hero Section</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Subtitle"><TextInput value={settings.heroSubtitle} onChange={(v) => setSettings({ heroSubtitle: v })} /></Field>
                <Field label="Main Title"><TextInput value={settings.heroTitle} onChange={(v) => setSettings({ heroTitle: v })} /></Field>
              </div>
              <Field label="Description"><TextArea value={settings.heroDescription} onChange={(v) => setSettings({ heroDescription: v })} rows={2} /></Field>
              <Field label="Hero Image URL"><TextInput value={settings.heroImage} onChange={(v) => setSettings({ heroImage: v })} /></Field>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                <Field label="Button 1 Text"><TextInput value={settings.heroButton1Text} onChange={(v) => setSettings({ heroButton1Text: v })} /></Field>
                <Field label="Button 1 Link"><TextInput value={settings.heroButton1Link} onChange={(v) => setSettings({ heroButton1Link: v })} /></Field>
                <Field label="Button 2 Text"><TextInput value={settings.heroButton2Text} onChange={(v) => setSettings({ heroButton2Text: v })} /></Field>
                <Field label="Button 2 Link"><TextInput value={settings.heroButton2Link} onChange={(v) => setSettings({ heroButton2Link: v })} /></Field>
              </div>
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Trust Badges</h4>
              <TrustBadgeManager badges={settings.trustBadges} onChange={(b) => setSettings({ trustBadges: b })} />
            </div>
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-[#0f172a] mb-4">Section Titles</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Circuits Section Title"><TextInput value={settings.circuitsSectionTitle} onChange={(v) => setSettings({ circuitsSectionTitle: v })} /></Field>
                <Field label="Circuits Section Subtitle"><TextInput value={settings.circuitsSectionSubtitle} onChange={(v) => setSettings({ circuitsSectionSubtitle: v })} /></Field>
                <Field label="Destinations Section Title"><TextInput value={settings.destinationsSectionTitle} onChange={(v) => setSettings({ destinationsSectionTitle: v })} /></Field>
                <Field label="B2B Section Title"><TextInput value={settings.b2bSectionTitle} onChange={(v) => setSettings({ b2bSectionTitle: v })} /></Field>
                <Field label="MICE Section Title"><TextInput value={settings.miceSectionTitle} onChange={(v) => setSettings({ miceSectionTitle: v })} /></Field>
                <Field label="CTA Title"><TextInput value={settings.ctaTitle} onChange={(v) => setSettings({ ctaTitle: v })} /></Field>
              </div>
              <Field label="CTA Description"><TextArea value={settings.ctaDescription} onChange={(v) => setSettings({ ctaDescription: v })} rows={2} /></Field>
            </div>
          </div>
        )}

        {/* ── LANGUAGES ── */}
        {activeTab === "languages" && (
          <div className="space-y-5">
            <h4 className="text-sm font-medium text-[#0f172a] mb-4">Language Settings</h4>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-amber-800">
                <strong>Multilingual support is prepared.</strong> All settings fields are structured to support English, French, and Arabic.
                The current version shows the default language (English). Full multilingual editing will be available in the next update.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border rounded-lg p-4 text-center">
                <span className="text-2xl">🇬🇧</span>
                <p className="font-medium text-sm mt-2">English</p>
                <span className="px-2 py-0.5 text-[10px] bg-green-100 text-green-700 rounded mt-1 inline-block">Active (Default)</span>
              </div>
              <div className="border rounded-lg p-4 text-center opacity-60">
                <span className="text-2xl">🇫🇷</span>
                <p className="font-medium text-sm mt-2">French</p>
                <span className="px-2 py-0.5 text-[10px] bg-[#f1f5f9] text-[#64748b] rounded mt-1 inline-block">Coming Soon</span>
              </div>
              <div className="border rounded-lg p-4 text-center opacity-60">
                <span className="text-2xl">🇸🇦</span>
                <p className="font-medium text-sm mt-2">Arabic</p>
                <span className="px-2 py-0.5 text-[10px] bg-[#f1f5f9] text-[#64748b] rounded mt-1 inline-block">Coming Soon</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
