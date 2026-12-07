import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // ログイン後の個人ページやAPIは検索対象にしない
      disallow: ["/settings", "/login/callback", "/board/api", "/board/new"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
