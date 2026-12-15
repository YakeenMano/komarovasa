import tailwindcss from "@tailwindcss/vite";
export default {
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      output: { manualChunks: { gallery: ["@fancyapps/ui/dist/fancybox"] } },
    },
  },
};
