import { defineConfig } from "oxlint";

export default defineConfig({
  options: {
    typeAware: true,
  },
  plugins: ["react", "typescript", "unicorn"],
  jsPlugins: ["@shadcn/lint"],
  categories: {
    correctness: "error",
    suspicious: "warn",
    pedantic: "off",
    perf: "warn",
  },
  ignorePatterns: [
    "dist/**",
    ".output/**",
    ".next/**",
    ".tanstack/**",
    ".agents/**",
    ".claude/**",
    "src/routeTree.gen.ts",
  ],
  rules: {
    "typescript/no-explicit-any": "off",
    "react/react-in-jsx-scope": "off",
    "eslint/no-unused-vars": "warn",
    "react-hooks/exhaustive-deps": "warn",
    "shadcn/no-restyle": ["warn", { allow: ["layout"] }],
    "shadcn/no-raw-colors": "warn",
    "shadcn/no-arbitrary-values": ["warn", { allow: ["layout"] }],
    "shadcn/no-inline-styles": "warn",
    "shadcn/require-static-classes": "warn",
    "shadcn/no-unknown-classes": "warn",
  },
  overrides: [
    {
      files: ["src/components/ui/**"],
      rules: {
        "shadcn/no-restyle": "off",
        "shadcn/no-arbitrary-values": "off",
        "shadcn/require-static-classes": "off",
      },
    },
  ],
});
