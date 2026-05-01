import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  boolean,
} from "drizzle-orm/mysql-core";

// ─── OAuth Users ───
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── Admin Users (local auth) ───
export const adminUsers = mysqlTable("admin_users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }),
  role: mysqlEnum("role", ["super_admin", "content_manager", "seo_manager", "leads_manager"]).default("content_manager").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export type AdminUser = typeof adminUsers.$inferSelect;

// ─── Circuits ───
export const circuits = mysqlTable("circuits", {
  id: serial("id").primaryKey(),
  slugEn: varchar("slug_en", { length: 255 }).notNull(),
  slugFr: varchar("slug_fr", { length: 255 }),
  titleEn: varchar("title_en", { length: 255 }).notNull(),
  titleFr: varchar("title_fr", { length: 255 }),
  subtitleEn: varchar("subtitle_en", { length: 255 }),
  subtitleFr: varchar("subtitle_fr", { length: 255 }),
  duration: varchar("duration", { length: 100 }),
  cities: text("cities"),
  descriptionEn: text("description_en"),
  descriptionFr: text("description_fr"),
  highlights: text("highlights"),
  image: varchar("image", { length: 500 }),
  gallery: text("gallery"),
  bestFor: text("best_for"),
  category: varchar("category", { length: 100 }),
  style: varchar("style", { length: 100 }),
  priceFrom: varchar("price_from", { length: 50 }),
  itineraryEn: text("itinerary_en"),
  itineraryFr: text("itinerary_fr"),
  included: text("included"),
  excluded: text("excluded"),
  hotelCategory: varchar("hotel_category", { length: 50 }),
  transportType: varchar("transport_type", { length: 50 }),
  travelStyle: varchar("travel_style", { length: 100 }),
  region: varchar("region", { length: 100 }),
  guideLanguage: varchar("guide_language", { length: 100 }),
  optionalUpgrades: text("optional_upgrades"),
  seoTitleEn: varchar("seo_title_en", { length: 255 }),
  seoTitleFr: varchar("seo_title_fr", { length: 255 }),
  seoDescEn: text("seo_desc_en"),
  seoDescFr: text("seo_desc_fr"),
  keywords: text("keywords"),
  isActive: boolean("is_active").default(true).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  order: int("order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export type Circuit = typeof circuits.$inferSelect;

// ─── Destinations ───
export const destinations = mysqlTable("destinations", {
  id: serial("id").primaryKey(),
  slugEn: varchar("slug_en", { length: 255 }).notNull(),
  slugFr: varchar("slug_fr", { length: 255 }),
  nameEn: varchar("name_en", { length: 255 }).notNull(),
  nameFr: varchar("name_fr", { length: 255 }),
  descriptionEn: text("description_en"),
  descriptionFr: text("description_fr"),
  whyVisitEn: text("why_visit_en"),
  whyVisitFr: text("why_visit_fr"),
  bestExperiences: text("best_experiences"),
  suggestedCircuits: text("suggested_circuits"),
  topAttractions: text("top_attractions"),
  bestPeriod: varchar("best_period", { length: 100 }),
  image: varchar("image", { length: 500 }),
  gallery: text("gallery"),
  seoTitleEn: varchar("seo_title_en", { length: 255 }),
  seoTitleFr: varchar("seo_title_fr", { length: 255 }),
  seoDescEn: text("seo_desc_en"),
  seoDescFr: text("seo_desc_fr"),
  keywords: text("keywords"),
  isActive: boolean("is_active").default(true).notNull(),
  order: int("order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export type Destination = typeof destinations.$inferSelect;

// ─── Excursions ───
export const excursions = mysqlTable("excursions", {
  id: serial("id").primaryKey(),
  slugEn: varchar("slug_en", { length: 255 }).notNull(),
  titleEn: varchar("title_en", { length: 255 }).notNull(),
  titleFr: varchar("title_fr", { length: 255 }),
  city: varchar("city", { length: 100 }),
  duration: varchar("duration", { length: 100 }),
  priceFrom: varchar("price_from", { length: 50 }),
  shortDescriptionEn: text("short_description_en"),
  shortDescriptionFr: text("short_description_fr"),
  longDescriptionEn: text("long_description_en"),
  longDescriptionFr: text("long_description_fr"),
  highlights: text("highlights"),
  included: text("included"),
  excluded: text("excluded"),
  meetingPoint: varchar("meeting_point", { length: 255 }),
  languages: varchar("languages", { length: 255 }),
  availability: varchar("availability", { length: 100 }),
  image: varchar("image", { length: 500 }),
  gallery: text("gallery"),
  seoTitleEn: varchar("seo_title_en", { length: 255 }),
  seoDescEn: text("seo_desc_en"),
  keywords: text("keywords"),
  isActive: boolean("is_active").default(true).notNull(),
  order: int("order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export type Excursion = typeof excursions.$inferSelect;

// ─── Blog Posts ───
export const blogPosts = mysqlTable("blog_posts", {
  id: serial("id").primaryKey(),
  slugEn: varchar("slug_en", { length: 255 }).notNull(),
  slugFr: varchar("slug_fr", { length: 255 }),
  titleEn: varchar("title_en", { length: 255 }).notNull(),
  titleFr: varchar("title_fr", { length: 255 }),
  excerptEn: text("excerpt_en"),
  excerptFr: text("excerpt_fr"),
  contentEn: text("content_en"),
  contentFr: text("content_fr"),
  toc: text("toc"),
  faq: text("faq"),
  author: varchar("author", { length: 255 }),
  category: varchar("category", { length: 100 }),
  tags: text("tags"),
  image: varchar("image", { length: 500 }),
  imageAlt: varchar("image_alt", { length: 255 }),
  internalLinks: text("internal_links"),
  seoTitleEn: varchar("seo_title_en", { length: 255 }),
  seoTitleFr: varchar("seo_title_fr", { length: 255 }),
  seoDescEn: text("seo_desc_en"),
  seoDescFr: text("seo_desc_fr"),
  keywords: text("keywords"),
  isPublished: boolean("is_published").default(false).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export type BlogPost = typeof blogPosts.$inferSelect;

// ─── Media Files ───
export const mediaFiles = mysqlTable("media_files", {
  id: serial("id").primaryKey(),
  filename: varchar("filename", { length: 255 }).notNull(),
  originalName: varchar("original_name", { length: 255 }).notNull(),
  mimeType: varchar("mime_type", { length: 100 }),
  size: int("size"),
  path: varchar("path", { length: 500 }).notNull(),
  altText: varchar("alt_text", { length: 255 }),
  folder: varchar("folder", { length: 50 }).default("general"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export type MediaFile = typeof mediaFiles.$inferSelect;

// ─── FAQs ───
export const faqs = mysqlTable("faqs", {
  id: serial("id").primaryKey(),
  pageType: varchar("page_type", { length: 50 }).notNull(),
  pageId: int("page_id"),
  questionEn: text("question_en").notNull(),
  questionFr: text("question_fr"),
  answerEn: text("answer_en").notNull(),
  answerFr: text("answer_fr"),
  order: int("order").default(0),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export type FAQ = typeof faqs.$inferSelect;

// ─── Website Content ───
export const websiteContent = mysqlTable("website_content", {
  id: serial("id").primaryKey(),
  section: varchar("section", { length: 100 }).notNull(),
  key: varchar("key", { length: 100 }).notNull(),
  valueEn: text("value_en"),
  valueFr: text("value_fr"),
  valueAr: text("value_ar"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Forms / Leads ───
export const quoteRequests = mysqlTable("quote_requests", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  contactPerson: varchar("contact_person", { length: 255 }),
  email: varchar("email", { length: 320 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 50 }),
  country: varchar("country", { length: 100 }),
  travelType: varchar("travel_type", { length: 50 }),
  travelDates: varchar("travel_dates", { length: 100 }),
  adults: int("adults"),
  children: int("children"),
  destinations: text("destinations"),
  circuit: varchar("circuit", { length: 100 }),
  excursion: varchar("excursion", { length: 100 }),
  sourcePage: varchar("source_page", { length: 200 }),
  duration: varchar("duration", { length: 50 }),
  hotelCategory: varchar("hotel_category", { length: 50 }),
  transportType: varchar("transport_type", { length: 50 }),
  guideLanguage: varchar("guide_language", { length: 50 }),
  budget: varchar("budget", { length: 100 }),
  specialRequests: text("special_requests"),
  notes: text("notes"),
  assignedTo: varchar("assigned_to", { length: 255 }),
  status: mysqlEnum("status", ["new", "contacted", "quoted", "confirmed", "lost"]).default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const b2bPartners = mysqlTable("b2b_partners", {
  id: serial("id").primaryKey(),
  agencyName: varchar("agency_name", { length: 255 }).notNull(),
  country: varchar("country", { length: 100 }),
  website: varchar("website", { length: 255 }),
  contactPerson: varchar("contact_person", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 50 }),
  businessType: varchar("business_type", { length: 100 }),
  mainMarkets: text("main_markets"),
  expectedVolume: varchar("expected_volume", { length: 100 }),
  message: text("message"),
  notes: text("notes"),
  status: mysqlEnum("status", ["new", "contacted", "in_progress", "approved", "rejected", "closed"]).default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const miceRequests = mysqlTable("mice_requests", {
  id: serial("id").primaryKey(),
  companyName: varchar("company_name", { length: 255 }).notNull(),
  contactPerson: varchar("contact_person", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 50 }),
  eventType: varchar("event_type", { length: 100 }),
  city: varchar("city", { length: 100 }),
  participants: int("participants"),
  dates: varchar("dates", { length: 100 }),
  hotelCategory: varchar("hotel_category", { length: 50 }),
  meetingRoom: boolean("meeting_room"),
  activities: text("activities"),
  budget: varchar("budget", { length: 100 }),
  notes: text("notes"),
  status: mysqlEnum("status", ["new", "contacted", "in_progress", "quoted", "confirmed", "closed"]).default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const contactMessages = mysqlTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 50 }),
  subject: varchar("subject", { length: 200 }),
  message: text("message").notNull(),
  notes: text("notes"),
  status: mysqlEnum("status", ["new", "read", "replied", "archived"]).default("new").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Testimonials ───
export const testimonials = mysqlTable("testimonials", {
  id: serial("id").primaryKey(),
  quote: text("quote").notNull(),
  author: varchar("author", { length: 255 }).notNull(),
  role: varchar("role", { length: 255 }),
  company: varchar("company", { length: 255 }),
  isActive: boolean("is_active").default(true).notNull(),
  order: int("order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Site Settings ───
export const siteSettings = mysqlTable("site_settings", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 255 }).notNull().unique(),
  value: text("value"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── SEO Pages ───
export const seoPages = mysqlTable("seo_pages", {
  id: serial("id").primaryKey(),
  pageRoute: varchar("page_route", { length: 255 }).notNull().unique(),
  pageName: varchar("page_name", { length: 255 }).notNull(),
  seoTitle: varchar("seo_title", { length: 255 }),
  seoTitleFr: varchar("seo_title_fr", { length: 255 }),
  metaDescription: text("meta_description"),
  metaDescriptionFr: text("meta_description_fr"),
  keywords: text("keywords"),
  keywordsFr: text("keywords_fr"),
  canonicalUrl: varchar("canonical_url", { length: 500 }),
  ogTitle: varchar("og_title", { length: 255 }),
  ogDescription: text("og_description"),
  ogImage: varchar("og_image", { length: 500 }),
  twitterTitle: varchar("twitter_title", { length: 255 }),
  twitterDescription: text("twitter_description"),
  twitterImage: varchar("twitter_image", { length: 500 }),
  schemaType: varchar("schema_type", { length: 100 }).default("WebPage"),
  h1: varchar("h1", { length: 255 }),
  h1Fr: varchar("h1_fr", { length: 255 }),
  introText: text("intro_text"),
  introTextFr: text("intro_text_fr"),
  isActive: boolean("is_active").default(true).notNull(),
  inSitemap: boolean("in_sitemap").default(true).notNull(),
  hasFaq: boolean("has_faq").default(false).notNull(),
  hasInternalLinks: boolean("has_internal_links").default(false).notNull(),
  seoScore: int("seo_score").default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export type SEOPage = typeof seoPages.$inferSelect;

// ─── Tracking / Pixels ───
export const trackingSettings = mysqlTable("tracking_settings", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  value: text("value"),
  isActive: boolean("is_active").default(false).notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
