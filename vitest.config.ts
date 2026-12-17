import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
  viteConfig({ mode: "test", command: "serve" }),
  defineConfig({
    test: {
      setupFiles: ["./src/test/setup.ts"],
      // Plain logic tests run in Node; component tests opt into jsdom with a file comment.
      environment: "node",
    },
  }),
);
