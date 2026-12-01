// トップページの横に流れるカードで共通に使う見た目。
// 「掲示板でできること」「新着情報」「授業評価」の3つのセクションをそろえるためのもの。

// 横スクロールの列。左右の余白を見出しの位置にそろえ、スナップしても余白が残るようにする。
export const SCROLLER =
  "no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 sm:scroll-px-6 sm:px-6 xl:scroll-px-[calc(50vw-34.5rem)] xl:px-[calc(50vw-34.5rem)]";

// カード1枚の形。色（グラデーション）と文字色はそれぞれのカードで足す。
export const CARD =
  "group relative flex h-[420px] w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-gradient-to-br p-8 transition duration-500 hover:scale-[1.02] md:w-[340px]";

// 掲示板のカテゴリごとの色とアイコン。「掲示板でできること」のカードと同じ色にしている。
const CATEGORY_STYLES: Record<string, { bg: string; icon: string }> = {
  "質問・相談": { bg: "from-[#f472b6] to-[#be185d]", icon: "💬" },
  "アンケート": { bg: "from-[#f6c453] to-[#e08e0b]", icon: "📝" },
  "実験協力": { bg: "from-[#34c38f] to-[#138a5e]", icon: "🧪" },
  "メンバー募集": { bg: "from-[#4aa3ff] to-[#1f5fbf]", icon: "👥" },
  "イベント": { bg: "from-[#ff9f5a] to-[#d9601a]", icon: "🎉" },
  "雑談": { bg: "from-[#a78bfa] to-[#6d4ad8]", icon: "☕" },
};

export const categoryStyle = (category: string) =>
  CATEGORY_STYLES[category] ?? { bg: "from-[#8e8e93] to-[#48484a]", icon: "💬" };

// 授業評価の難易度ごとの色とアイコン。易しいほど緑、難しいほど赤。
export const difficultyStyle = (difficulty: string) =>
  difficulty === "難しい" || difficulty === "鬼"
    ? { bg: "from-[#fb7185] to-[#be123c]", icon: "🔥" }
    : difficulty === "普通"
      ? { bg: "from-[#f6c453] to-[#e08e0b]", icon: "📘" }
      : { bg: "from-[#34c38f] to-[#138a5e]", icon: "🌱" };
