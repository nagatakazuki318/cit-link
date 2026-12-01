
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

  // 更新日時が新しい順に並べ、3件だけ表示
  const recentThreads = [...threads]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 3);

  // 日付の表示形式
  const formatDate = (value: string) => {
    return new Date(value).toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  // 読み込み中・エラーのときも、カードと同じ形の箱に表示する
  if (loading || error) {
    return (
      <div className="rounded-[28px] bg-white p-10 text-center">
        <p className={error ? "text-red-600" : "text-subtle"}>
          {error || "新着情報を読み込み中..."}
        </p>
      </div>
    );
  }

  if (recentThreads.length === 0) {
    return (
      <div className="rounded-[28px] bg-white px-8 py-14 text-center">
        <p className="text-5xl" aria-hidden="true">💬</p>
        <p className="headline mt-5 text-2xl">まだ投稿はありません。</p>
        <p className="mt-2 text-subtle">
          最初の投稿をしてみましょう。
        </p>
        <Link
          href="/board/new"
          className="mt-6 inline-block rounded-full bg-action px-6 py-2.5 text-white transition hover:bg-action-dark"
        >
          投稿する
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {recentThreads.map((thread) => (
        <Link
          key={thread.id}
          href="/board"
          className="group flex min-h-[320px] flex-col rounded-[28px] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
        >
          <div className="mb-5 flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-action">
              {thread.category}
            </span>

            <time className="text-xs text-subtle">
              {formatDate(thread.updatedAt)}
            </time>
          </div>

          <h3 className="headline mb-3 line-clamp-2 text-2xl">
            {thread.title}
          </h3>

          <p className="line-clamp-3 text-[15px] leading-relaxed text-subtle">
            {thread.posts[0]?.body || "投稿内容はありません。"}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
            <span className="flex min-w-0 items-center gap-2">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-action to-[#e07a7f] text-xs font-semibold text-white"
                aria-hidden="true"
              >
                {(thread.posts[0]?.name || "?").slice(0, 1)}
              </span>
              <span className="truncate text-ink/80">{thread.posts[0]?.name || "投稿者"}</span>
            </span>
            <span className="shrink-0 text-action group-hover:underline">
              返信 {Math.max(0, thread.posts.length - 1)} 件 ›
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
