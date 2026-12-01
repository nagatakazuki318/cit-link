import Link from "next/link";
import RecentPosts from "../components/RecentPosts";
import RecentReviews from "../components/RecentReviews";
import HeroSlideshow from "../components/HeroSlideshow";

// 掲示板の使い方。アイコンの背景色をそれぞれ変えて、並びに変化をつける。
const BOARD_USES = [
  { icon: "💬", title: "質問・相談", text: "授業や大学生活について、先輩や同級生に質問できます。", color: "bg-rose-400/90" },
  { icon: "📝", title: "アンケート協力", text: "授業や研究などのアンケートへの協力を募集できます。", color: "bg-amber-300/90" },
  { icon: "🧪", title: "実験協力", text: "認知科学などの実験に協力してくれる学生を募集できます。", color: "bg-emerald-400/90" },
  { icon: "👥", title: "メンバー募集", text: "サークルやプロジェクトなどのメンバーを募集できます。", color: "bg-sky-400/90" },
  { icon: "🔬", title: "研究・研究室紹介", text: "自分の研究や興味のある研究について紹介できます。", color: "bg-violet-400/90" },
  { icon: "🎉", title: "学生活動・イベント", text: "学生同士の交流やイベントの情報を共有できます。", color: "bg-orange-400/90" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* メインビジュアル：写真のスライドショー */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden text-white">

        <HeroSlideshow />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-28">

          <p className="animate-rise-in mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium tracking-wider backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            認知情報科学科 学生ポータル
          </p>

          <h1 className="animate-rise-in mb-8 text-5xl font-black leading-[1.1] tracking-tight [animation-delay:120ms] sm:text-6xl md:text-8xl">
            学年を越えて、
            <br />
            <span className="bg-gradient-to-r from-amber-200 via-white to-rose-200 bg-clip-text text-transparent">
              学生をつなぐ。
            </span>
          </h1>

          <p className="animate-rise-in mb-10 max-w-xl text-lg leading-relaxed text-white/90 [animation-delay:240ms] md:text-xl">
            質問・募集・研究・イベントなど、
            認知情報科学科の学生に役立つ情報を共有する
            学生向けプラットフォームです。
          </p>

          {/* ボタン */}
          <div className="animate-rise-in flex flex-wrap gap-4 [animation-delay:360ms]">

            <Link
              href="/board"
              className="inline-block rounded-full bg-white px-8 py-4 font-bold text-[#a94448] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-50"
            >
              掲示板を見る →
            </Link>

            <Link
              href="/board/new"
              className="inline-block rounded-full border-2 border-white/80 px-8 py-4 font-bold text-white backdrop-blur transition hover:bg-white/15"
            >
              ＋ 投稿する
            </Link>

          </div>

        </div>
      </section>


      {/* CIT LINKでできること：大きさと色の違うタイルで並べる */}
      <section className="mx-auto max-w-6xl px-6 py-20">

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold tracking-[0.2em] text-[#a94448]">FEATURES</p>
            <h2 className="text-3xl font-black md:text-4xl">
              CIT LINKでできること
            </h2>
          </div>

          <p className="text-gray-600">
            学年を越えた情報交換や交流をサポートします。
          </p>
        </div>


        <div className="grid gap-5 md:grid-cols-4 md:grid-rows-2">

          {/* 掲示板：いちばん大きく */}
          <Link
            href="/board"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#a94448] to-[#6e2326] p-8 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl md:col-span-2 md:row-span-2"
          >
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 transition group-hover:scale-110" />
            <div className="absolute -bottom-16 right-10 h-40 w-40 rounded-full bg-amber-300/20" />
            <div className="relative flex h-full flex-col">
              <div className="mb-6 text-5xl">💬</div>
              <h3 className="mb-3 text-3xl font-black">掲示板</h3>
              <p className="max-w-sm leading-relaxed text-white/85">
                質問・アンケート・実験協力・メンバー募集などを投稿できます。
              </p>
              <span className="mt-auto pt-10 font-bold">
                掲示板をひらく <span className="inline-block transition group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>


          {/* カレンダー */}
          <Link
            href="/calendar"
            className="group rounded-3xl bg-amber-100 p-6 transition hover:-translate-y-1 hover:shadow-md md:col-span-2"
          >
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">📅</div>
              <div>
                <h3 className="mb-1 text-xl font-bold text-amber-950">カレンダー</h3>
                <p className="text-sm leading-relaxed text-amber-900/80">
                  オフィスアワーやイベントなどの予定を確認できます。
                </p>
              </div>
            </div>
          </Link>


          {/* 研究室 */}
          <Link
            href="/labs"
            className="group rounded-3xl bg-[#1f4e79] p-6 text-white transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 text-3xl">🔬</div>
            <h3 className="mb-1 text-xl font-bold">研究室</h3>
            <p className="text-sm leading-relaxed text-white/80">
              研究室や教授について確認できます。
            </p>
          </Link>


          {/* リンク集 */}
          <Link
            href="/links"
            className="group rounded-3xl bg-emerald-100 p-6 transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 text-3xl">🔗</div>
            <h3 className="mb-1 text-xl font-bold text-emerald-950">リンク集</h3>
            <p className="text-sm leading-relaxed text-emerald-900/80">
              学内サービスや学生生活に役立つリンク。
            </p>
          </Link>

        </div>
      </section>


      {/* 掲示板でできること：暗い背景に色ちがいのカード */}
      <section className="relative overflow-hidden bg-[#2a1416] text-white">

        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#a94448]/40 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-amber-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_2fr]">

          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-2 text-sm font-bold tracking-[0.2em] text-amber-300">BOARD</p>
            <h2 className="mb-4 text-3xl font-black md:text-4xl">
              掲示板で
              <br />
              できること
            </h2>

            <p className="mb-8 leading-relaxed text-white/70">
              学年を越えて、気軽に情報を共有できます。
            </p>

            <Link
              href="/board"
              className="inline-block rounded-full bg-white px-7 py-3 font-bold text-[#a94448] transition hover:-translate-y-0.5 hover:bg-amber-50"
            >
              掲示板で投稿を探す →
            </Link>
          </div>


          <div className="grid gap-4 sm:grid-cols-2">
            {BOARD_USES.map((use, i) => (
              <Link
                key={use.title}
                href="/board"
                className={`group flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-white/10 ${i % 2 === 1 ? "sm:translate-y-6" : ""}`}
              >
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl ${use.color}`}>
                  {use.icon}
                </div>
                <div>
                  <h3 className="mb-1 font-bold">{use.title}</h3>
                  <p className="text-sm leading-relaxed text-white/65">{use.text}</p>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>


      {/* 新着情報 */}
      <section className="border-t bg-white">

        <div className="mx-auto max-w-6xl px-6 py-16">

          <div className="mb-8 flex items-center justify-between">

            <div>
              <h2 className="text-2xl font-bold">
                新着情報
              </h2>

              <p className="mt-2 text-gray-600">
                掲示板の最新情報を確認できます。
              </p>
            </div>

            <Link
              href="/board"
              className="text-sm font-medium text-[#a94448] hover:underline"
            >
              すべて見る →
            </Link>

          </div>


         <RecentPosts />

          </div>
      </section>


      {/* 授業評価 */}
      <section className="border-t bg-gray-50">

        <div className="mx-auto max-w-6xl px-6 py-16">

          <div className="mb-8 flex items-center justify-between gap-4">

            <div>
              <h2 className="text-2xl font-bold">
                授業評価
              </h2>

              <p className="mt-2 text-gray-600">
                先輩たちが残した授業の難易度や負担をチェックできます。
              </p>
            </div>

            <Link
              href="/reviews"
              className="shrink-0 text-sm font-medium text-[#a94448] hover:underline"
            >
              すべて見る →
            </Link>

          </div>


          <RecentReviews />

        </div>
      </section>
    </main>
  );
}