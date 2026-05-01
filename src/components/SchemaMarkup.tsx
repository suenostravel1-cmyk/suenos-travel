import { useWebsiteContent } from "@/hooks/useWebsiteContent";

type SchemaType = "TravelAgency" | "LocalBusiness" | "Organization" | "TouristTrip" | "TouristDestination" | "FAQPage" | "BlogPosting" | "BreadcrumbList" | "Service" | "WebPage";

interface SchemaMarkupProps {
  type?: SchemaType;
  title?: string;
  description?: string;
  image?: string;
  datePublished?: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
  faqItems?: Array<{ question: string; answer: string }>;
  circuitData?: {
    duration?: string;
    cities?: string;
    itinerary?: string[];
  };
}

export default function SchemaMarkup({
  type = "WebPage",
  title,
  description,
  image,
  datePublished,
  breadcrumbs,
  faqItems,
  circuitData,
}: SchemaMarkupProps) {
  const { get } = useWebsiteContent();
  const companyName = get("company", "name") || "Suenos Travel";
  const address = get("contact", "address") || "Agadir & Casablanca, Morocco";
  const phone = get("contact", "phone") || "+212 661 925 611";
  const email = get("contact", "email") || "contact@suenos-travel.com";
  const odv = get("legal", "odv_license") || "ODV-0564";
  const iata = get("legal", "iata_code") || "54273844";
  const siteUrl = typeof window !== "undefined" ? window.location.origin : "https://suenos-travel.com";
  const currentUrl = typeof window !== "undefined" ? window.location.href : siteUrl;

  const schemas: Record<string, any> = {
    Organization: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: companyName,
      description: description || get("company", "short_description"),
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      telephone: phone,
      email,
      address: {
        "@type": "PostalAddress",
        addressLocality: get("contact", "city") || "Agadir",
        addressCountry: "MA",
      },
      sameAs: [
        get("social", "facebook"),
        get("social", "instagram"),
        get("social", "linkedin"),
        get("social", "youtube"),
        get("social", "tiktok"),
      ].filter(Boolean),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Morocco Travel Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tailor-made Morocco Tours" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "MICE Events Morocco" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "B2B Ground Services Morocco" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Morocco Excursions" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Airport Transfers Morocco" } },
        ],
      },
    },
    TravelAgency: {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: companyName,
      description: description || get("company", "short_description"),
      url: siteUrl,
      telephone: phone,
      email,
      address: {
        "@type": "PostalAddress",
        streetAddress: get("contact", "full_address") || address,
        addressLocality: get("contact", "city") || "Agadir",
        addressCountry: "MA",
      },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
      ],
      priceRange: "$$$",
      areaServed: { "@type": "Country", name: "Morocco" },
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", credentialCategory: "license", name: `ODV License ${odv}` },
        { "@type": "EducationalOccupationalCredential", credentialCategory: "certification", name: `IATA ${iata}` },
      ],
    },
    LocalBusiness: {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: companyName,
      description: description || get("company", "short_description"),
      url: siteUrl,
      telephone: phone,
      email,
      address: {
        "@type": "PostalAddress",
        streetAddress: get("contact", "full_address") || address,
        addressLocality: get("contact", "city") || "Agadir",
        addressCountry: "MA",
      },
      geo: { "@type": "GeoCoordinates", latitude: "30.4278", longitude: "-9.5981" },
      openingHours: ["Mo-Fr 09:00-18:00", "Sa 09:00-13:00"],
      priceRange: "$$$",
      paymentAccepted: "Cash, Credit Card, Bank Transfer",
      currenciesAccepted: "EUR, USD, MAD",
    },
    TouristDestination: {
      "@context": "https://schema.org",
      "@type": "TouristDestination",
      name: title || companyName,
      description: description || "",
      url: currentUrl,
      image: image ? `${siteUrl}${image}` : `${siteUrl}/og-default.jpg`,
      geo: { "@type": "GeoCoordinates", latitude: "31.7917", longitude: "-7.0926" },
    },
    TouristTrip: {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: title || "",
      description: description || "",
      url: currentUrl,
      image: image ? `${siteUrl}${image}` : `${siteUrl}/og-default.jpg`,
      ...(circuitData?.duration && { duration: `P${parseInt(circuitData.duration)}D` }),
      touristType: { "@type": "Audience", audienceType: "Travel Agencies, Tour Operators, Private Travelers" },
      itinerary: circuitData?.itinerary ? {
        "@type": "ItemList",
        itemListElement: circuitData.itinerary.map((day, i) => ({
          "@type": "ListItem", position: i + 1,
          item: { "@type": "Place", name: day.replace(/^Day \d+:?\s*/, "") },
        })),
      } : undefined,
      areaServed: circuitData?.cities ? {
        "@type": "Place",
        name: circuitData.cities,
        address: { "@type": "PostalAddress", addressCountry: "MA" },
      } : undefined,
    },
    FAQPage: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (faqItems || []).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    BlogPosting: {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title || "",
      description: description || "",
      image: image ? `${siteUrl}${image}` : `${siteUrl}/og-default.jpg`,
      url: currentUrl,
      datePublished: datePublished || new Date().toISOString(),
      author: { "@type": "Organization", name: companyName },
      publisher: { "@type": "Organization", name: companyName, logo: { "@type": "ImageObject", url: `${siteUrl}/logo.png` } },
    },
    BreadcrumbList: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: (breadcrumbs || []).map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },
    Service: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: title || "",
      description: description || "",
      provider: { "@type": "TravelAgency", name: companyName, url: siteUrl },
      areaServed: { "@type": "Country", name: "Morocco" },
    },
    WebPage: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title || "",
      description: description || "",
      url: currentUrl,
    },
  };

  const schema = schemas[type] || schemas.WebPage;

  // Always include Organization + BreadcrumbList alongside the main schema
  const allSchemas: any[] = [schema];
  allSchemas.push(schemas.Organization);
  if (breadcrumbs && breadcrumbs.length > 0) {
    allSchemas.push(schemas.BreadcrumbList);
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(allSchemas.length === 1 ? allSchemas[0] : allSchemas) }}
    />
  );
}
