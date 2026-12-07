// トップページの「掲示板でできること」で使う、横に流れるカードの見た目。

// 横スクロールの列。左右の余白を見出しの位置にそろえ、スナップしても余白が残るようにする。
export const SCROLLER =
  "no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 sm:scroll-px-6 sm:px-6 xl:scroll-px-[calc(50vw-34.5rem)] xl:px-[calc(50vw-34.5rem)]";

// カード1枚の形。赤い背景の上に、半透明の白いすりガラスで重ねる。
export const CARD =
  "group relative flex h-[340px] w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-white/10 p-8 text-white ring-1 ring-white/15 backdrop-blur transition duration-500 hover:bg-white/15 md:w-[340px]";
