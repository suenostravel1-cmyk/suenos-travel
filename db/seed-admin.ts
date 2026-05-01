import { getDb } from "../api/queries/connection";
import { adminUsers } from "./schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

async function seedAdmin() {
  const db = getDb();
  const existing = await db.select().from(adminUsers).where(eq(adminUsers.email, "admin@suenos-travel.ma")).limit(1);
  
  if (existing.length === 0) {
    const passwordHash = await bcrypt.hash("Admin@2024!", 10);
    await db.insert(adminUsers).values({
      email: "admin@suenos-travel.ma",
      passwordHash,
      name: "Super Admin",
      role: "super_admin",
      isActive: true,
    });
    console.log("Default admin user created:");
    console.log("  Email: admin@suenos-travel.ma");
    console.log("  Password: Admin@2024!");
  } else {
    console.log("Admin user already exists");
  }
  process.exit(0);
}

seedAdmin().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
