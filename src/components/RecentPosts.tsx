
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

  if (loading) {
    return <p className="py-8 text-center text-subtle">新着情報を読み込み中...</p>;
  }

  if (error) {
    return <p className="py-8 text-center text-red-600">{error}</p>;
  }

  if (recentThreads.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center">
        <p className="font-bold">まだ投稿はありません</p>
        <p className="mt-2 text-sm text-subtle">
          最初の投稿をしてみましょう！
        </p>
        <Link
          href="/board/new"
          className="mt-5 inline-block rounded-full bg-action px-6 py-2.5 text-white hover:bg-action-dark"
        >
          ＋ 投稿する
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {recentThreads.map((thread) => (
        <Link
          key={thread.id}
          href="/board"
          className="rounded-3xl bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="rounded-full bg-action/10 px-3 py-1 text-xs font-medium text-action">
              {thread.category}
            </span>

            <time className="text-xs text-subtle">
              {formatDate(thread.updatedAt)}
            </time>
          </div>

          <h3 className="mb-3 line-clamp-2 text-lg font-semibold tracking-tight">
            {thread.title}
          </h3>

          <p className="line-clamp-3 text-sm leading-relaxed text-ink/70">
            {thread.posts[0]?.body || "投稿内容はありません。"}
          </p>

          <div className="mt-5 flex justify-between border-t border-black/5 pt-4 text-xs text-subtle">
            <span>{thread.posts[0]?.name || "投稿者"}</span>
            <span>{Math.max(0, thread.posts.length - 1)} 件の返信</span>
          </div>
        </Link>
      ))}
    </div>
  );
}