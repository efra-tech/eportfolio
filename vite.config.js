import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function siteUrl() {
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://efraahsan-7c5da.firebaseapp.com";
}

const routes = ["/", "/work", "/resume", "/writing"];

export default defineConfig({
  plugins: [
    react(),
    {
      name: "site-meta",
      transformIndexHtml(html) {
        return html.replaceAll("__SITE_URL__", siteUrl());
      },
      generateBundle() {
        const url = siteUrl();
        const locs = routes
          .map((path) => `  <url><loc>${url}${path === "/" ? "/" : path}</loc></url>`)
          .join("\n");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locs}\n</urlset>\n`,
        });
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`,
        });
      },
    },
  ],
  build: {
    outDir: "dist",
  },
});
