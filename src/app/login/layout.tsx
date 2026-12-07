import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ログイン",
  description:
    "CIT LINK へのログインページです。千葉工業大学の Google アカウント（@chibatech.ac.jp）でログイン・新規登録できます。",
  alternates: { canonical: "/login" },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
