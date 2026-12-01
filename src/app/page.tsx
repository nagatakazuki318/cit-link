import Link from "next/link";
import RecentPosts from "../components/RecentPosts";
import RecentReviews from "../components/RecentReviews";
import HeroSlideshow from "../components/HeroSlideshow";

// 「CIT LINKでできること」の大きなタイル。dark は赤いタイル。
const FEATURES = [
  { href: "/board", icon: "💬", title: "掲示板", text: "質問・アンケート・実験協力・メンバー募集を、学年を越えて。", cta: "掲示板を見る", dark: true },
  { href: "/reviews", icon: "📝", title: "授業評価", text: "先輩たちが残した、授業の難易度と負担。", cta: "授業評価を見る", dark: false },
  { href: "/calendar", icon: "📅", title: "カレンダー", text: "オフィスアワーやイベントの予定を、ひと目で。", cta: "予定を見る", dark: false },
  { href: "/labs", icon: "🔬", title: "研究室・教授", text: "認知情報科学科の研究室と、教授の研究。", cta: "研究室を見る", dark: true },
];

// 「掲示板でできること」の横に流れるカード。bg はカードの色。
const BOARD_USES = [
  { icon: "💬", tag: "質問・相談", title: "わからないことは、\n先輩に聞こう。", text: "授業や大学生活について、先輩や同級生に質問できます。", bg: "from-[#f472b6] to-[#be185d]" },
  { icon: "📝", tag: "アンケート協力", title: "回答を、\n集めよう。", text: "授業や研究などのアンケートへの協力を募集できます。", bg: "from-[#f6c453] to-[#e08e0b]" },
  { icon: "🧪", tag: "実験協力", title: "実験の参加者を、\n見つけよう。", text: "認知科学などの実験に協力してくれる学生を募集できます。", bg: "from-[#34c38f] to-[#138a5e]" },
  { icon: "👥", tag: "メンバー募集", title: "仲間を、\n探そう。", text: "サークルやプロジェクトなどのメンバーを募集できます。", bg: "from-[#4aa3ff] to-[#1f5fbf]" },
  { icon: "🔬", tag: "研究・研究室紹介", title: "研究を、\n伝えよう。", text: "自分の研究や興味のある研究について紹介できます。", bg: "from-[#a78bfa] to-[#6d4ad8]" },
  { icon: "🎉", tag: "学生活動・イベント", title: "イベントを、\n広めよう。", text: "学生同士の交流やイベントの情報を共有できます。", bg: "from-[#ff9f5a] to-[#d9601a]" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-ink">

      {/* メインビジュアル：中央に大きな見出し、その下に写真のスライドショー */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:px-6 md:pt-24">

        <p className="animate-rise-in mb-3 text-lg font-semibold text-[#a94448] md:text-xl">
          認知情報科学科 学生ポータル
        </p>

        <h1 className="headline animate-rise-in mx-auto mb-6 max-w-4xl text-5xl [animation-delay:100ms] sm:text-6xl md:text-[88px]">
          学年を越えて、
          <br />
          学生をつなぐ。
        </h1>

        <p className="animate-rise-in mx-auto mb-10 max-w-2xl text-xl leading-relaxed text-subtle [animation-delay:200ms] md:text-2xl">
          質問・募集・研究・イベント。
          <br className="hidden sm:block" />
          認知情報科学科の学生のための情報共有の場所です。
        </p>

        <div className="animate-rise-in mb-16 flex flex-wrap items-center justify-center gap-4 [animation-delay:300ms]">
          <Link
            href="/board"
            className="rounded-full bg-action px-7 py-3 text-[17px] text-white transition hover:bg-action-dark"
          >
            掲示板を見る
          </Link>
          <Link
            href="/board/new"
            className="rounded-full border border-action px-7 py-3 text-[17px] text-action transition hover:bg-action hover:text-white"
          >
            投稿する
          </Link>
        </div>

        <div className="animate-rise-in [animation-delay:450ms]">
          <HeroSlideshow />
        </div>
      </section>


      {/* CIT LINKでできること：赤と灰色の大きなタイルを交互に */}
      <section className="bg-white px-3 pb-3">
        <div className="grid gap-3 md:grid-cols-2">
          {FEATURES.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className={`group flex min-h-[460px] flex-col items-center overflow-hidden px-8 pt-14 text-center md:min-h-[580px] ${f.dark ? "bg-gradient-to-br from-action to-brand-deep text-white" : "bg-mist text-ink"}`}
            >
              <h2 className="headline mb-3 text-4xl md:text-5xl">{f.title}</h2>
              <p className={`mb-5 max-w-md text-lg md:text-xl ${f.dark ? "text-white/80" : "text-subtle"}`}>{f.text}</p>
              <span className={`text-[17px] ${f.dark ? "text-link-on-dark" : "text-action"} group-hover:underline`}>
                {f.cta} ›
              </span>
              <div className="mt-auto translate-y-6 text-[160px] leading-none transition duration-700 group-hover:-translate-y-2 md:text-[220px]">
                {f.icon}
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* 掲示板でできること：赤い背景に、横に流れる色つきのカード */}
      <section className="bg-gradient-to-br from-action via-[#8f383c] to-brand-deep py-24 text-white">

        <div className="mx-auto mb-12 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6">
          <h2 className="headline text-4xl md:text-6xl">
            掲示板で、
            <br />
            できること。
          </h2>
          <Link href="/board" className="text-[17px] text-link-on-dark hover:underline">
            掲示板で投稿を探す ›
          </Link>
        </div>

        <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 sm:scroll-px-6 sm:px-6 xl:scroll-px-[calc(50vw-34.5rem)] xl:px-[calc(50vw-34.5rem)]">
          {BOARD_USES.map((use) => (
            <Link
              key={use.tag}
              href="/board"
              className={`group relative flex h-[440px] w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-gradient-to-br p-8 transition duration-500 hover:scale-[1.02] md:w-[360px] ${use.bg}`}
            >
              <p className="mb-2 text-sm font-semibold text-white/80">{use.tag}</p>
              <h3 className="headline whitespace-pre-line text-3xl">{use.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/85">{use.text}</p>
              <div className="mt-auto self-end text-8xl leading-none drop-shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
                {use.icon}
              </div>
            </Link>
          ))}
        </div>
      </section>


      {/* 新着情報 */}
      <section className="bg-mist">
        <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="headline text-4xl md:text-5xl">新着情報。</h2>
              <p className="mt-3 text-lg text-subtle">掲示板の最新の投稿です。</p>
            </div>
            <Link href="/board" className="text-[17px] text-action hover:underline">
              すべて見る ›
            </Link>
          </div>

          <RecentPosts />
        </div>
      </section>


      {/* 授業評価 */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-24 sm:px-6">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="headline text-4xl md:text-5xl">授業評価。</h2>
              <p className="mt-3 text-lg text-subtle">先輩たちが残した授業の難易度や負担をチェックできます。</p>
            </div>
            <Link href="/reviews" className="shrink-0 text-[17px] text-action hover:underline">
              すべて見る ›
            </Link>
          </div>

          <RecentReviews />
        </div>
      </section>
    </main>
  );
}
