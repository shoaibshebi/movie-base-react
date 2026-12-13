import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

// Migrated from Create React App: JSX lives in .js files under src/.
const jsInJsx = {
  name: "treat-src-js-as-jsx",
  enforce: "pre",
  async transform(code, id) {
    if (!/\/src\/.*\.js$/.test(id)) return null;
    return transformWithOxc(code, id, { lang: "jsx", jsx: { runtime: "classic" } });
  },
};

export default defineConfig({
  plugins: [jsInJsx, react()],
  define: { "process.env.PUBLIC_URL": JSON.stringify("") },
  build: { outDir: "build" },
});
