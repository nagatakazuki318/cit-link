// サイトの公開URL。検索エンジン向けの絶対URL（sitemap / robots / OGP）に使う。
// 本番では環境変数 NEXT_PUBLIC_SITE_URL に独自ドメイン等を設定する（例: https://cit-link.example.com）。
// 未設定なら Vercel が自動で渡す本番ドメインを使い、それも無ければローカル開発用URL。
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
).replace(/\/$/, '');

export const SITE_NAME = 'CIT LINK';

export const SITE_DESCRIPTION =
  'CIT LINK（シーアイティー リンク）は、千葉工業大学 認知情報科学科の学生向け非公式ポータルサイトです。掲示板・授業評価・カレンダー・研究室紹介など、学年を越えた情報共有と交流ができます。';
