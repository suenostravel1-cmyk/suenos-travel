import { z } from "zod";
import { createRouter, publicMutation } from "./middleware";
import { getDb } from "./queries/connection";
import { mediaFiles } from "@db/schema";
import { desc, eq } from "drizzle-orm";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

const UPLOAD_DIR = join(process.cwd(), "public", "uploads");

async function ensureDir(dir: string) {
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
}

function sanitizeFilename(name: string) {
  return name.replace(/[^a-zA-Z0-9.-]/g, "_").toLowerCase();
}

export const uploadRouter = createRouter({
  upload: publicMutation
    .input(z.object({
      filename: z.string(),
      data: z.string(),
      mimeType: z.string(),
      folder: z.string().default("general"),
      altText: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const folderDir = join(UPLOAD_DIR, input.folder);
      await ensureDir(folderDir);
      
      const timestamp = Date.now();
      const sanitized = sanitizeFilename(input.filename);
      const filename = `${timestamp}_${sanitized}`;
      const filepath = join(folderDir, filename);
      
      const buffer = Buffer.from(input.data, "base64");
      await writeFile(filepath, buffer);
      
      const publicPath = `/uploads/${input.folder}/${filename}`;
      
      const db = getDb();
      const result = await db.insert(mediaFiles).values({
        filename,
        originalName: input.filename,
        mimeType: input.mimeType,
        size: buffer.length,
        path: publicPath,
        altText: input.altText || input.filename,
        folder: input.folder,
      });
      
      return { success: true, url: publicPath, id: Number(result[0].insertId) };
    }),

  list: publicMutation
    .input(z.object({ folder: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      if (input?.folder) {
        return db.select().from(mediaFiles)
          .where(eq(mediaFiles.folder, input.folder!))
          .orderBy(desc(mediaFiles.createdAt));
      }
      return db.select().from(mediaFiles).orderBy(desc(mediaFiles.createdAt));
    }),

  delete: publicMutation
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(mediaFiles).where(eq(mediaFiles.id, input.id));
      return { success: true };
    }),
});
