"use client";

import { useEffect, useState } from "react";

// スライドの写真。写真を増やすときは public/images/ に置いて、ここに1行足す。
// position は写真のどこを見せるか、tint は写真に重ねる色。
const SLIDES = [
  { src: "/images/hero.jpg", position: "center", tint: "from-[#5c1d20]/85 via-[#a94448]/45 to-transparent", label: "キャンパス", from: "0%", to: "-3%" },
  { src: "/images/hero.jpg", position: "right top", tint: "from-[#14213d]/85 via-[#1f4e79]/45 to-transparent", label: "研究室", from: "-2%", to: "2%" },
  { src: "/images/hero.jpg", position: "left bottom", tint: "from-[#1b3b2f]/85 via-[#2f6b4f]/45 to-transparent", label: "学生生活", from: "2%", to: "-1%" },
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
    <>
      {/* 写真：切り替わるたびにフェードし、表示中はゆっくり寄る */}
      <div className="absolute inset-0" aria-hidden="true">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 overflow-hidden transition-opacity duration-[1500ms] ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <div
              key={i === index ? `on-${index}` : `off-${i}`}
              className="absolute inset-0 bg-cover motion-reduce:!animate-none"
              style={{
                backgroundImage: `url('${slide.src}')`,
                backgroundPosition: slide.position,
                animation: i === index ? `hero-zoom ${INTERVAL + 1500}ms ease-out both` : undefined,
                ["--hero-from" as string]: slide.from,
                ["--hero-to" as string]: slide.to,
              }}
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.tint}`} />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* 切り替えボタン */}
      <div className="absolute bottom-8 right-6 z-10 flex items-center gap-3 md:right-10">
        {SLIDES.map((slide, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${slide.label}の写真を表示`}
            aria-current={i === index}
            className="group flex items-center gap-2"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-10 bg-white" : "w-4 bg-white/50 group-hover:bg-white/80"}`}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="ml-2 rounded-full border border-white/40 px-3 py-1 text-xs text-white/90 backdrop-blur transition hover:bg-white/10"
        >
          {paused ? "再生" : "一時停止"}
        </button>
      </div>

      {/* いま映っている写真の名前 */}
      <p className="absolute bottom-8 left-6 z-10 hidden text-xs font-medium tracking-[0.3em] text-white/80 md:left-10 md:block">
        {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")} — {SLIDES[index].label}
      </p>
    </>
  );
}
