
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { boardHeaders } from "../app/board/client";
import type { Thread } from "../app/board/types";
import { CARD, SCROLLER, categoryStyle } from "./cardStyles";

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

  // 更新日時が新しい順に並べ、6件まで横に並べる
  const recentThreads = [...threads]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6);

  // 日付の表示形式
  const formatDate = (value: string) => {
    return new Date(value).toLocaleDateString("ja-JP", {
      month: "numeric",
      day: "numeric",
    });
  };

  // 読み込み中・エラー・投稿なしのときは、カードと同じ大きさの箱を1枚だけ出す
  if (loading || error || recentThreads.length === 0) {
    return (
      <div className={SCROLLER}>
        <div className={`${CARD} items-center justify-center from-white to-white text-center text-ink`}>
          <p className="text-6xl" aria-hidden="true">💬</p>
          <p className={`headline mt-6 text-2xl ${error ? "text-red-600" : ""}`}>
            {error || (loading ? "読み込み中…" : "まだ投稿はありません。")}
          </p>
          {!loading && !error && (
            <Link
              href="/board/new"
              className="mt-6 rounded-full bg-action px-6 py-2.5 text-white transition hover:bg-action-dark"
            >
              投稿する
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={SCROLLER}>
      {recentThreads.map((thread) => {
        const style = categoryStyle(thread.category);
        return (
          <Link key={thread.id} href="/board" className={`${CARD} ${style.bg} text-white`}>
            <p className="mb-2 flex items-center justify-between gap-2 text-sm font-semibold text-white/80">
              <span>{thread.category}</span>
              <time className="font-normal">{formatDate(thread.updatedAt)}</time>
            </p>

            <h3 className="headline line-clamp-3 text-2xl">
              {thread.title}
            </h3>

            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-white/85">
              {thread.posts[0]?.body || "投稿内容はありません。"}
            </p>

            <div className="mt-auto flex items-end justify-between gap-3">
              <div className="min-w-0 text-sm">
                <p className="truncate text-white/90">{thread.posts[0]?.name || "投稿者"}</p>
                <p className="mt-1 font-semibold">返信 {Math.max(0, thread.posts.length - 1)} 件 ›</p>
              </div>
              <span
                className="text-7xl leading-none drop-shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110"
                aria-hidden="true"
              >
                {style.icon}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
