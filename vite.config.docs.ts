import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import path from "path";
import { createRequire } from "node:module";
import { defineConfig } from "vite";
import banner from "./plugins/banner/index.ts";
import reactMarkdown from "./plugins/markdown/index.ts";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const isProd = mode === "production";
  // 本地 link 的 @tiptap/react 依赖 use-sync-external-store；文档站未安装它，
  // 直接从 @tiptap/react 的解析上下文取路径并显式预构建，避免以原始 CJS 形式加载导致缺少命名导出。
  const tiptapRequire = createRequire(
    createRequire(path.resolve(import.meta.dirname, "../kui-editor/packages/react/package.json")).resolve(
      "@tiptap/react",
    ),
  );
  const useSyncExternalStoreShim = tiptapRequire.resolve("use-sync-external-store/shim/index.js");
  const useSyncExternalStoreSelector = tiptapRequire.resolve(
    "use-sync-external-store/shim/with-selector.js",
  );
  console.log("isProd:", isProd);
  return {
    define: {
      // VITE_APP_VERSION: 111,
    },
    server: {
      port: 7009,
      strictPort: true,
    },
    plugins: [reactMarkdown(), react(), babel({ presets: [reactCompilerPreset()] }), banner()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./"),
        "react-kui": path.resolve(import.meta.dirname, "./components"),
        // 文档站本身不安装 Yjs；指向本地 link 的编辑器依赖，保证优化后只有一份实例。
        yjs: path.resolve(
          import.meta.dirname,
          "../kui-editor/packages/core/node_modules/yjs/dist/yjs.mjs",
        ),
        "y-protocols/awareness": path.resolve(
          import.meta.dirname,
          "../kui-editor/packages/core/node_modules/y-protocols/awareness.js",
        ),
        "use-sync-external-store/shim/index.js": useSyncExternalStoreShim,
        "use-sync-external-store/shim/with-selector.js": useSyncExternalStoreSelector,
        // "kui-icons": `${import.meta.env.VITE_APP_IMPORT_URL}/js/kui-icons.esm.js`,
      },
      // 本地 link 的 @kui-editor/react 有自己的 node_modules，必须复用文档站的 React，
      // 否则 @tiptap/react 会拿到另一份 React 实例并触发 invalid hook call。
      dedupe: ["react", "react-dom", "yjs", "y-protocols", "lib0", "@tiptap/core", "@tiptap/pm"],
      extensions: [".js", ".ts", ".jsx", ".tsx", ".json", "md"],
    },
    css: { preprocessorMaxWorkers: 0 },
    build: {
      outDir: "docs",
      sourcemap: false,
      minify: "terser",
      terserOptions: { maxWorkers: 1 },
      rollupOptions: {
        output: {
          entryFileNames: "js/[name]-[hash].js",
          chunkFileNames: "js/[name]-[hash].js",
          assetFileNames: (assetInfo) => {
            if (assetInfo.names.some((name) => name.endsWith(".css"))) {
              return "css/[name]-[hash][extname]";
            }
            if (assetInfo.names.some((name) => /\.(png|jpe?g|gif|svg|webp|avif|ico)$/.test(name))) {
              return "img/[name]-[hash][extname]";
            }
            if (assetInfo.names.some((name) => /\.(woff2?|eot|ttf|otf)$/.test(name))) {
              return "fonts/[name]-[hash][extname]";
            }
            return "assets/[name]-[hash][extname]";
          },
          manualChunks(id) {
            if (id.includes("node_modules")) {
              if (id.includes("kui-icons")) return "ui-icons";
              if (id.includes("react-kui")) return "ui-lib";
              if (id.includes("react")) return "react";
              if (id.includes("dayjs")) return "dayjs";
              if (id.includes("react-router")) return "react-vendor";
            }
          },
        },
      },
    },
    optimizeDeps: {
      include: [
        "yjs",
        "y-protocols/awareness",
        "use-sync-external-store/shim/index.js",
        "use-sync-external-store/shim/with-selector.js",
      ],
      // @kui-editor/* 是本地 link 包：把 Tiptap / ProseMirror 从预构建中排除，
      // 让外壳与 core 引用同一份源码模块，避免优化分块内嵌副本导致多实例（ProseMirror 双重类）。
      exclude: [
        "react-kui",
        "@tiptap/core",
        "@tiptap/pm",
        "@tiptap/vue-3",
        "@tiptap/react",
        "@tiptap/starter-kit",
        "@tiptap/extensions",
        "@tiptap/suggestion",
        "@tiptap/extension-collaboration",
        "@tiptap/extension-collaboration-caret",
        "@tiptap/extension-color",
        "@tiptap/extension-highlight",
        "@tiptap/extension-image",
        "@tiptap/extension-list",
        "@tiptap/extension-mention",
        "@tiptap/extension-table",
        "@tiptap/extension-text-align",
        "@tiptap/extension-text-style",
        "prosemirror-changeset",
        "prosemirror-commands",
        "prosemirror-dropcursor",
        "prosemirror-gapcursor",
        "prosemirror-history",
        "prosemirror-inputrules",
        "prosemirror-keymap",
        "prosemirror-model",
        "prosemirror-schema-list",
        "prosemirror-state",
        "prosemirror-tables",
        "prosemirror-transform",
        "prosemirror-view",
        "y-prosemirror",
      ],
    },
  };
});
