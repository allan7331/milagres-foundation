import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  base: "/milagres-foundation/",

  tanstackStart: {
    router: {
      basepath: "/milagres-foundation",
    },

    spa: {
      enabled: true,
    },

    server: {
      entry: "server",
    },
  },

  nitro: false,
});
