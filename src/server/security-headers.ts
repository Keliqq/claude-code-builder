import { definePlugin } from "nitro";

// Security headers previously configured via Next.js `next.config.ts`.
const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

export default definePlugin((nitroApp) => {
  nitroApp.hooks.hook("response", (res) => {
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
      res.headers.set(key, value);
    }
  });
});
