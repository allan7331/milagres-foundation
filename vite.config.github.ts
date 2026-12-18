import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  base: "/milagres-foundation/",

  tanstackStart: {
    spa: {
      enabled: true,
    },
    router: {
      basepath: "/milagres-foundation",
    },
    server: {
      entry: "server",
    },
  },

  nitro: false,
});
