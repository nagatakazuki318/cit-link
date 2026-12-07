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

  // 読み込み中・エラー・評価なしのときは、白い面に一言だけ出す
  if (loading || error || reviews.length === 0) {
    return (
      <div className="rounded-[28px] bg-white px-8 py-16 text-center">
        <p className={`text-lg ${error ? "text-red-600" : "text-subtle"}`}>
          {error || (loading ? "読み込み中…" : "まだ授業評価はありません。")}
        </p>
        {!loading && !error && (
          <Link href="/reviews" className="mt-3 inline-block text-[17px] text-action hover:underline">
            授業評価を書く ›
          </Link>
        )}
      </div>
    );
  }

  return (
    // 製品の比較表のように、1枚の白い面を細い線で列に区切る
    <div className="grid overflow-hidden rounded-[28px] bg-white md:grid-cols-3 md:divide-x md:divide-black/10 max-md:divide-y max-md:divide-black/10">
      {reviews.map((review) => (
        <Link
          key={review.id}
          href="/reviews"
          className="group flex flex-col items-center px-8 py-12 text-center transition hover:bg-mist/50"
        >
          <p className="text-sm text-subtle">{review.grade || "\u00a0"}</p>
          <h3 className="headline mt-2 line-clamp-2 min-h-[2lh] text-2xl">{review.course_name}</h3>
          <p className="mt-2 text-sm text-subtle">{review.professor}</p>

          {/* 難易度と負担を大きな文字で */}
          <dl className="my-8 w-full space-y-6">
            <div>
              <dt className="text-xs text-subtle">難易度</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight">{review.difficulty}</dd>
            </div>
            <div className="mx-auto h-px w-10 bg-black/10" />
            <div>
              <dt className="text-xs text-subtle">負担</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight">{review.workload}</dd>
            </div>
          </dl>

          <p className="line-clamp-3 text-[15px] leading-relaxed text-subtle">「{review.comment}」</p>

          <p className="mt-auto pt-8 text-sm text-subtle">
            参考になった {helpfulCounts[review.id] ?? 0}
          </p>
          <span className="mt-2 text-[15px] text-action group-hover:underline">読む ›</span>
        </Link>
      ))}
    </div>
  );
}
