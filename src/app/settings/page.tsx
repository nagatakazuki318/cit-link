'use client';

import Link from 'next/link';
import { Lightbulb, Lock, UserRound } from 'lucide-react';

export default function SettingsIndexPage() {
  return (
    <div className="space-y-8">
      {/* 挨拶・概要 */}
      <div className="border-b border-black/5 pb-6">
        <h2 className="text-xl font-semibold text-ink mb-1">
          一般設定・アカウント管理
        </h2>
        <p className="text-sm text-subtle">
          左側のメニューから変更したい項目を選択してください。
        </p>
      </div>

      {/* ショートカットカード（よく使う設定への案内） */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        <Link
          href="/settings/profile"
          className="group block p-6 rounded-3xl bg-mist hover:bg-black/5 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="flex items-center gap-2 text-base font-semibold text-ink group-hover:text-action">
              <UserRound aria-hidden="true" className="h-[18px] w-[18px] text-action" strokeWidth={1.75} />
              プロフィール設定
            </h3>
            <span className="text-xs text-subtle group-hover:translate-x-1 transition-transform">
              →
            </span>
          </div>
          <p className="text-xs text-subtle leading-relaxed">
            表示名、学年、学部・学科、自己紹介やGitHubリンクなどを編集します。
          </p>
        </Link>

        <Link
          href="/settings/account"
          className="group block p-6 rounded-3xl bg-mist hover:bg-black/5 transition-all"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="flex items-center gap-2 text-base font-semibold text-ink group-hover:text-action">
              <Lock aria-hidden="true" className="h-[18px] w-[18px] text-action" strokeWidth={1.75} />
              アカウント管理
            </h3>
            <span className="text-xs text-subtle group-hover:translate-x-1 transition-transform">
              →
            </span>
          </div>
          <p className="text-xs text-subtle leading-relaxed">
            登録されている大学メールアドレスの確認や、ログアウトを行います。
          </p>
        </Link>

      </div>

      {/* 補足メッセージ */}
      <div className="flex items-start gap-2 p-4 bg-mist rounded-xl text-xs text-subtle">
        <Lightbulb aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.75} />
        ヒント：画面左側のサイドバーから、いつでも自由に行き来が可能です。
      </div>
    </div>
  );
}