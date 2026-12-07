import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AuthGate from "@/components/AuthGate";
import { Toaster } from "sonner";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | 千葉工業大学 認知情報科学科 学生ポータル`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "CIT LINK",
    "CIT-LINK",
    "千葉工業大学",
    "千葉工大",
    "認知情報科学科",
    "学生ポータル",
    "授業評価",
    "掲示板",
  ],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | 千葉工業大学 認知情報科学科 学生ポータル`,
    description: SITE_DESCRIPTION,
    images: [{ url: "/images/hero.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
  // Google Search Console の所有権確認用（HTMLタグ方式）。
  // 環境変数 GOOGLE_SITE_VERIFICATION に content の値を設定すると <meta> が出力される。
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-zinc-900 flex flex-col min-h-screen`}>
        <AuthGate>{children}</AuthGate>

        {/* 投稿や保存のあとに、画面の下に小さく出る通知 */}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              fontFamily: "var(--font-sans)",
              borderRadius: "16px",
              background: "var(--color-ink)",
              color: "#fff",
              border: "none",
              padding: "14px 18px",
            },
          }}
        />
      </body>
    </html>
  );
}
