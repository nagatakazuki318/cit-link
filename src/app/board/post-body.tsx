import type { ReactNode } from "react";

// Keep Japanese sentence punctuation and quotation marks outside the link.
const urlPattern = /https?:\/\/[^\s<>"'`「」『』【】〈〉《》“”‘’、。！？]+/giu;
const closingBrackets: Record<string, string> = {
  ")": "(", "]": "[", "}": "{", "）": "（", "］": "［", "｝": "｛",
};

function trimUrl(candidate: string) {
  let value = candidate;
  while (value) {
    const last = value.at(-1)!;
    if (/[.,!?;:，．；：]/u.test(last)) {
      value = value.slice(0, -1);
      continue;
    }
    const opening = closingBrackets[last];
    if (opening && value.split(last).length > value.split(opening).length) {
      value = value.slice(0, -1);
      continue;
    }
    break;
  }
  return value;
}

export default function PostBody({ body }: { body: string }) {
  const content: ReactNode[] = [];
  let cursor = 0;
  for (const match of body.matchAll(urlPattern)) {
    const value = trimUrl(match[0]);
    try {
      const url = new URL(value);
      if (!["http:", "https:"].includes(url.protocol) || !url.hostname) continue;
    } catch { continue; }
    content.push(body.slice(cursor, match.index));
    content.push(
      <a
        key={match.index}
        href={value}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all font-medium text-action underline decoration-action/40 underline-offset-4 hover:decoration-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
      >
        {value}
      </a>,
    );
    // Leave any excluded suffix (e.g. a closing parenthesis) in the plain text.
    cursor = match.index + value.length;
  }
  content.push(body.slice(cursor));
  return <>{content}</>;
}
