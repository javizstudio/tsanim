import { defineConfig } from "vite";
import { existsSync } from "fs";
import { dirname, resolve } from "path";

function resolveTypeScriptSourceImports() {
  return {
    name: "resolve-typescript-source-imports",
    enforce: "pre",
    resolveId(source, importer) {
      if (source.startsWith("tsanim/plugins/")) {
        const pluginBase = resolve(
          __dirname,
          "src/plugins",
          source.slice("tsanim/plugins/".length),
        );
        const tsPath = pluginBase + ".ts";
        const jsPath = pluginBase + ".js";
        return existsSync(tsPath) ? tsPath : existsSync(jsPath) ? jsPath : null;
      }

      if (!importer || !source.startsWith(".") || !source.endsWith(".js")) {
        return null;
      }

      const tsPath = resolve(dirname(importer), source).slice(0, -3) + ".ts";
      return existsSync(tsPath) ? tsPath : null;
    },
  };
}

export default defineConfig({
  // GitHub Pages serves from /tsanim/ (the repo name)
  base: "/tsanim/",

  plugins: [resolveTypeScriptSourceImports()],

  resolve: {
    alias: [
      // map bare "tsanim" imports to the source
      { find: /^tsanim$/, replacement: resolve(__dirname, "src/browser/index.ts") },
      {
        find: /^tsanim\/browser$/,
        replacement: resolve(__dirname, "src/browser/index.ts"),
      },
    ],
  },

  build: {
    outDir: "dist-web",
    target: "esnext",
    rollupOptions: {
      input: {
        // build the landing page, player, and playground
        index: resolve(__dirname, "index.html"),
        player: resolve(__dirname, "player.html"),
        playground: resolve(__dirname, "playground.html"),
      },
    },
  },
});
