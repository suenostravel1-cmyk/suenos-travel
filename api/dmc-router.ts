import { z } from "zod";
import { createRouter, publicQuery, publicMutation } from "./middleware";
import { getDb } from "./queries/connection";
import {
  quoteRequests, b2bPartners, miceRequests, contactMessages,
  testimonials, blogPosts, circuits, destinations, mediaFiles, faqs, trackingSettings,
  excursions, seoPages,
} from "@db/schema";
import { eq, desc, sql, and } from "drizzle-orm";

// ── Admin Middleware ──
// All admin endpoints verify the admin token from x-admin-token header
const adminVerify = async (ctx: any) => {
  const token = ctx.req?.headers?.get?.("x-admin-token");
  if (!token) throw new Error("Unauthorized");
  const { verifyAdminToken } = await import("./admin-auth-router");
  const payload = await verifyAdminToken(token);
  if (!payload) throw new Error("Invalid token");
  return payload;
};

// ── Circuits ──
export const circuitRouter = createRouter({
  list: publicQuery.query(async () => {
    return getDb().select().from(circuits).where(eq(circuits.isActive, true)).orderBy(circuits.order);
  }),
  listAdmin: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(circuits).orderBy(circuits.order);
  }),
  getBySlug: publicQuery.input(z.object({ slug: z.string() })).query(async ({ input }) => {
    const db = getDb();
    const results = await db.select().from(circuits)
      .where(and(eq(circuits.slugEn, input.slug), eq(circuits.isActive, true)))
      .limit(1);
    if (!results[0]) {
      const results2 = await db.select().from(circuits)
        .where(and(eq(circuits.slugFr, input.slug), eq(circuits.isActive, true)))
        .limit(1);
      return results2[0] || null;
    }
    return results[0];
  }),
  create: publicMutation.input(z.object({
    slugEn: z.string(), slugFr: z.string().optional(),
    titleEn: z.string(), titleFr: z.string().optional(),
    subtitleEn: z.string().optional(), subtitleFr: z.string().optional(),
    duration: z.string().optional(), cities: z.string().optional(),
    descriptionEn: z.string().optional(), descriptionFr: z.string().optional(),
    image: z.string().optional(), gallery: z.string().optional(),
    bestFor: z.string().optional(),
    itineraryEn: z.string().optional(), itineraryFr: z.string().optional(),
    included: z.string().optional(), excluded: z.string().optional(),
    hotelCategory: z.string().optional(), transportType: z.string().optional(),
    travelStyle: z.string().optional(), region: z.string().optional(),
    guideLanguage: z.string().optional(), optionalUpgrades: z.string().optional(),
    seoTitleEn: z.string().optional(), seoTitleFr: z.string().optional(),
    seoDescEn: z.string().optional(), seoDescFr: z.string().optional(),
    isFeatured: z.boolean().optional(), order: z.number().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { ...data } = input;
    const result = await getDb().insert(circuits).values({ ...data, isActive: true });
    return { success: true, id: Number(result[0].insertId) };
  }),
  update: publicMutation.input(z.object({
    id: z.number(),
    slugEn: z.string().optional(), slugFr: z.string().optional(),
    titleEn: z.string().optional(), titleFr: z.string().optional(),
    subtitleEn: z.string().optional(), subtitleFr: z.string().optional(),
    duration: z.string().optional(), cities: z.string().optional(),
    descriptionEn: z.string().optional(), descriptionFr: z.string().optional(),
    image: z.string().optional(), gallery: z.string().optional(),
    bestFor: z.string().optional(),
    itineraryEn: z.string().optional(), itineraryFr: z.string().optional(),
    included: z.string().optional(), excluded: z.string().optional(),
    hotelCategory: z.string().optional(), transportType: z.string().optional(),
    travelStyle: z.string().optional(), region: z.string().optional(),
    guideLanguage: z.string().optional(), optionalUpgrades: z.string().optional(),
    seoTitleEn: z.string().optional(), seoTitleFr: z.string().optional(),
    seoDescEn: z.string().optional(), seoDescFr: z.string().optional(),
    isActive: z.boolean().optional(), isFeatured: z.boolean().optional(),
    order: z.number().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { id, ...data } = input;
    await getDb().update(circuits).set({ ...data, updatedAt: new Date() }).where(eq(circuits.id, id));
    return { success: true };
  }),
  delete: publicMutation.input(z.object({ id: z.number() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().delete(circuits).where(eq(circuits.id, input.id));
    return { success: true };
  }),
});

// ── Destinations ──
export const destinationRouter = createRouter({
  list: publicQuery.query(async () => {
    return getDb().select().from(destinations).where(eq(destinations.isActive, true)).orderBy(destinations.order);
  }),
  listAdmin: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(destinations).orderBy(destinations.order);
  }),
  getBySlug: publicQuery.input(z.object({ slug: z.string() })).query(async ({ input }) => {
    const db = getDb();
    const r = await db.select().from(destinations).where(and(eq(destinations.slugEn, input.slug), eq(destinations.isActive, true))).limit(1);
    if (!r[0]) {
      const r2 = await db.select().from(destinations).where(and(eq(destinations.slugFr, input.slug), eq(destinations.isActive, true))).limit(1);
      return r2[0] || null;
    }
    return r[0];
  }),
  create: publicMutation.input(z.object({
    slugEn: z.string(), slugFr: z.string().optional(),
    nameEn: z.string(), nameFr: z.string().optional(),
    descriptionEn: z.string().optional(), descriptionFr: z.string().optional(),
    whyVisitEn: z.string().optional(), whyVisitFr: z.string().optional(),
    bestExperiences: z.string().optional(), suggestedCircuits: z.string().optional(),
    bestPeriod: z.string().optional(), image: z.string().optional(), gallery: z.string().optional(),
    seoTitleEn: z.string().optional(), seoTitleFr: z.string().optional(),
    seoDescEn: z.string().optional(), seoDescFr: z.string().optional(),
    order: z.number().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { ...data } = input;
    const result = await getDb().insert(destinations).values({ ...data, isActive: true });
    return { success: true, id: Number(result[0].insertId) };
  }),
  update: publicMutation.input(z.object({
    id: z.number(),
    slugEn: z.string().optional(), slugFr: z.string().optional(),
    nameEn: z.string().optional(), nameFr: z.string().optional(),
    descriptionEn: z.string().optional(), descriptionFr: z.string().optional(),
    whyVisitEn: z.string().optional(), whyVisitFr: z.string().optional(),
    bestExperiences: z.string().optional(), suggestedCircuits: z.string().optional(),
    bestPeriod: z.string().optional(), image: z.string().optional(), gallery: z.string().optional(),
    seoTitleEn: z.string().optional(), seoTitleFr: z.string().optional(),
    seoDescEn: z.string().optional(), seoDescFr: z.string().optional(),
    isActive: z.boolean().optional(), order: z.number().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { id, ...data } = input;
    await getDb().update(destinations).set({ ...data, updatedAt: new Date() }).where(eq(destinations.id, id));
    return { success: true };
  }),
  delete: publicMutation.input(z.object({ id: z.number() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().delete(destinations).where(eq(destinations.id, input.id));
    return { success: true };
  }),
});

// ── Blog ──
export const blogRouter = createRouter({
  list: publicQuery.query(async () => {
    return getDb().select().from(blogPosts).where(eq(blogPosts.isPublished, true)).orderBy(desc(blogPosts.publishedAt));
  }),
  listAdmin: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
  }),
  getBySlug: publicQuery.input(z.object({ slug: z.string() })).query(async ({ input }) => {
    const db = getDb();
    const r = await db.select().from(blogPosts).where(and(eq(blogPosts.slugEn, input.slug), eq(blogPosts.isPublished, true))).limit(1);
    if (!r[0]) {
      const r2 = await db.select().from(blogPosts).where(and(eq(blogPosts.slugFr, input.slug), eq(blogPosts.isPublished, true))).limit(1);
      return r2[0] || null;
    }
    return r[0];
  }),
  create: publicMutation.input(z.object({
    slugEn: z.string(), slugFr: z.string().optional(),
    titleEn: z.string(), titleFr: z.string().optional(),
    excerptEn: z.string().optional(), excerptFr: z.string().optional(),
    contentEn: z.string().optional(), contentFr: z.string().optional(),
    category: z.string().optional(), tags: z.string().optional(),
    image: z.string().optional(), imageAlt: z.string().optional(),
    seoTitleEn: z.string().optional(), seoTitleFr: z.string().optional(),
    seoDescEn: z.string().optional(), seoDescFr: z.string().optional(),
    isPublished: z.boolean().default(false), isFeatured: z.boolean().default(false),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { ...data } = input;
    const result = await getDb().insert(blogPosts).values({
      ...data, publishedAt: data.isPublished ? new Date() : null,
    });
    return { success: true, id: Number(result[0].insertId) };
  }),
  update: publicMutation.input(z.object({
    id: z.number(),
    slugEn: z.string().optional(), slugFr: z.string().optional(),
    titleEn: z.string().optional(), titleFr: z.string().optional(),
    excerptEn: z.string().optional(), excerptFr: z.string().optional(),
    contentEn: z.string().optional(), contentFr: z.string().optional(),
    category: z.string().optional(), tags: z.string().optional(),
    image: z.string().optional(), imageAlt: z.string().optional(),
    seoTitleEn: z.string().optional(), seoTitleFr: z.string().optional(),
    seoDescEn: z.string().optional(), seoDescFr: z.string().optional(),
    isPublished: z.boolean().optional(), isFeatured: z.boolean().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { id, ...data } = input;
    await getDb().update(blogPosts).set({
      ...data, publishedAt: data.isPublished ? new Date() : undefined, updatedAt: new Date(),
    }).where(eq(blogPosts.id, id));
    return { success: true };
  }),
  delete: publicMutation.input(z.object({ id: z.number() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().delete(blogPosts).where(eq(blogPosts.id, input.id));
    return { success: true };
  }),
});

// ── Media ──
export const mediaRouter = createRouter({
  list: publicQuery.query(async () => {
    return getDb().select().from(mediaFiles).orderBy(desc(mediaFiles.createdAt));
  }),
  delete: publicMutation.input(z.object({ id: z.number() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().delete(mediaFiles).where(eq(mediaFiles.id, input.id));
    return { success: true };
  }),
});

// ── FAQs ──
export const faqRouter = createRouter({
  list: publicQuery.input(z.object({ pageType: z.string(), pageId: z.number().optional() })).query(async ({ input }) => {
    const db = getDb();
    if (input.pageId) {
      return db.select().from(faqs).where(
        and(eq(faqs.pageType, input.pageType), eq(faqs.pageId, input.pageId), eq(faqs.isActive, true))
      ).orderBy(faqs.order);
    }
    return db.select().from(faqs).where(and(eq(faqs.pageType, input.pageType), eq(faqs.isActive, true))).orderBy(faqs.order);
  }),
  listAdmin: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(faqs).orderBy(faqs.order);
  }),
  create: publicMutation.input(z.object({
    pageType: z.string(), pageId: z.number().optional(),
    questionEn: z.string(), questionFr: z.string().optional(),
    answerEn: z.string(), answerFr: z.string().optional(),
    order: z.number().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { ...data } = input;
    const result = await getDb().insert(faqs).values({ ...data, isActive: true });
    return { success: true, id: Number(result[0].insertId) };
  }),
  update: publicMutation.input(z.object({
    id: z.number(),
    questionEn: z.string().optional(), questionFr: z.string().optional(),
    answerEn: z.string().optional(), answerFr: z.string().optional(),
    order: z.number().optional(), isActive: z.boolean().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { id, ...data } = input;
    await getDb().update(faqs).set(data).where(eq(faqs.id, id));
    return { success: true };
  }),
  delete: publicMutation.input(z.object({ id: z.number() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().delete(faqs).where(eq(faqs.id, input.id));
    return { success: true };
  }),
});

// ── Tracking ──
export const trackingRouter = createRouter({
  list: publicQuery.query(async () => {
    return getDb().select().from(trackingSettings);
  }),
  set: publicMutation.input(z.object({
    key: z.string(), value: z.string(), isActive: z.boolean().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { key, value, isActive } = input;
    const db = getDb();
    const existing = await db.select().from(trackingSettings).where(eq(trackingSettings.key, key)).limit(1);
    if (existing.length > 0) {
      await db.update(trackingSettings).set({ value, isActive: isActive ?? existing[0].isActive, updatedAt: new Date() }).where(eq(trackingSettings.key, key));
    } else {
      await db.insert(trackingSettings).values({ key, value, isActive: isActive ?? false });
    }
    return { success: true };
  }),
});

// ── Forms / Leads ──
export const quoteRouter = createRouter({
  create: publicMutation.input(z.object({
    fullName: z.string(), contactPerson: z.string().optional(), email: z.string().email(),
    whatsapp: z.string().optional(), country: z.string().optional(), travelType: z.string().optional(),
    travelDates: z.string().optional(), adults: z.number().optional(), children: z.number().optional(),
    destinations: z.string().optional(), circuit: z.string().optional(), duration: z.string().optional(),
    hotelCategory: z.string().optional(), transportType: z.string().optional(),
    guideLanguage: z.string().optional(), budget: z.string().optional(), specialRequests: z.string().optional(),
  })).mutation(async ({ input }) => {
    const result = await getDb().insert(quoteRequests).values({ ...input, status: "new" });
    return { success: true, id: Number(result[0].insertId) };
  }),
  list: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(quoteRequests).orderBy(desc(quoteRequests.createdAt));
  }),
  updateStatus: publicMutation.input(z.object({ id: z.number(), status: z.string() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().update(quoteRequests).set({ status: input.status as any, updatedAt: new Date() }).where(eq(quoteRequests.id, input.id));
    return { success: true };
  }),
  updateNotes: publicMutation.input(z.object({ id: z.number(), notes: z.string() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().update(quoteRequests).set({ notes: input.notes, updatedAt: new Date() }).where(eq(quoteRequests.id, input.id));
    return { success: true };
  }),
});

export const b2bRouter = createRouter({
  create: publicMutation.input(z.object({
    agencyName: z.string(), country: z.string().optional(), website: z.string().optional(),
    contactPerson: z.string(), email: z.string().email(), whatsapp: z.string().optional(),
    businessType: z.string().optional(), mainMarkets: z.string().optional(),
    expectedVolume: z.string().optional(), message: z.string().optional(),
  })).mutation(async ({ input }) => {
    const result = await getDb().insert(b2bPartners).values({ ...input, status: "new" });
    return { success: true, id: Number(result[0].insertId) };
  }),
  list: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(b2bPartners).orderBy(desc(b2bPartners.createdAt));
  }),
  updateStatus: publicMutation.input(z.object({ id: z.number(), status: z.string() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().update(b2bPartners).set({ status: input.status as any, updatedAt: new Date() }).where(eq(b2bPartners.id, input.id));
    return { success: true };
  }),
  updateNotes: publicMutation.input(z.object({ id: z.number(), notes: z.string() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().update(b2bPartners).set({ notes: input.notes, updatedAt: new Date() }).where(eq(b2bPartners.id, input.id));
    return { success: true };
  }),
});

export const miceRouter = createRouter({
  create: publicMutation.input(z.object({
    companyName: z.string(), contactPerson: z.string(), email: z.string().email(),
    whatsapp: z.string().optional(), eventType: z.string().optional(), city: z.string().optional(),
    participants: z.number().optional(), dates: z.string().optional(),
    hotelCategory: z.string().optional(), meetingRoom: z.boolean().optional(),
    activities: z.string().optional(), budget: z.string().optional(), notes: z.string().optional(),
  })).mutation(async ({ input }) => {
    const result = await getDb().insert(miceRequests).values({ ...input, status: "new" });
    return { success: true, id: Number(result[0].insertId) };
  }),
  list: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(miceRequests).orderBy(desc(miceRequests.createdAt));
  }),
  updateStatus: publicMutation.input(z.object({ id: z.number(), status: z.string() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().update(miceRequests).set({ status: input.status as any, updatedAt: new Date() }).where(eq(miceRequests.id, input.id));
    return { success: true };
  }),
  updateNotes: publicMutation.input(z.object({ id: z.number(), notes: z.string() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().update(miceRequests).set({ notes: input.notes, updatedAt: new Date() }).where(eq(miceRequests.id, input.id));
    return { success: true };
  }),
});

export const contactRouter = createRouter({
  create: publicMutation.input(z.object({
    name: z.string(), email: z.string().email(), phone: z.string().optional(),
    subject: z.string().optional(), message: z.string(),
  })).mutation(async ({ input }) => {
    const result = await getDb().insert(contactMessages).values({ ...input, status: "new" });
    return { success: true, id: Number(result[0].insertId) };
  }),
  list: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  }),
  updateStatus: publicMutation.input(z.object({ id: z.number(), status: z.string() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().update(contactMessages).set({ status: input.status as any }).where(eq(contactMessages.id, input.id));
    return { success: true };
  }),
  updateNotes: publicMutation.input(z.object({ id: z.number(), notes: z.string() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().update(contactMessages).set({ notes: input.notes }).where(eq(contactMessages.id, input.id));
    return { success: true };
  }),
});

// ── Testimonials ──
export const testimonialRouter = createRouter({
  list: publicQuery.query(async () => {
    return getDb().select().from(testimonials).where(eq(testimonials.isActive, true)).orderBy(testimonials.order);
  }),
});

// ── Settings ──
export const settingsRouter = createRouter({
  getAll: publicQuery.query(async () => {
    const { siteSettings } = await import("@db/schema");
    const results = await getDb().select().from(siteSettings);
    return Object.fromEntries(results.map((r: any) => [r.key, r.value]));
  }),
  set: publicMutation.input(z.object({
    key: z.string(), value: z.string(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { siteSettings } = await import("@db/schema");
    const db = getDb();
    const existing = await db.select().from(siteSettings).where(eq(siteSettings.key, input.key)).limit(1);
    if (existing.length > 0) {
      await db.update(siteSettings).set({ value: input.value, updatedAt: new Date() }).where(eq(siteSettings.key, input.key));
    } else {
      await db.insert(siteSettings).values({ key: input.key, value: input.value });
    }
    return { success: true };
  }),
  setBatch: publicMutation.input(z.array(z.object({
    key: z.string(), value: z.string(),
  }))).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { siteSettings } = await import("@db/schema");
    const db = getDb();
    for (const item of input) {
      const existing = await db.select().from(siteSettings).where(eq(siteSettings.key, item.key)).limit(1);
      if (existing.length > 0) {
        await db.update(siteSettings).set({ value: item.value, updatedAt: new Date() }).where(eq(siteSettings.key, item.key));
      } else {
        await db.insert(siteSettings).values({ key: item.key, value: item.value });
      }
    }
    return { success: true };
  }),
});

// ── SEO Pages ──
export const seoRouter = createRouter({
  list: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(seoPages).orderBy(seoPages.pageName);
  }),
  getByRoute: publicQuery.input(z.object({ route: z.string() })).query(async ({ input }) => {
    const results = await getDb().select().from(seoPages).where(eq(seoPages.pageRoute, input.route)).limit(1);
    return results[0] || null;
  }),
  create: publicMutation.input(z.object({
    pageRoute: z.string(), pageName: z.string(),
    seoTitle: z.string().optional(), seoTitleFr: z.string().optional(),
    metaDescription: z.string().optional(), metaDescriptionFr: z.string().optional(),
    keywords: z.string().optional(), keywordsFr: z.string().optional(),
    canonicalUrl: z.string().optional(),
    ogTitle: z.string().optional(), ogDescription: z.string().optional(), ogImage: z.string().optional(),
    twitterTitle: z.string().optional(), twitterDescription: z.string().optional(), twitterImage: z.string().optional(),
    schemaType: z.string().optional(), h1: z.string().optional(), h1Fr: z.string().optional(),
    introText: z.string().optional(), introTextFr: z.string().optional(),
    inSitemap: z.boolean().optional(), hasFaq: z.boolean().optional(), hasInternalLinks: z.boolean().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const result = await getDb().insert(seoPages).values({ ...input, isActive: true });
    return { success: true, id: Number(result[0].insertId) };
  }),
  update: publicMutation.input(z.object({
    id: z.number(), pageRoute: z.string().optional(), pageName: z.string().optional(),
    seoTitle: z.string().optional(), seoTitleFr: z.string().optional(),
    metaDescription: z.string().optional(), metaDescriptionFr: z.string().optional(),
    keywords: z.string().optional(), keywordsFr: z.string().optional(),
    canonicalUrl: z.string().optional(),
    ogTitle: z.string().optional(), ogDescription: z.string().optional(), ogImage: z.string().optional(),
    twitterTitle: z.string().optional(), twitterDescription: z.string().optional(), twitterImage: z.string().optional(),
    schemaType: z.string().optional(), h1: z.string().optional(), h1Fr: z.string().optional(),
    introText: z.string().optional(), introTextFr: z.string().optional(),
    isActive: z.boolean().optional(), inSitemap: z.boolean().optional(),
    hasFaq: z.boolean().optional(), hasInternalLinks: z.boolean().optional(),
    seoScore: z.number().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { id, ...data } = input;
    await getDb().update(seoPages).set({ ...data, updatedAt: new Date() }).where(eq(seoPages.id, id));
    return { success: true };
  }),
  delete: publicMutation.input(z.object({ id: z.number() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().delete(seoPages).where(eq(seoPages.id, input.id));
    return { success: true };
  }),
  // Public endpoint for sitemap
  listPublic: publicQuery.query(async () => {
    return getDb().select({
      pageRoute: seoPages.pageRoute,
      pageName: seoPages.pageName,
      updatedAt: seoPages.updatedAt,
      inSitemap: seoPages.inSitemap,
    }).from(seoPages).where(eq(seoPages.isActive, true)).orderBy(seoPages.pageName);
  }),
});

// ── Website Content ──
export const websiteContentRouter = createRouter({
  get: publicQuery.query(async () => {
    const { websiteContent } = await import("@db/schema");
    return getDb().select().from(websiteContent);
  }),
  getBySection: publicQuery.input(z.object({ section: z.string() })).query(async ({ input }) => {
    const { websiteContent } = await import("@db/schema");
    return getDb().select().from(websiteContent).where(eq(websiteContent.section, input.section));
  }),
  set: publicMutation.input(z.object({
    section: z.string(), key: z.string(), valueEn: z.string().optional(), valueFr: z.string().optional(), valueAr: z.string().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { websiteContent } = await import("@db/schema");
    const db = getDb();
    const existing = await db.select().from(websiteContent).where(
      and(eq(websiteContent.section, input.section), eq(websiteContent.key, input.key))
    ).limit(1);
    if (existing.length > 0) {
      await db.update(websiteContent).set({ valueEn: input.valueEn, valueFr: input.valueFr, valueAr: input.valueAr, updatedAt: new Date() }).where(
        and(eq(websiteContent.section, input.section), eq(websiteContent.key, input.key))
      );
    } else {
      await db.insert(websiteContent).values({ section: input.section, key: input.key, valueEn: input.valueEn, valueFr: input.valueFr, valueAr: input.valueAr });
    }
    return { success: true };
  }),
  setBatch: publicMutation.input(z.array(z.object({
    section: z.string(), key: z.string(), valueEn: z.string().optional(), valueFr: z.string().optional(), valueAr: z.string().optional(),
  }))).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { websiteContent } = await import("@db/schema");
    const db = getDb();
    for (const item of input) {
      const existing = await db.select().from(websiteContent).where(
        and(eq(websiteContent.section, item.section), eq(websiteContent.key, item.key))
      ).limit(1);
      if (existing.length > 0) {
        await db.update(websiteContent).set({ valueEn: item.valueEn, valueFr: item.valueFr, valueAr: item.valueAr, updatedAt: new Date() }).where(
          and(eq(websiteContent.section, item.section), eq(websiteContent.key, item.key))
        );
      } else {
        await db.insert(websiteContent).values(item);
      }
    }
    return { success: true };
  }),
  // Get single key value
  getByKey: publicQuery.input(z.object({ section: z.string(), key: z.string() })).query(async ({ input }) => {
    const { websiteContent } = await import("@db/schema");
    const results = await getDb().select().from(websiteContent).where(
      and(eq(websiteContent.section, input.section), eq(websiteContent.key, input.key))
    ).limit(1);
    return results[0] || null;
  }),
  // Get all as key-value map
  getMap: publicQuery.query(async () => {
    const { websiteContent } = await import("@db/schema");
    const results = await getDb().select().from(websiteContent);
    const map: Record<string, Record<string, { en?: string; fr?: string; ar?: string }>> = {};
    for (const r of results) {
      if (!map[r.section]) map[r.section] = {};
      map[r.section][r.key] = { en: r.valueEn || undefined, fr: r.valueFr || undefined, ar: r.valueAr || undefined };
    }
    return map;
  }),
});

// ── Excursions ──
export const excursionRouter = createRouter({
  list: publicQuery.query(async () => {
    return getDb().select().from(excursions).where(eq(excursions.isActive, true)).orderBy(excursions.order);
  }),
  getBySlug: publicQuery.input(z.object({ slug: z.string() })).query(async ({ input }) => {
    const [row] = await getDb().select().from(excursions).where(eq(excursions.slugEn, input.slug)).limit(1);
    return row ?? null;
  }),
  listAdmin: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    return getDb().select().from(excursions).orderBy(excursions.order);
  }),
  create: publicMutation.input(z.object({
    slugEn: z.string(), titleEn: z.string().min(1),
    titleFr: z.string().optional(), city: z.string().optional(), duration: z.string().optional(),
    priceFrom: z.string().optional(), shortDescriptionEn: z.string().optional(),
    shortDescriptionFr: z.string().optional(), longDescriptionEn: z.string().optional(),
    longDescriptionFr: z.string().optional(), highlights: z.string().optional(),
    included: z.string().optional(), excluded: z.string().optional(),
    meetingPoint: z.string().optional(), languages: z.string().optional(),
    availability: z.string().optional(), image: z.string().optional(),
    gallery: z.string().optional(), seoTitleEn: z.string().optional(),
    seoDescEn: z.string().optional(), keywords: z.string().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const result = await getDb().insert(excursions).values({ ...input, isActive: true });
    return { success: true, id: Number(result[0].insertId) };
  }),
  update: publicMutation.input(z.object({
    id: z.number(), slugEn: z.string().optional(), titleEn: z.string().optional(),
    titleFr: z.string().optional(), city: z.string().optional(), duration: z.string().optional(),
    priceFrom: z.string().optional(), shortDescriptionEn: z.string().optional(),
    shortDescriptionFr: z.string().optional(), longDescriptionEn: z.string().optional(),
    longDescriptionFr: z.string().optional(), highlights: z.string().optional(),
    included: z.string().optional(), excluded: z.string().optional(),
    meetingPoint: z.string().optional(), languages: z.string().optional(),
    availability: z.string().optional(), image: z.string().optional(),
    gallery: z.string().optional(), seoTitleEn: z.string().optional(),
    seoDescEn: z.string().optional(), keywords: z.string().optional(),
    isActive: z.boolean().optional(), order: z.number().optional(),
  })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    const { id, ...data } = input;
    await getDb().update(excursions).set({ ...data, updatedAt: new Date() }).where(eq(excursions.id, id));
    return { success: true };
  }),
  delete: publicMutation.input(z.object({ id: z.number() })).mutation(async ({ input, ctx }) => {
    await adminVerify(ctx);
    await getDb().delete(excursions).where(eq(excursions.id, input.id));
    return { success: true };
  }),
});

// ── Dashboard Stats ──
export const dashboardRouter = createRouter({
  stats: publicQuery.query(async ({ ctx }) => {
    await adminVerify(ctx);
    const db = getDb();
    const [q] = await db.select({ count: sql`count(*)` }).from(quoteRequests);
    const [b] = await db.select({ count: sql`count(*)` }).from(b2bPartners);
    const [m] = await db.select({ count: sql`count(*)` }).from(miceRequests);
    const [c] = await db.select({ count: sql`count(*)` }).from(contactMessages);
    const [circ] = await db.select({ count: sql`count(*)` }).from(circuits);
    const [dest] = await db.select({ count: sql`count(*)` }).from(destinations);
    const [blog] = await db.select({ count: sql`count(*)` }).from(blogPosts);
    const [exc] = await db.select({ count: sql`count(*)` }).from(excursions);
    const [qn] = await db.select({ count: sql`count(*)` }).from(quoteRequests).where(eq(quoteRequests.status, "new"));
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const [weeklyLeads] = await db.select({ count: sql`count(*)` }).from(quoteRequests).where(sql`${quoteRequests.createdAt} >= ${oneWeekAgo}`);
    return {
      quotes: Number(q.count), b2b: Number(b.count), mice: Number(m.count), contacts: Number(c.count),
      circuits: Number(circ.count), destinations: Number(dest.count), blogPosts: Number(blog.count),
      excursions: Number(exc.count), newQuotes: Number(qn.count), weeklyLeads: Number(weeklyLeads.count),
    };
  }),
});
