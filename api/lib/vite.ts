import type { Hono } from "hono";
import type { HttpBindings } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import fs from "fs";
import path from "path";

type App = Hono<{ Bindings: HttpBindings }>;

export function serveStaticFiles(app: App) {
  // Resolve dist path from the project root (where package.json is)
  const projectRoot = process.cwd();
  const distPath = path.resolve(projectRoot, "dist/public");
  const uploadsPath = path.resolve(projectRoot, "uploads");

  console.log(`[Static] Serving files from: ${distPath}`);
  console.log(`[Static] Uploads directory: ${uploadsPath}`);

  // Check if dist/public exists
  if (!fs.existsSync(distPath)) {
    console.error(`[Static] ERROR: ${distPath} does not exist!`);
    console.error(`[Static] Current working directory: ${projectRoot}`);
    // List what's in the current directory
    try {
      const files = fs.readdirSync(projectRoot);
      console.error(`[Static] Files in cwd: ${files.join(", ")}`);
      if (fs.existsSync(path.resolve(projectRoot, "dist"))) {
        const distFiles = fs.readdirSync(path.resolve(projectRoot, "dist"));
        console.error(`[Static] Files in dist/: ${distFiles.join(", ")}`);
      }
    } catch (e) {
      console.error(`[Static] Could not list directory: ${e}`);
    }
  } else {
    console.log(`[Static] dist/public exists with ${fs.readdirSync(distPath).length} items`);
  }

  // Serve uploaded files
  app.use("/uploads/*", serveStatic({ root: path.resolve(projectRoot, "uploads") }));

  // Serve static assets from dist/public
  app.use("*", serveStatic({ root: distPath }));

  // SPA fallback: serve index.html for all non-API routes
  app.notFound((c) => {
    const url = c.req.url;
    // Don't interfere with API routes
    if (url.includes("/api/")) {
      return c.json({ error: "Not Found" }, 404);
    }

    const accept = c.req.header("accept") ?? "";
    if (!accept.includes("text/html")) {
      return c.json({ error: "Not Found" }, 404);
    }

    const indexPath = path.resolve(distPath, "index.html");
    if (!fs.existsSync(indexPath)) {
      console.error(`[Static] index.html not found at ${indexPath}`);
      return c.json({ error: "index.html not found" }, 500);
    }

    const content = fs.readFileSync(indexPath, "utf-8");
    return c.html(content);
  });
}
