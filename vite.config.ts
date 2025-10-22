// vite.config.ts (Versión Limpia)

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 🗑️ La sección 'server' con el proxy se fue. ¡Ya no la necesitas!
});