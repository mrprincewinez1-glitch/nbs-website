// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Replace SITE_URL in the deployment environment with the live domain
// before launch. Canonical URLs and the sitemap use this value.
const site = process.env.SITE_URL ?? "https://newworldbusinesssolutions.com";

// Honest noindex placeholders for routes completed in later stages.
// Keep them out of the sitemap until the real pages exist; remove
// entries from this list as each stage is implemented.
const placeholderPaths = new Set(["/privacy"]);

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "never",
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/+$/, "") || "/";
        if (placeholderPaths.has(path)) return false;
        return true;
      },
    }),
  ],
  devToolbar: {
    enabled: false,
  },
  build: {
    inlineStylesheets: "auto",
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
});
