import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  // review previews (Netlify or Vercel): block crawling entirely
  // except blog posts for the AI assistants' reader-initiated fetchers, so the blog's "Explore this content
  // with AI" buttons can read the preview. Search crawlers stay blocked and pages still send noindex.
  if (process.env.NETLIFY === "true" || process.env.VERCEL === "1")
    return {
      rules: [
        { userAgent: ["ChatGPT-User", "Claude-User", "Perplexity-User", "Grok"], allow: "/blog/", disallow: "/" },
        { userAgent: "*", disallow: "/" },
      ],
    };
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${SITE_URL}/sitemap.xml` };
}
