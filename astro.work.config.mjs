import { defineConfig } from "astro/config";
export default defineConfig({
  site: process.env.AIRDB_WORK_SITE_URL || "https://airdb-work.github.io",
  srcDir: "./work/src",
  publicDir: "./work/public",
  outDir: "./dist-work",
  output: "static",
});
