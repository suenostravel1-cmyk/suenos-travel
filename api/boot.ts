import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import type { HttpBindings } from "@hono/node-server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./router";
import { createContext } from "./context";
import { env } from "./lib/env";
import { createOAuthCallbackHandler } from "./kimi/auth";
import { Paths } from "@contracts/constants";
import { join } from "path";

const app = new Hono<{ Bindings: HttpBindings }>();

// Serve uploaded files
app.use("/uploads/*", async (c) => {
  const filePath = c.req.path;
  const fullPath = join(process.cwd(), "public", filePath);
  try {
    const { readFile } = await import("fs/promises");
    const file = await readFile(fullPath);
    const mime = fullPath.endsWith(".jpg") || fullPath.endsWith(".jpeg") ? "image/jpeg" :
      fullPath.endsWith(".png") ? "image/png" :
      fullPath.endsWith(".webp") ? "image/webp" :
      fullPath.endsWith(".gif") ? "image/gif" : "application/octet-stream";
    return new Response(file, { headers: { "Content-Type": mime } });
  } catch {
    return c.json({ error: "Not Found" }, 404);
  }
});

app.use(bodyLimit({ maxSize: 50 * 1024 * 1024 }));
app.get(Paths.oauthCallback, createOAuthCallbackHandler());
app.use("/api/trpc/*", async (c) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });
});
app.all("/api/*", (c) => c.json({ error: "Not Found" }, 404));

// Health check for Railway
app.get("/api/health", (c) => c.json({ status: "ok", timestamp: new Date().toISOString() }));

export default app;

if (env.isProduction) {
  const { serve } = await import("@hono/node-server");
  const { serveStaticFiles } = await import("./lib/vite");
  serveStaticFiles(app);

  const port = parseInt(process.env.PORT || "3000");
  serve({ fetch: app.fetch, port }, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}
