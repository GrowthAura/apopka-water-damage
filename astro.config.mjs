import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://waterdamagerestorationapopkafl.site',
  output: 'static',
  // One address only: homepage "/" and inner pages with NO trailing slash.
  // build.format 'file' emits extensionless-servable .html files
  // (e.g. ac-leak-water-damage.html) for static hosts.
  trailingSlash: 'never',
  build: { format: 'file' },
});
