import { getDb } from "../api/queries/connection";
import { sql } from "drizzle-orm";

async function dropTables() {
  const db = getDb();
  const tables = [
    "page_content",
    "site_settings",
    "quote_requests",
    "b2b_partners",
    "mice_requests",
    "contact_messages",
    "testimonials",
    "blog_posts",
    "circuits",
    "destinations",
    "users",
  ];
  for (const table of tables) {
    try {
      await db.execute(sql.raw(`DROP TABLE IF EXISTS \`${table}\``));
      console.log(`Dropped ${table}`);
    } catch (e) {
      console.log(`Error dropping ${table}:`, e);
    }
  }
  console.log("All tables dropped");
  process.exit(0);
}

dropTables();
