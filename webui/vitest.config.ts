import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "jsdom",
        execArgv: ["--import", new URL("./src/test/native-transport.mjs", import.meta.url).href],
        environmentOptions: { jsdom: { url: "http://localhost/" } },
        setupFiles: ["./src/test/setup.ts"],
        globals: true,
        exclude: ["e2e/**", "node_modules/**"],
    },
});
