// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Dev-only: the devtools source injector adds `data-tsd-source` to every lowercase JSX tag,
// including react-three-fiber elements, where R3F treats the dash as a nested-prop path and crashes.
const stripR3fSourceAttrs = {
  name: "strip-r3f-tsd-source",
  transform(code: string, id: string) {
    if (!/Globe\.tsx($|\?)/.test(id) || !code.includes("data-tsd-source")) return;
    return { code: code.replace(/\s?data-tsd-source="[^"]*"/g, "").replace(/"data-tsd-source":\s*"[^"]*",?\s*/g, ""), map: null };
  },
};

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: { plugins: [stripR3fSourceAttrs] },
});
