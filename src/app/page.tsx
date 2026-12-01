import Link from "next/link";
import RecentPosts from "../components/RecentPosts";
import RecentReviews from "../components/RecentReviews";
import HeroSlideshow from "../components/HeroSlideshow";
import { CARD, SCROLLER } from "../components/cardStyles";
import {
  CalendarDays, ClipboardList, FlaskConical, MessageCircleQuestion,
  MessagesSquare, Microscope, NotebookPen, PartyPopper, Users,
} from "lucide-react";

// 「CIT LINKでできること」の大きなタイル。dark は赤いタイル。
const FEATURES = [
  { href: "/board", icon: MessagesSquare, title: "掲示板", text: "質問・アンケート・実験協力・メンバー募集を、学年を越えて。", cta: "掲示板を見る", dark: true },
  { href: "/reviews", icon: NotebookPen, title: "授業評価", text: "先輩たちが残した、授業の難易度と負担。", cta: "授業評価を見る", dark: false },
  { href: "/calendar", icon: CalendarDays, title: "カレンダー", text: "オフィスアワーやイベントの予定を、ひと目で。", cta: "予定を見る", dark: false },
  { href: "/labs", icon: Microscope, title: "研究室・教授", text: "認知情報科学科の研究室と、教授の研究。", cta: "研究室を見る", dark: true },
];

// 「掲示板でできること」の横に流れるカード。
const BOARD_USES = [
  { icon: MessageCircleQuestion, tag: "質問・相談", title: "わからないことは、\n先輩に聞こう。", text: "授業や大学生活について、先輩や同級生に質問できます。" },
  { icon: ClipboardList, tag: "アンケート協力", title: "回答を、\n集めよう。", text: "授業や研究などのアンケートへの協力を募集できます。" },
  { icon: FlaskConical, tag: "実験協力", title: "実験の参加者を、\n見つけよう。", text: "認知科学などの実験に協力してくれる学生を募集できます。" },
  { icon: Users, tag: "メンバー募集", title: "仲間を、\n探そう。", text: "サークルやプロジェクトなどのメンバーを募集できます。" },
  { icon: Microscope, tag: "研究・研究室紹介", title: "研究を、\n伝えよう。", text: "自分の研究や興味のある研究について紹介できます。" },
  { icon: PartyPopper, tag: "学生活動・イベント", title: "イベントを、\n広めよう。", text: "学生同士の交流やイベントの情報を共有できます。" },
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


      {/* 新着情報：大きな注目記事と、細い線で区切った一覧 */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="headline text-4xl md:text-6xl">新着情報。</h2>
              <p className="mt-4 text-lg text-subtle">掲示板の最新の投稿です。</p>
            </div>
            <Link href="/board" className="text-[17px] text-action hover:underline">
              すべて見る ›
            </Link>
          </div>

          <RecentPosts />
        </div>
      </section>


      {/* 授業評価：製品の比較表のように、3つを細い線で区切って並べる */}
      <section className="bg-mist py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="headline text-4xl md:text-6xl">授業評価。</h2>
              <p className="mt-4 text-lg text-subtle">先輩たちが残した授業の難易度や負担をチェックできます。</p>
            </div>
            <Link href="/reviews" className="shrink-0 text-[17px] text-action hover:underline">
              すべて見る ›
            </Link>
          </div>

          <RecentReviews />
        </div>
      </section>


      {/* CIT LINKでできること：赤と灰色のタイルを交互に。上のメニューと同じ行き先なので、高さは控えめに */}
      <section className="bg-white p-3">
        <div className="grid gap-3 md:grid-cols-2">
          {FEATURES.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className={`group flex min-h-[300px] flex-col items-center overflow-hidden px-8 pt-12 text-center md:min-h-[360px] ${f.dark ? "bg-gradient-to-br from-action to-brand-deep text-white" : "bg-mist text-ink"}`}
            >
              <h2 className="headline mb-3 text-4xl md:text-5xl">{f.title}</h2>
              <p className={`mb-5 max-w-md text-lg md:text-xl ${f.dark ? "text-white/95" : "text-subtle"}`}>{f.text}</p>
              <span className={`text-[17px] ${f.dark ? "text-link-on-dark" : "text-action"} group-hover:underline`}>
                {f.cta} ›
              </span>
              <f.icon
                aria-hidden="true"
                strokeWidth={1.1}
                className={`mt-auto mb-10 h-20 w-20 transition duration-500 group-hover:-translate-y-1.5 md:h-24 md:w-24 ${f.dark ? "text-white/90" : "text-action"}`}
              />
            </Link>
          ))}
        </div>
      </section>


      {/* 掲示板でできること：赤い背景に、半透明の白いカードが横に流れる */}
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

        <div className={SCROLLER}>
          {BOARD_USES.map((use) => (
            <Link
              key={use.tag}
              href="/board"
              className={CARD}
            >
              <p className="mb-2 text-sm font-semibold text-white">{use.tag}</p>
              <h3 className="headline whitespace-pre-line text-[26px] md:text-3xl">{use.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white">{use.text}</p>
              <use.icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="mt-auto h-16 w-16 self-end text-white/90 transition duration-500 group-hover:-translate-y-1 group-hover:text-white"
              />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
