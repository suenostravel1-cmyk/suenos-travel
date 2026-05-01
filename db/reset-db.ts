import { getDb } from "../api/queries/connection";
import { sql } from "drizzle-orm";

async function resetDb() {
  const db = getDb();
  await db.execute(sql`DROP TABLE IF EXISTS tracking_settings, site_settings, testimonials, contact_messages, mice_requests, b2b_partners, quote_requests, faqs, media_files, blog_posts, destinations, circuits, admin_users, users`);
  console.log("All tables dropped");
}

resetDb().catch(console.error);
