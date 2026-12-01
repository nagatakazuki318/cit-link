'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // サイドバーのメニュー項目
  const menuItems = [
    { name: 'プロフィール', href: '/settings/profile' },
    { name: 'アカウント', href: '/settings/account' },
    { name: '環境設定・通知', href: '/settings/preferences' },
  ];

  return (
    <main className="min-h-screen bg-mist text-ink py-12 px-5 md:py-20">
      <div className="max-w-5xl mx-auto">
        
        {/* ページタイトル */}
        <div className="mb-12">
          <h1 className="headline text-5xl md:text-6xl mb-4">
            設定。
          </h1>
          <p className="text-subtle text-xl">
            cit-linkのアカウント情報やプロフィールを管理します。
          </p>
        </div>

        {/* 左右レイアウト（左：サイドバータブ、右：コンテンツ） */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* サイドバーナビゲーション */}
          <aside className="md:col-span-1">
            <nav className="space-y-1 bg-white p-2 rounded-3xl">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-action text-white'
                        : 'text-subtle hover:bg-black/5 hover:text-ink'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* メインコンテンツエリア */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-3xl p-6 sm:p-10">
              {children}
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}