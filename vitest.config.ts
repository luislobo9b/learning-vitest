import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
	viteConfig,
	defineConfig({
		test: {
			globals: true, // enables all vitest global APIs (test, it, expect, describe, etc.) without requiring manual imports and vitest extension
			environment: "happy-dom", // node: Node.js runtime; jsdom: browser-like DOM; happy-dom: fast, lightweight DOM simulation
			include: ["src/**/*.test.ts"],
		},
	}),
);
