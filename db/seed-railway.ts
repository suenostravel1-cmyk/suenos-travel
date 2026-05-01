import "dotenv/config";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { getDb } from "./queries/connection";
import * as schema from "./schema";

const db = getDb();

async function seed() {
  console.log("[Seed] Starting Railway production seed...\n");

  // ─── Admin User ───
  const adminEmail = process.env.ADMIN_EMAIL || "admin@suenos-travel.ma";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@2024!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const existingAdmin = await db
    .select()
    .from(schema.adminUsers)
    .where(eq(schema.adminUsers.email, adminEmail))
    .limit(1);

  if (existingAdmin.length === 0) {
    await db.insert(schema.adminUsers).values({
      email: adminEmail,
      passwordHash,
      name: "Admin",
      role: "super_admin",
      isActive: true,
    });
    console.log(`[Seed] Admin user created: ${adminEmail}`);
  } else {
    console.log(`[Seed] Admin user already exists: ${adminEmail}`);
  }

  // ─── Default Settings ───
  const defaultSettings = [
    { key: "siteName", value: "Suenos Travel" },
    { key: "siteSlogan", value: "Your Trusted DMC Partner in Morocco" },
    { key: "siteDescription", value: "Your trusted DMC partner in Morocco. Tailor-made experiences for travel agencies, tour operators, and private travelers." },
    { key: "aboutLong", value: "Suenos Travel Incoming Morocco is a licensed destination management company based in Agadir and Casablanca. We specialize in incoming tourism, cultural circuits, Sahara experiences, luxury stays, family trips, MICE, and B2B ground services." },
    { key: "phoneMain", value: "+212 661 925 611" },
    { key: "phoneSecondary", value: "" },
    { key: "whatsappNumber", value: "+212 661 925 611" },
    { key: "whatsappLink", value: "https://wa.me/212661925611" },
    { key: "emailMain", value: "contact@suenos-travel.com" },
    { key: "emailSecondary", value: "" },
    { key: "emailAdmin", value: "admin@suenos-travel.ma" },
    { key: "emailContactForm", value: "contact@suenos-travel.com" },
    { key: "workingHours", value: "Mon - Fri: 9:00 - 18:00\nSat: 9:00 - 13:00" },
    { key: "addresses", value: JSON.stringify([
      { id: "1", title: "Agadir Office", fullAddress: "Boulevard Mohamed VI, Imm. Atlas, 3rd Floor, Office 312", city: "Agadir", postalCode: "80000", country: "Morocco", googleMaps: "", isActive: true },
      { id: "2", title: "Casablanca Office", fullAddress: "Boulevard d'Anfa, Quartier Racine, Immeuble Les Orangers, 2nd Floor", city: "Casablanca", postalCode: "20100", country: "Morocco", googleMaps: "", isActive: true },
    ]) },
    { key: "odvLicense", value: "ODV-0564" },
    { key: "iataCode", value: "54273844" },
    { key: "legalName", value: "Suenos Travel Incoming Morocco SARL" },
    { key: "ice", value: "" },
    { key: "rc", value: "" },
    { key: "ifNumber", value: "" },
    { key: "patente", value: "" },
    { key: "copyrightText", value: "License ODV-0564 \u2022 IATA: 54273844" },
    { key: "headerLogoText", value: "Suenos Travel" },
    { key: "headerShowPhone", value: "true" },
    { key: "headerShowWhatsApp", value: "true" },
    { key: "headerCtaText", value: "Request a Quote" },
    { key: "headerCtaLink", value: "/quote" },
    { key: "headerNavLinks", value: JSON.stringify([
      { id: "1", label: "Home", url: "/" },
      { id: "2", label: "Circuits", url: "/circuits" },
      { id: "3", label: "Destinations", url: "/destinations" },
      { id: "4", label: "MICE", url: "/mice" },
      { id: "5", label: "B2B", url: "/b2b" },
    ]) },
    { key: "footerDescription", value: "Your trusted DMC partner in Morocco. Tailor-made experiences for travel agencies, tour operators, and private travelers since 2010." },
    { key: "footerShowAdminLink", value: "true" },
    { key: "footerPrivacyLink", value: "/privacy" },
    { key: "footerTermsLink", value: "/terms" },
    { key: "footerColumn1Title", value: "Explore" },
    { key: "footerColumn1Links", value: JSON.stringify([
      { id: "1", label: "Circuits", url: "/circuits" },
      { id: "2", label: "Destinations", url: "/destinations" },
      { id: "3", label: "MICE", url: "/mice" },
      { id: "4", label: "B2B Partners", url: "/b2b" },
      { id: "5", label: "Services", url: "/services" },
    ]) },
    { key: "footerColumn2Title", value: "Company" },
    { key: "footerColumn2Links", value: JSON.stringify([
      { id: "1", label: "About Us", url: "/about" },
      { id: "2", label: "Blog", url: "/blog" },
      { id: "3", label: "Contact", url: "/contact" },
      { id: "4", label: "Request a Quote", url: "/quote" },
    ]) },
    { key: "footerColumn3Title", value: "Get Started" },
    { key: "footerColumn3Text", value: "Ready to plan your Morocco program? Get a tailor-made proposal within 24 hours." },
    { key: "heroSubtitle", value: "Suenos Travel Incoming Morocco" },
    { key: "heroTitle", value: "Your Trusted DMC Partner in Morocco" },
    { key: "heroDescription", value: "Tailor-made Morocco travel experiences for international agencies, tour operators, corporate groups, and private travelers." },
    { key: "heroImage", value: "/hero-desktop.jpg" },
    { key: "heroButton1Text", value: "Request a Quote" },
    { key: "heroButton1Link", value: "/quote" },
    { key: "heroButton2Text", value: "Explore Circuits" },
    { key: "heroButton2Link", value: "/circuits" },
    { key: "trustBadges", value: JSON.stringify([
      { id: "1", icon: "Shield", title: "Licensed Agency", subtitle: "ODV-0564" },
      { id: "2", icon: "MapPin", title: "Agadir & Casablanca", subtitle: "Morocco" },
      { id: "3", icon: "Users", title: "B2B Specialist", subtitle: "Net Rates" },
      { id: "4", icon: "Star", title: "Tailor-Made", subtitle: "Custom Programs" },
      { id: "5", icon: "Globe", title: "Local Network", subtitle: "Nationwide" },
    ]) },
    { key: "circuitsSectionTitle", value: "Morocco Circuits" },
    { key: "circuitsSectionSubtitle", value: "Featured" },
    { key: "destinationsSectionTitle", value: "Top Destinations" },
    { key: "b2bSectionTitle", value: "B2B Partners" },
    { key: "miceSectionTitle", value: "MICE & Corporate" },
    { key: "ctaTitle", value: "Let's Build Your Morocco Program Together" },
    { key: "ctaDescription", value: "Tell us your dates, group size, and travel style. We will reply with a clear, tailor-made proposal within 24 hours." },
  ];

  for (const s of defaultSettings) {
    const existing = await db.select().from(schema.siteSettings).where(eq(schema.siteSettings.key, s.key)).limit(1);
    if (existing.length === 0) {
      await db.insert(schema.siteSettings).values({ key: s.key, value: s.value });
      console.log(`[Seed] Setting created: ${s.key}`);
    } else {
      console.log(`[Seed] Setting exists: ${s.key}`);
    }
  }

  // ─── Sample Circuits ───
  const sampleCircuits = [
    {
      slugEn: "imperial-cities-morocco",
      slugFr: "villes-imperiales-maroc",
      titleEn: "Imperial Cities of Morocco",
      titleFr: "Villes Imperiales du Maroc",
      subtitleEn: "A majestic journey through four historic capitals of Morocco",
      duration: "7 to 9 days",
      cities: "Casablanca, Rabat, Meknes, Volubilis, Fes, Marrakech",
      descriptionEn: "A majestic journey through four historic capitals of Morocco",
      travelStyle: "Cultural & Historical",
      isActive: true,
      isFeatured: true,
      image: "/circuit-imperial.jpg",
      region: "Central & Northern Morocco",
    },
    {
      slugEn: "sahara-desert-experience",
      slugFr: "experience-desert-sahara",
      titleEn: "Sahara Desert Experience",
      titleFr: "Experience Desert du Sahara",
      subtitleEn: "An unforgettable journey into the heart of the Moroccan Sahara with camel treks and luxury desert camps",
      duration: "4 to 6 days",
      cities: "Marrakech, High Atlas, Ait Ben Haddou, Ouarzazate, Merzouga",
      descriptionEn: "An unforgettable journey into the heart of the Moroccan Sahara with camel treks and luxury desert camps",
      travelStyle: "Adventure & Nature",
      isActive: true,
      isFeatured: true,
      image: "/circuit-sahara.jpg",
      region: "Southern Morocco & Sahara",
    },
    {
      slugEn: "marrakech-atlas-mountains",
      slugFr: "marrakech-atlas-montagnes",
      titleEn: "Marrakech & Atlas Mountains",
      titleFr: "Marrakech & Montagnes de l'Atlas",
      subtitleEn: "The perfect blend of imperial city charm and mountain adventure in the High Atlas",
      duration: "4 to 5 days",
      cities: "Marrakech, Ourika Valley, Imlil, Agafay Desert",
      descriptionEn: "The perfect blend of imperial city charm and mountain adventure in the High Atlas",
      travelStyle: "City & Nature",
      isActive: true,
      isFeatured: true,
      image: "/circuit-marrakech.jpg",
      region: "Marrakech & Atlas",
    },
  ];

  for (const c of sampleCircuits) {
    const existing = await db.select().from(schema.circuits).where(eq(schema.circuits.slugEn, c.slugEn)).limit(1);
    if (existing.length === 0) {
      await db.insert(schema.circuits).values(c as any);
      console.log(`[Seed] Circuit created: ${c.titleEn}`);
    } else {
      console.log(`[Seed] Circuit exists: ${c.titleEn}`);
    }
  }

  // ─── Sample Destinations ───
  const sampleDestinations = [
    { slugEn: "marrakech", nameEn: "Marrakech", nameFr: "Marrakech", image: "/dest-marrakech.jpg", isActive: true, bestPeriod: "Year-round" },
    { slugEn: "fes", nameEn: "Fes", nameFr: "Fes", image: "/dest-fes.jpg", isActive: true, bestPeriod: "Year-round" },
    { slugEn: "chefchaouen", nameEn: "Chefchaouen", nameFr: "Chefchaouen", image: "/dest-chefchaouen.jpg", isActive: true, bestPeriod: "Year-round" },
    { slugEn: "sahara-merzouga", nameEn: "Sahara Desert - Merzouga", nameFr: "Desert du Sahara - Merzouga", image: "/dest-merzouga.jpg", isActive: true, bestPeriod: "Year-round" },
    { slugEn: "casablanca", nameEn: "Casablanca", nameFr: "Casablanca", image: "/dest-casablanca.jpg", isActive: true, bestPeriod: "Year-round" },
    { slugEn: "agadir", nameEn: "Agadir", nameFr: "Agadir", image: "/dest-agadir.jpg", isActive: true, bestPeriod: "Year-round" },
  ];

  for (const d of sampleDestinations) {
    const existing = await db.select().from(schema.destinations).where(eq(schema.destinations.slugEn, d.slugEn)).limit(1);
    if (existing.length === 0) {
      await db.insert(schema.destinations).values(d as any);
      console.log(`[Seed] Destination created: ${d.nameEn}`);
    } else {
      console.log(`[Seed] Destination exists: ${d.nameEn}`);
    }
  }

  // ─── Sample Excursions ───
  const sampleExcursions = [
    { slugEn: "marrakech-city-tour", titleEn: "Marrakech City Tour", titleFr: "Visite de Marrakech", duration: "1 day", city: "Marrakech", isActive: true, isFeatured: true, image: "/dest-marrakech.jpg" },
    { slugEn: "atlas-mountains-day-trip", titleEn: "Atlas Mountains Day Trip", titleFr: "Excursion Montagnes de l'Atlas", duration: "1 day", city: "Marrakech", isActive: true, isFeatured: true, image: "/circuit-sahara.jpg" },
  ];

  for (const e of sampleExcursions) {
    const existing = await db.select().from(schema.excursions).where(eq(schema.excursions.slugEn, e.slugEn)).limit(1);
    if (existing.length === 0) {
      await db.insert(schema.excursions).values(e as any);
      console.log(`[Seed] Excursion created: ${e.titleEn}`);
    } else {
      console.log(`[Seed] Excursion exists: ${e.titleEn}`);
    }
  }

  // ─── Sample SEO Pages ───
  const seoPages = [
    { pageRoute: "/", pageName: "Homepage", schemaType: "TravelAgency", seoTitle: "DMC Morocco | Suenos Travel - Incoming Morocco Travel Agency", metaDescription: "Suenos Travel is a licensed DMC in Morocco. Tailor-made tours, circuits, excursions, MICE events, and B2B ground services for travel agencies.", keywords: "DMC Morocco, Morocco DMC, Incoming Morocco, Morocco travel agency, Morocco tours, Morocco circuits, Morocco excursions, Morocco MICE, B2B Morocco", inSitemap: true },
    { pageRoute: "/circuits", pageName: "Circuits", schemaType: "TouristTrip", seoTitle: "Morocco Circuits & Tours | 25+ Programs for Travel Agencies | DMC Morocco", metaDescription: "Discover 25+ curated Morocco circuits for travel agencies. From imperial cities to Sahara desert, tailor-made DMC Morocco programs.", keywords: "Morocco circuits, Morocco tours for agencies, DMC Morocco, tailor-made Morocco tours, group travel Morocco, Sahara desert Morocco, imperial cities Morocco", inSitemap: true },
    { pageRoute: "/destinations", pageName: "Destinations", schemaType: "TouristDestination", seoTitle: "Top Destinations in Morocco | Marrakech, Fes, Sahara | DMC Morocco", metaDescription: "Explore Morocco's top destinations with Suenos Travel DMC. Marrakech, Fes, Sahara, Agadir, Casablanca, Chefchaouen and more.", keywords: "Morocco destinations, Marrakech tours, Fes travel, Sahara desert Morocco, Agadir excursions, Chefchaouen blue city", inSitemap: true },
    { pageRoute: "/mice", pageName: "MICE", schemaType: "Service", seoTitle: "MICE Morocco | Corporate Events & Incentive Travel | DMC Morocco", metaDescription: "Professional MICE services in Morocco. Meetings, incentives, conferences, and corporate events in Marrakech, Casablanca, Agadir.", keywords: "MICE Morocco, corporate travel Morocco, incentive travel Morocco, events Morocco, conferences Marrakech", inSitemap: true },
    { pageRoute: "/b2b", pageName: "B2B Partners", schemaType: "Organization", seoTitle: "B2B Morocco Travel | Partner with a Local DMC | Suenos Travel", metaDescription: "B2B travel partnerships with Suenos Travel DMC Morocco. Net rates, fast quotations, tailor-made programs for travel agencies.", keywords: "B2B Morocco travel, DMC partner Morocco, travel agency partnership Morocco, net rates Morocco, ground services Morocco", inSitemap: true },
    { pageRoute: "/contact", pageName: "Contact", schemaType: "TravelAgency", seoTitle: "Contact Suenos Travel | DMC Morocco | Incoming Morocco Agency", metaDescription: "Contact Suenos Travel DMC Morocco. Request a quote, partnership inquiry, or get in touch with our team in Agadir & Casablanca.", keywords: "contact DMC Morocco, Morocco travel agency contact, Suenos Travel contact, request quote Morocco", inSitemap: true },
    { pageRoute: "/quote", pageName: "Request Quote", schemaType: "Service", seoTitle: "Request a Quote | Morocco Travel Program | DMC Morocco", metaDescription: "Request a tailor-made travel quote for Morocco. Circuits, excursions, MICE events, and B2B programs for travel agencies.", keywords: "Morocco travel quote, request quote Morocco, tailor-made Morocco tour, Morocco group travel quote", inSitemap: true },
  ];

  for (const s of seoPages) {
    const existing = await db.select().from(schema.seoPages).where(eq(schema.seoPages.pageRoute, s.pageRoute)).limit(1);
    if (existing.length === 0) {
      await db.insert(schema.seoPages).values(s as any);
      console.log(`[Seed] SEO page created: ${s.pageName}`);
    } else {
      console.log(`[Seed] SEO page exists: ${s.pageName}`);
    }
  }

  console.log("\n[Seed] Railway production seed complete!");
  console.log(`[Seed] Admin login: ${adminEmail} / ${adminPassword}`);
  process.exit(0);
}

seed().catch((e) => {
  console.error("[Seed] Error:", e);
  process.exit(1);
});
