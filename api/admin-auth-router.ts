import { z } from "zod";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { createRouter, publicMutation } from "./middleware";
import { getDb } from "./queries/connection";
import { adminUsers } from "@db/schema";
import { eq } from "drizzle-orm";

const JWT_SECRET = new TextEncoder().encode(process.env.APP_SECRET || "suenos-travel-secret-key-2024");

async function createToken(userId: number, email: string, role: string) {
  return new SignJWT({ userId, email, role })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(JWT_SECRET);
}

export async function verifyAdminToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET, { clockTolerance: 60 });
    return payload as { userId: number; email: string; role: string };
  } catch {
    return null;
  }
}

export const adminAuthRouter = createRouter({
  login: publicMutation
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(1),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const users = await db.select().from(adminUsers)
        .where(eq(adminUsers.email, input.email))
        .limit(1);
      
      if (users.length === 0) {
        return { success: false, error: "Invalid credentials" };
      }
      
      const user = users[0];
      if (!user.isActive) {
        return { success: false, error: "Account disabled" };
      }
      
      const valid = await bcrypt.compare(input.password, user.passwordHash);
      if (!valid) {
        return { success: false, error: "Invalid credentials" };
      }
      
      const token = await createToken(user.id, user.email, user.role);
      return {
        success: true,
        token,
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
      };
    }),

  me: publicMutation
    .input(z.object({ token: z.string() }))
    .query(async ({ input }) => {
      const payload = await verifyAdminToken(input.token);
      if (!payload) return null;
      
      const db = getDb();
      const users = await db.select().from(adminUsers)
        .where(eq(adminUsers.id, payload.userId))
        .limit(1);
      
      if (users.length === 0 || !users[0].isActive) return null;
      
      const user = users[0];
      return { id: user.id, email: user.email, name: user.name, role: user.role };
    }),

  createUser: publicMutation
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(6),
      name: z.string().optional(),
      role: z.enum(["super_admin", "content_manager", "seo_manager", "leads_manager"]).default("content_manager"),
    }))
    .mutation(async ({ input }) => {
      const db = getDb();
      const existing = await db.select().from(adminUsers)
        .where(eq(adminUsers.email, input.email))
        .limit(1);
      
      if (existing.length > 0) {
        return { success: false, error: "Email already exists" };
      }
      
      const passwordHash = await bcrypt.hash(input.password, 10);
      await db.insert(adminUsers).values({
        email: input.email,
        passwordHash,
        name: input.name,
        role: input.role,
        isActive: true,
      });
      
      return { success: true };
    }),

  listUsers: publicMutation
    .input(z.object({ token: z.string() }))
    .query(async ({ input }) => {
      const payload = await verifyAdminToken(input.token);
      if (!payload || payload.role !== "super_admin") return [];
      
      const db = getDb();
      return db.select({
        id: adminUsers.id,
        email: adminUsers.email,
        name: adminUsers.name,
        role: adminUsers.role,
        isActive: adminUsers.isActive,
        createdAt: adminUsers.createdAt,
      }).from(adminUsers);
    }),
});
