"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type ReviewPreview = {
  id: string;
  course_name: string;
  grade: string | null;
  professor: string;
  difficulty: string;
  workload: string;
  comment: string;
  created_at: string | null;
};

const PREVIEW_COUNT = 3;

// 難易度の文字色。難しいほど赤く
const difficultyClass = (difficulty: string) =>
  difficulty === "難しい" || difficulty === "鬼"
    ? "text-action"
    : difficulty === "普通"
      ? "text-amber-600"
      : "text-emerald-600";

export default function RecentReviews() {
  const [reviews, setReviews] = useState<ReviewPreview[]>([]);
  const [helpfulCounts, setHelpfulCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchReviews() {
      try {
        const { data, error } = await supabase
          .from("reviews")
          .select(
            "id, course_name, grade, professor, difficulty, workload, comment, created_at",
          )
          .order("created_at", { ascending: false })
          .limit(PREVIEW_COUNT);

        if (error) throw error;
        if (!active) return;

        const latest = data ?? [];
        setReviews(latest);

        // 「参考になった」の件数（取得できなくてもプレビューは表示する）
        if (latest.length > 0) {
          const { data: helpfuls } = await supabase
            .from("review_helpfuls")
            .select("review_id")
            .in(
              "review_id",
              latest.map((review) => review.id),
            );

          if (active && helpfuls) {
            const counts: Record<string, number> = {};
            for (const row of helpfuls) {
              const reviewId = String(row.review_id);
              counts[reviewId] = (counts[reviewId] ?? 0) + 1;
            }
            setHelpfulCounts(counts);
          }
        }
      } catch (e) {
        console.error("授業評価の取得に失敗しました", e);
        if (active) setError("授業評価を読み込めませんでした。");
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchReviews();

    return () => {
      active = false;
    };
  }, []);

  // 読み込み中・エラーのときも、カードと同じ形の箱に表示する
  if (loading || error) {
    return (
      <div className="rounded-[28px] bg-mist p-10 text-center">
        <p className={error ? "text-red-600" : "text-subtle"}>
          {error || "授業評価を読み込み中..."}
        </p>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="rounded-[28px] bg-mist px-8 py-14 text-center">
        <p className="text-5xl" aria-hidden="true">📝</p>
        <p className="headline mt-5 text-2xl">まだ授業評価はありません。</p>
        <p className="mt-2 text-subtle">
          受けた授業の感想を残してみましょう。
        </p>
        <Link
          href="/reviews"
          className="mt-6 inline-block rounded-full bg-action px-6 py-2.5 text-white transition hover:bg-action-dark"
        >
          授業評価を書く
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {reviews.map((review) => (
        <Link
          key={review.id}
          href="/reviews"
          className="group flex min-h-[360px] flex-col rounded-[28px] bg-mist p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
        >
          {review.grade && (
            <p className="mb-2 text-sm font-semibold text-action">{review.grade}</p>
          )}

          <h3 className="headline line-clamp-2 text-2xl">{review.course_name}</h3>
          <p className="mt-1 text-sm text-subtle">
            {review.professor}
          </p>

          {/* 難易度と負担を大きく並べる */}
          <dl className="my-6 grid grid-cols-2 gap-4 border-y border-black/5 py-5">
            <div>
              <dt className="text-xs text-subtle">難易度</dt>
              <dd className={`mt-1 text-2xl font-bold tracking-tight ${difficultyClass(review.difficulty)}`}>
                {review.difficulty}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-subtle">負担</dt>
              <dd className="mt-1 text-2xl font-bold tracking-tight text-ink">
                {review.workload}
              </dd>
            </div>
          </dl>

          <p className="line-clamp-3 flex-1 text-[15px] leading-relaxed text-subtle">
            「{review.comment}」
          </p>

          <div className="mt-6 flex items-center justify-between text-sm">
            <span className="text-subtle">👍 参考になった {helpfulCounts[review.id] ?? 0}</span>
            <span className="text-action group-hover:underline">読む ›</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
