import Link from 'next/link';

const COLUMNS = [
  {
    title: '交流',
    links: [
      { href: '/board', label: '掲示板' },
      { href: '/board/new', label: 'スレッドを作成' },
      { href: '/reviews', label: '授業評価' },
    ],
  },
  {
    title: '学科の情報',
    links: [
      { href: '/calendar', label: 'イベントカレンダー' },
      { href: '/labs', label: '研究室・教授' },
      { href: '/links', label: 'リンク集' },
    ],
  },
  {
    title: 'アカウント',
    links: [
      { href: '/settings/profile', label: 'プロフィール' },
      { href: '/settings/account', label: 'アカウント' },
      { href: '/settings/preferences', label: '環境設定・通知' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-mist text-xs text-subtle">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">

        <p className="border-b border-black/10 pb-4 leading-relaxed">
          CIT LINKは、千葉工業大学 認知情報科学科の学生がつくる非公式のサービスです。
        </p>

        <div className="grid grid-cols-2 gap-8 py-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 font-semibold text-ink">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-ink hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="border-t border-black/10 pt-4">
          &copy; 2026 CIT LINK
        </p>
      </div>
    </footer>
  );
}
