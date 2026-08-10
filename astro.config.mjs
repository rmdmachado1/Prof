// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://realmediadesign.com",
  output: "static",
  trailingSlash: "ignore",
  build: {
    // The stylesheet is small enough that inlining removes a render-blocking
    // request on the LCP path.
    inlineStylesheets: "auto",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
