import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { YEET_SITE, YEET_VERSION } from "@/lib/yeet/version";
import appCss from "../styles.css?url";

const TITLE = "YEET - Timeline Stress Reliever";
const DESC =
  "Yeet your worries in a 2D physics playground. Soft mode, chaos mode, daily challenges. Built for the Timeline.";

const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "YEET",
  url: YEET_SITE,
  applicationCategory: "GameApplication",
  operatingSystem: "Web",
  softwareVersion: YEET_VERSION,
  description: DESC,
});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      { name: "description", content: DESC },
      { name: "theme-color", content: "#07080a" },
      { name: "application-name", content: "YEET" },
      { name: "generator", content: `YEET ${YEET_VERSION}` },
      { title: TITLE },
      { property: "og:type", content: "website" },
      { property: "og:url", content: YEET_SITE },
      { property: "og:site_name", content: "yeet.grok.me" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:image", content: `${YEET_SITE}/og.jpg?v=${YEET_VERSION}` },
      { property: "og:image:secure_url", content: `${YEET_SITE}/og.jpg?v=${YEET_VERSION}` },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "YEET, a 2D physics playground for slinging worries and memes" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:url", content: YEET_SITE },
      { name: "twitter:image", content: `${YEET_SITE}/og.jpg?v=${YEET_VERSION}` },
      { name: "twitter:image:alt", content: "YEET, a 2D physics playground for slinging worries and memes" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: YEET_SITE },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
