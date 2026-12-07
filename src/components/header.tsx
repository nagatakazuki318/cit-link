import Link from 'next/link';

const NAV = [
  { href: '/board', label: '掲示板' },
  { href: '/reviews', label: '授業評価' },
  { href: '/calendar', label: 'カレンダー' },
  { href: '/labs', label: '研究室・教授' },
  { href: '/links', label: 'リンク' },
  { href: '/settings', label: '設定' },
];

export default function Header() {
  return (
    // 半透明のすりガラスのバー。下の内容がうっすら透ける
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between gap-6 px-4 sm:px-6">

        <Link href="/" className="shrink-0 text-[15px] font-semibold tracking-tight text-ink transition-opacity hover:opacity-70">
          CIT LINK<span className="text-[#a94448]">.</span>
        </Link>

        <nav className="no-scrollbar flex items-center gap-5 overflow-x-auto text-xs text-ink/80 sm:gap-8">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="shrink-0 transition-colors hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
