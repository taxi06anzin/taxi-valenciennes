import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

export default defineConfig({
  site: 'https://taxi-valenciennes.fr',
  integrations: [tailwind(), react()],
  output: 'static',
  trailingSlash: 'always',
  vite: {
    ssr: {
      noExternal: ['lucide-react']
    }
  }
});
