import { authRouter } from "./auth-router";
import { adminAuthRouter } from "./admin-auth-router";
import { uploadRouter } from "./upload-router";
import { createRouter, publicQuery } from "./middleware";
import {
  quoteRouter,
  b2bRouter,
  miceRouter,
  contactRouter,
  testimonialRouter,
  blogRouter,
  circuitRouter,
  destinationRouter,
  excursionRouter,
  dashboardRouter,
  settingsRouter,
  websiteContentRouter,
  faqRouter,
  trackingRouter,
  mediaRouter,
  seoRouter,
} from "./dmc-router";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  adminAuth: adminAuthRouter,
  upload: uploadRouter,
  quote: quoteRouter,
  b2b: b2bRouter,
  mice: miceRouter,
  contact: contactRouter,
  testimonial: testimonialRouter,
  blog: blogRouter,
  circuit: circuitRouter,
  destination: destinationRouter,
  excursion: excursionRouter,
  dashboard: dashboardRouter,
  settings: settingsRouter,
  websiteContent: websiteContentRouter,
  faq: faqRouter,
  tracking: trackingRouter,
  media: mediaRouter,
  seo: seoRouter,
});

export type AppRouter = typeof appRouter;
