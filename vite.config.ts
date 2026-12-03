import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { keycloakify } from "keycloakify/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        keycloakify({
            themeName: "zinzeer",
            accountThemeImplementation: "none",
            keycloakVersionTargets: {
                "22-to-25": "zinzeer-keycloak-theme-kc-22-to-25.jar",
                "all-other-versions": "zinzeer-keycloak-theme-kc-26-plus.jar"
            }
        })
    ]
});
