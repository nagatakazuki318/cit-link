"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { CARD, SCROLLER, difficultyStyle } from "./cardStyles";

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

const PREVIEW_COUNT = 6;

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

  // 読み込み中・エラー・評価なしのときは、カードと同じ大きさの箱を1枚だけ出す
  if (loading || error || reviews.length === 0) {
    return (
      <div className={SCROLLER}>
        <div className={`${CARD} items-center justify-center from-mist to-mist text-center text-ink`}>
          <p className="text-6xl" aria-hidden="true">📝</p>
          <p className={`headline mt-6 text-2xl ${error ? "text-red-600" : ""}`}>
            {error || (loading ? "読み込み中…" : "まだ授業評価はありません。")}
          </p>
          {!loading && !error && (
            <Link
              href="/reviews"
              className="mt-6 rounded-full bg-action px-6 py-2.5 text-white transition hover:bg-action-dark"
            >
              授業評価を書く
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={SCROLLER}>
      {reviews.map((review) => {
        const style = difficultyStyle(review.difficulty);
        return (
          <Link key={review.id} href="/reviews" className={`${CARD} ${style.bg} text-white`}>
            <p className="mb-2 text-sm font-semibold text-white/80">
              {[review.grade, review.professor].filter(Boolean).join("・")}
            </p>

            <h3 className="headline line-clamp-2 text-2xl">{review.course_name}</h3>

            {/* 難易度と負担を大きく並べる */}
            <dl className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-white/75">難易度</dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight">{review.difficulty}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/75">負担</dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight">{review.workload}</dd>
              </div>
            </dl>

            <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-white/85">
              「{review.comment}」
            </p>

            <div className="mt-auto flex items-end justify-between gap-3">
              <p className="text-sm font-semibold">👍 {helpfulCounts[review.id] ?? 0} ・ 読む ›</p>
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
