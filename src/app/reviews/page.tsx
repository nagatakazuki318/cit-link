'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { ThumbsUp } from 'lucide-react';
import { toast } from 'sonner';

interface ReviewItem {
  id: string;
  course_name: string;
  grade: string | null;
  professor: string;
  difficulty: string;
  workload: string;
  exam_type: string;
  comment: string;
  tag: string | null;
}

const reviewFields = [
  { name: 'course_name', label: '授業名', required: true },
  { name: 'grade', label: '対象学年', required: true },
  { name: 'professor', label: '担当教員', required: true },
  { name: 'difficulty', label: '難易度', required: true },
  { name: 'workload', label: '負担', required: true },
  { name: 'exam_type', label: '試験・評価方法', required: true },
  { name: 'comment', label: 'コメント', required: true },
  { name: 'tag', label: 'タグ（任意）', required: false },
] as const;

const reviewColumns =
  'id, course_name, grade, professor, difficulty, workload, exam_type, comment, tag';

const inputClass =
  'mt-2 w-full rounded-xl border border-black/10 bg-mist px-4 py-3 text-sm font-normal outline-none transition focus:border-action focus:bg-white focus:ring-4 focus:ring-action/15';

const buttonClass =
  'inline-flex items-center justify-center whitespace-nowrap rounded-full bg-action px-6 py-3 text-[15px] text-white transition hover:bg-action-dark disabled:opacity-50';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  const [helpfulCounts, setHelpfulCounts] = useState<Record<string, number>>({});
  const [myHelpfuls, setMyHelpfuls] = useState<Set<string>>(new Set());
  const [helpfulPending, setHelpfulPending] = useState<Set<string>>(new Set());
  const [helpfulError, setHelpfulError] = useState('');

  useEffect(() => {
    async function fetchHelpfuls() {
      try {
        const [{ data: userData }, { data, error }] = await Promise.all([
          supabase.auth.getUser(),
          supabase.from('review_helpfuls').select('review_id, user_id'),
        ]);

        const currentUserId = userData.user?.id ?? null;
        setUserId(currentUserId);

        if (error) {
          console.error('「参考になった」の取得に失敗しました', error);
          return;
        }

        const counts: Record<string, number> = {};
        const mine = new Set<string>();
        for (const row of data ?? []) {
          const reviewId = String(row.review_id);
          counts[reviewId] = (counts[reviewId] ?? 0) + 1;
          if (row.user_id === currentUserId) mine.add(reviewId);
        }
        setHelpfulCounts(counts);
        setMyHelpfuls(mine);
      } catch (error) {
        console.error('「参考になった」の取得に失敗しました', error);
      }
    }

    void fetchHelpfuls();
  }, []);

  async function toggleHelpful(reviewId: string) {
    if (!userId || helpfulPending.has(reviewId)) return;

    const wasHelpful = myHelpfuls.has(reviewId);
    const applyLocal = (helpful: boolean) => {
      setMyHelpfuls((current) => {
        const next = new Set(current);
        if (helpful) next.add(reviewId);
        else next.delete(reviewId);
        return next;
      });
      setHelpfulCounts((current) => ({
        ...current,
        [reviewId]: Math.max(0, (current[reviewId] ?? 0) + (helpful ? 1 : -1)),
      }));
    };

    setHelpfulError('');
    setHelpfulPending((current) => new Set(current).add(reviewId));
    applyLocal(!wasHelpful);

    try {
      const { error } = wasHelpful
        ? await supabase
            .from('review_helpfuls')
            .delete()
            .eq('review_id', reviewId)
            .eq('user_id', userId)
        : await supabase
            .from('review_helpfuls')
            .insert({ review_id: reviewId, user_id: userId });

      // 23505: すでに押されていた（別タブなど）→ 押された状態のままでよい
      if (error && error.code !== '23505') {
        console.error('「参考になった」の更新に失敗しました', error);
        applyLocal(wasHelpful);
        setHelpfulError('「参考になった」を更新できませんでした。');
      }
    } catch (error) {
      console.error('「参考になった」の更新に失敗しました', error);
      applyLocal(wasHelpful);
      setHelpfulError('通信エラーのため「参考になった」を更新できませんでした。');
    } finally {
      setHelpfulPending((current) => {
        const next = new Set(current);
        next.delete(reviewId);
        return next;
      });
    }
  }

  useEffect(() => {
    async function fetchReviews() {
      try {
        const { data, error } = await supabase
          .from('reviews')
          .select(reviewColumns)
          .order('created_at', { ascending: false });

        if (error) {
          console.error('授業評価の取得に失敗しました', error);
          setLoadError('授業評価を読み込めませんでした。');
          return;
        }

        setReviews(data ?? []);
      } catch (error) {
        console.error('授業評価の取得に失敗しました', error);
        setLoadError('授業評価を読み込めませんでした。');
      } finally {
        setLoading(false);
      }
    }

    void fetchReviews();
  }, []);

  async function handlePost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (posting) return;

    setPostError('');

    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(
      reviewFields.map(({ name }) => [
        name,
        String(formData.get(name) ?? '').trim(),
      ]),
    );

    const missingField = reviewFields.find(
      ({ name, required }) => required && !values[name],
    );

    if (missingField) {
      setPostError(`${missingField.label}を入力してください。`);
      return;
    }

    setPosting(true);

    try {
      const { data, error } = await supabase
        .from('reviews')
        .insert(values)
        .select(reviewColumns)
        .single();

      if (error) {
        console.error('授業評価の投稿に失敗しました', error);
        setPostError(`投稿できませんでした。${error.message}`);
        return;
      }

      setReviews((current) => [data, ...current]);
      setShowForm(false);
      toast.success('授業評価を投稿しました');
    } catch (error) {
      console.error('授業評価の投稿に失敗しました', error);
      setPostError(
        '通信エラーが発生しました。再投稿する前に一覧を確認してください。',
      );
    } finally {
      setPosting(false);
    }
  }

  return (
    <main className="min-h-screen bg-mist px-5 py-12 text-ink md:py-20">
      <div className="mx-auto max-w-3xl">
        <header className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="headline mb-4 text-5xl md:text-6xl">
              授業評価。
            </h1>
            <p className="text-xl leading-relaxed text-subtle">
              先輩たちが残してくれたリアルな講義の難易度やテスト情報のアーカイブ。
            </p>
          </div>

          <button
            type="button"
            aria-expanded={showForm}
            disabled={posting}
            onClick={() => {
              setPostError('');
              setShowForm((open) => !open);
            }}
            className={buttonClass}
          >
            {showForm ? 'フォームを閉じる' : '＋ 投稿する'}
          </button>
        </header>

        {showForm && (
          <form
            onSubmit={handlePost}
            className="mb-12 space-y-5 rounded-3xl bg-white p-6 md:p-10"
          >
            <h2 className="headline text-3xl">授業評価を投稿。</h2>

            <fieldset disabled={posting} className="space-y-5">
              {reviewFields.map(({ name, label, required }) => (
                <label key={name} className="block text-sm font-medium">
                  {label}

                  {name === 'comment' ? (
                    <textarea
                      name={name}
                      rows={4}
                      required={required}
                      className={inputClass}
                    />
                  ) : name === 'grade' ? (
                    <select
                      name={name}
                      required={required}
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>学年を選択してください</option>
                      <option value="1年生">1年生</option>
                      <option value="2年生">2年生</option>
                      <option value="3年生">3年生</option>
                      <option value="4年生">4年生</option>
                    </select>
                  ) : name === 'difficulty' ? (
                    <select
                      name={name}
                      required={required}
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>選択してください</option>
                      <option value="易しい">易しい</option>
                      <option value="普通">普通</option>
                      <option value="難しい">難しい</option>
                    </select>
                  ) : name === 'workload' ? (
                    <select
                      name={name}
                      required={required}
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>負担を選択してください</option>
                      <option value="非常に少ない">非常に少ない</option>
                      <option value="少ない">少ない</option>
                      <option value="普通">普通</option>
                      <option value="多い">多い</option>
                      <option value="非常に多い">非常に多い</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      name={name}
                      required={required}
                      className={inputClass}
                    />
                  )}
                </label>
              ))}

              <button type="submit" className={buttonClass}>
                {posting ? '投稿中…' : '投稿する'}
              </button>
            </fieldset>

            {postError && (
              <p role="alert" className="text-sm text-red-600">
                {postError}
              </p>
            )}
          </form>
        )}

        <section>
          <h2 className="mb-5 px-1 text-sm font-semibold text-subtle">
            新しい順
          </h2>

          {loadError && (
            <p role="alert" className="mb-4 text-sm text-red-600">
              {loadError}
            </p>
          )}

          {helpfulError && (
            <p role="alert" className="mb-4 text-sm text-red-600">
              {helpfulError}
            </p>
          )}

          {loading ? (
            <p className="rounded-3xl bg-white py-12 text-center text-sm text-subtle">
              読み込み中...
            </p>
          ) : reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((review, index) => (
                <div
                  key={review.id || index}
                  className="group rounded-3xl bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5 sm:p-8"
                >
                  <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xl font-semibold tracking-tight text-ink">
                          {review.course_name}
                        </span>

                        {review.grade && (
                          <span className="rounded-full bg-action/10 px-2.5 py-0.5 text-xs font-medium text-action">
                            {review.grade}
                          </span>
                        )}

                        {review.tag && (
                          <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-medium text-ink/70">
                            {review.tag}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-subtle">
                        担当: {review.professor}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                      {/* 色は「鬼」のときだけ赤にして、ほかは灰色でそろえる */}
                      <span
                        className={`rounded-full px-3 py-1 ${
                          review.difficulty === '鬼' ? 'bg-action/10 text-action' : 'bg-mist text-ink/70'
                        }`}
                      >
                        難易度: {review.difficulty}
                      </span>

                      <span className="rounded-full bg-mist px-3 py-1 text-ink/70">
                        負担: {review.workload}
                      </span>
                    </div>
                  </div>

                  <p className="my-4 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-ink/80">
                    「{review.comment}」
                  </p>

                  <div className="flex items-center justify-between gap-2 border-t border-black/5 pt-4 text-xs text-subtle">
                    {/* 試験・評価が書かれていないときは、ラベルも出さない */}
                    <span>
                      {review.exam_type && (
                        <>
                          試験・評価:{' '}
                          <strong className="text-ink/80">{review.exam_type}</strong>
                        </>
                      )}
                    </span>
                    {(() => {
                      const reviewId = String(review.id);
                      const helpful = myHelpfuls.has(reviewId);
                      return (
                        <button
                          type="button"
                          aria-pressed={helpful}
                          disabled={!userId || !review.id || helpfulPending.has(reviewId)}
                          onClick={() => void toggleHelpful(reviewId)}
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 font-medium transition-colors disabled:opacity-50 ${
                            helpful
                              ? 'border-action bg-action text-white'
                              : 'border-black/10 bg-white text-ink/70 hover:border-action hover:text-action'
                          }`}
                        >
                          <ThumbsUp aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                          参考になった ({helpfulCounts[reviewId] ?? 0})
                        </button>
                      );
                    })()}
                  </div>
                </div>
              ))}
            </div>
          ) : !loadError ? (
            <div className="rounded-3xl bg-white p-12 text-center text-sm text-subtle">
              まだ授業評価が投稿されていません。「＋ 投稿する」から最初のレビューを追加してみよう！
            </div>
          ) : null}
        </section>

      </div>
    </main>
  );
}