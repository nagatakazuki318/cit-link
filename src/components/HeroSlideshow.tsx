"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

// スライドの写真。写真を増やすときは public/images/ に置いて、ここに1行足す。
// position は写真のどこを見せるか、label は下に出る説明。
// 学生の写真2枚は Unsplash の無料写真（Unsplash License：クレジット表記は不要）。
//   students-steps.jpg  … https://unsplash.com/photos/u_Jg3Wv7h4M
//   students-laptop.jpg … https://unsplash.com/photos/2FPjlAyMQTA
const SLIDES = [
  { src: "/images/students-steps.jpg", position: "center 40%", label: "学生生活" },
  { src: "/images/students-laptop.jpg", position: "center 65%", label: "勉強" },
  { src: "/images/hero.jpg", position: "center", label: "キャンパス" },
];

const INTERVAL = 6000;

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div>
      {/* 写真：角の丸い大きな枠の中で、フェードで切り替わり、表示中はゆっくり寄る */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-mist sm:aspect-[16/8]" aria-hidden="true">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <div
              key={i === index ? `on-${index}` : `off-${i}`}
              className="absolute inset-0 bg-cover motion-reduce:!animate-none"
              style={{
                backgroundImage: `url('${slide.src}')`,
                backgroundPosition: slide.position,
                animation: i === index ? `hero-zoom ${INTERVAL + 1500}ms ease-out both` : undefined,
              }}
            />
          </div>
        ))}
      </div>

      {/* 写真の説明と、切り替え・一時停止のボタン */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <div className="flex items-center gap-2.5 rounded-full bg-mist px-4 py-3">
          {SLIDES.map((slide, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${slide.label}の写真を表示`}
              aria-current={i === index}
              className={`block h-2 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-action" : "w-2 bg-ink/25 hover:bg-ink/40"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "スライドショーを再生" : "スライドショーを一時停止"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-sm text-ink/80 transition hover:bg-black/10"
        >
          {paused ? <Play aria-hidden="true" className="h-4 w-4 translate-x-px" fill="currentColor" /> : <Pause aria-hidden="true" className="h-4 w-4" fill="currentColor" />}
        </button>
      </div>
    </div>
  );
}
