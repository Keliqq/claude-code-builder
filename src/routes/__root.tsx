import type { ReactNode } from "react";
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import "@fontsource-variable/inter";
import "@fontsource-variable/geist-mono";
import "../globals.css";

const DESCRIPTION =
  "Visual drag & drop builder for designing Claude Code project structures. Build agents, skills, hooks, and MCP servers on a canvas.";

const TITLE = "Claude Code Builder — Visual Project Designer";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Claude Code Builder",
  url: "https://ccbuilder.dev",
  description: DESCRIPTION,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover",
      },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "claude code, ai agent builder, mcp server, visual designer, claude project, claude code builder, anthropic",
      },
      { name: "author", content: "ccbuilder.dev" },
      { name: "robots", content: "index, follow" },
      {
        media: "(prefers-color-scheme: light)",
        name: "theme-color",
        content: "#ffffff",
      },
      {
        media: "(prefers-color-scheme: dark)",
        name: "theme-color",
        content: "#0a0a0a",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ccbuilder.dev" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:site_name", content: "Claude Code Builder" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/icon.svg" },
      { rel: "canonical", href: "https://ccbuilder.dev" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(JSON_LD),
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
        <Scripts />
      </body>
    </html>
  );
}
