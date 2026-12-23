import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { serializeSitemapItem } from "./src/lib/sitemap.ts";

export default defineConfig({
  site: "https://tomlowndes.co.uk",
  // Astro 7 defaults this to "jsx", which can glue words together. Keep full HTML compression.
  compressHTML: true,
  // Cloudflare Pages serves /page/index.html at /page/ and 308s /page to it,
  // so every internal link, canonical and sitemap URL uses the trailing slash.
  trailingSlash: "always",
  // All CSS goes in the page so no stylesheet blocks rendering. The CSP already allows inline styles.
  build: { format: "directory", inlineStylesheets: "always" },
  image: {
    // Markdown pictures become responsive WebP. Components add AVIF as well.
    layout: "constrained",
    responsiveStyles: true,
  },
  integrations: [
    mdx(),
    sitemap({
      // Form confirmation page: only reached after sending a message
      filter: (page) => !page.includes("/contact/thanks/"),
      // Per-URL lastmod from frontmatter or git. Never stamps the build date.
      serialize: serializeSitemapItem,
    }),
  ],
  vite: {
    // Never inline built scripts into the HTML, so the CSP needs no script hashes.
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss()],
  },
});
