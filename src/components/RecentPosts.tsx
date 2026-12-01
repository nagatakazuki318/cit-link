
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { boardHeaders } from "../app/board/client";
import type { Thread } from "../app/board/types";

export default function RecentPosts() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchPosts() {
      try {
        const response = await fetch("/board/api", {
          headers: await boardHeaders(),
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "新着情報を取得できませんでした。");
        }

        if (active) {
          setThreads(data);
          setError("");
        }
      } catch (e) {
        if (active) {
          setError((e as Error).message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      active = false;
    };
  }, []);

  // 更新日時が新しい順に並べ、5件まで表示（1件目を大きく、残りを一覧に）
  const recentThreads = [...threads]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  // 日付の表示形式
  const formatDate = (value: string) => {
    return new Date(value).toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // 読み込み中・エラー・投稿なしのときは、灰色の面に一言だけ出す
  if (loading || error || recentThreads.length === 0) {
    return (
      <div className="rounded-[28px] bg-mist px-8 py-16 text-center">
        <p className={`text-lg ${error ? "text-red-600" : "text-subtle"}`}>
          {error || (loading ? "読み込み中…" : "まだ投稿はありません。")}
        </p>
        {!loading && !error && (
          <Link href="/board/new" className="mt-3 inline-block text-[17px] text-action hover:underline">
            最初の投稿をする ›
          </Link>
        )}
      </div>
    );
  }

  const [featured, ...rest] = recentThreads;
  const replies = (thread: Thread) => Math.max(0, thread.posts.length - 1);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">

      {/* いちばん新しい投稿を大きく */}
      <Link
        href="/board"
        className="group flex min-h-[380px] flex-col rounded-[28px] bg-mist p-8 transition hover:bg-[#ececf0] md:p-10"
      >
        <p className="text-sm font-semibold text-action">{featured.category}</p>
        <h3 className="headline mt-3 line-clamp-3 text-3xl md:text-4xl">{featured.title}</h3>
        <p className="mt-5 line-clamp-3 text-lg leading-relaxed text-subtle">
          {featured.posts[0]?.body || "投稿内容はありません。"}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-8 text-sm text-subtle">
          <span>
            {featured.posts[0]?.name || "投稿者"} ・ {formatDate(featured.updatedAt)} ・ 返信 {replies(featured)} 件
          </span>
          <span className="text-[15px] text-action group-hover:underline">続きを読む ›</span>
        </div>
      </Link>

      {/* 2件目以降は、細い線で区切った一覧に */}
      {rest.length > 0 && (
        <ul className="self-start divide-y divide-black/10 border-y border-black/10">
          {rest.map((thread) => (
            <li key={thread.id}>
              <Link href="/board" className="group flex items-center justify-between gap-6 py-6">
                <div className="min-w-0">
                  <p className="text-xs text-subtle">
                    <span className="font-semibold text-action">{thread.category}</span>
                    <span className="mx-2">・</span>
                    {formatDate(thread.updatedAt)}
                  </p>
                  <h3 className="mt-1.5 line-clamp-2 text-lg font-semibold tracking-tight transition group-hover:text-action">
                    {thread.title}
                  </h3>
                  <p className="mt-1 text-sm text-subtle">返信 {replies(thread)} 件</p>
                </div>
                <span className="shrink-0 text-xl text-black/25 transition group-hover:translate-x-0.5 group-hover:text-action" aria-hidden="true">
                  ›
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
