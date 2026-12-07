"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { categories, type Thread } from "./types";
import { boardHeaders } from "./client";
import { MessagesSquare } from "lucide-react";
import { toast } from "sonner";
import PostBody from "./post-body";

const field = "w-full rounded-xl border border-black/10 bg-mist px-4 py-3 outline-none transition focus:border-action focus:bg-white focus:ring-4 focus:ring-action/15";
const primary = "rounded-full bg-action px-6 py-3 text-[15px] text-white transition hover:bg-action-dark disabled:opacity-50";
const date = (value: string) => new Date(value).toLocaleString("ja-JP", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

export default function Board({ initialCreate = false }: { initialCreate?: boolean }) {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [creating, setCreating] = useState(initialCreate);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("すべて");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [replyDraft, setReplyDraft] = useState("");
  const [nickname, setNickname] = useState("");
  useEffect(() => {
    let active = true;
    async function refresh() {
      try {
        const response = await fetch("/board/api", { headers: await boardHeaders(), cache: "no-store", signal: AbortSignal.timeout(20000) });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "掲示板を読み込めませんでした。");
        if (active) { setThreads(data); setError(""); }
      } catch (e) { if (active) setError((e as Error).name === "TimeoutError" ? "読み込みがタイムアウトしました。接続を確認してください。" : (e as Error).message); }
      finally { if (active) setLoading(false); }
    }
    void refresh();
    const timer = setInterval(refresh, 10000);
    return () => { active = false; clearInterval(timer); };
  }, []);
  const current = threads.find(t => t.id === selected);
  const visible = threads.filter(t => (filter === "すべて" || t.category === filter) && `${t.title} ${t.posts[0]?.body || ""} ${t.posts[0]?.name || ""}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));
    setBusy(true); setNotice("");
    try {
      const response = await fetch("/board/api", { method: "POST", headers: { ...await boardHeaders(), "Content-Type": "application/json" }, signal: AbortSignal.timeout(20000), body: JSON.stringify({ ...input, threadId: creating ? undefined : selected }) });
      const data = await response.json();
      if (!response.ok) {
        if (data.thread) {
          setThreads(previous => [...previous.filter(t => t.id !== data.thread.id), data.thread]);
          setSelected(data.thread.id); setCreating(false); setReplyDraft(String(input.body || ""));
        }
        throw new Error(data.error || "投稿できませんでした。");
      }
      setThreads(previous => [...previous.filter(t => t.id !== data.id), data]);
      setSelected(data.id); setCreating(false);
      setNickname(String(input.nickname || "").trim());
      form.reset(); setReplyDraft(""); toast.success(creating ? "スレッドを作成しました" : "返信を投稿しました");
    } catch (e) { setNotice((e as Error).name === "TimeoutError" ? "送信結果を確認できませんでした。一覧を確認してから再度お試しください。" : (e as Error).message); }
    finally { setBusy(false); }
  }
  const nicknameField = <label className="block text-sm font-medium">ニックネーム<input name="nickname" value={nickname} onChange={e => setNickname(e.target.value)} className={`${field} mt-2`} placeholder="例：たろう" minLength={1} maxLength={30} required /></label>;
  return <main className="min-h-screen bg-mist text-ink">
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-20">
      <Link href="/" className="text-sm text-action hover:underline">‹ ホーム</Link>
      <div className="mb-10 mt-6 flex flex-wrap items-end justify-between gap-5"><div><h1 className="headline text-5xl md:text-6xl">みんなの掲示板。</h1><p className="mt-4 text-xl text-subtle">ちょっとした質問も、仲間探しも。学年を越えて話してみよう。</p></div><button className={primary} onClick={() => { setCreating(true); setSelected(null); setNotice(""); setReplyDraft(""); }}>＋ スレッドを作成</button></div>
      <p className="mb-8 rounded-2xl bg-white px-6 py-4 text-sm leading-relaxed text-subtle">大学のアカウントで参加できます。相手を尊重し、個人情報の投稿は控えましょう。</p>
      {error && <p role="alert" className="mb-6 rounded-2xl bg-amber-50 px-6 py-4 text-sm text-amber-900">{error} 自動で再読み込みします。</p>}
      <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="rounded-3xl bg-white p-6 lg:sticky lg:top-20"><label className="text-sm font-semibold" htmlFor="search">スレッドを検索</label><input id="search" className={`${field} mt-2 mb-5`} placeholder="キーワードを入力" value={search} onChange={e => setSearch(e.target.value)} /><p className="mb-3 text-sm font-semibold">カテゴリ</p><div className="flex flex-wrap gap-2 lg:flex-col">{["すべて", ...categories].map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`rounded-full px-4 py-2 text-left text-sm transition ${filter === c ? "bg-action font-semibold text-white" : "text-ink/70 hover:bg-mist"}`}>{c}<span className="ml-3 text-xs opacity-50">{threads.filter(t => c === "すべて" || t.category === c).length}</span></button>)}</div><p className="mt-6 border-t border-black/5 pt-4 text-xs leading-6 text-subtle">会話は10秒ごとに更新されます。<br />ニックネームは投稿ごとに設定できます。</p></aside>
        <section aria-label="スレッド" className="min-w-0">
          <p role="status" className="mb-3 text-sm text-action">{notice}</p>
          {creating ? <div className="rounded-3xl bg-white p-6 md:p-10"><button className="mb-5 text-sm text-action hover:underline" onClick={() => { setCreating(false); setNotice(""); }}>← 一覧へ戻る</button><h2 className="headline mb-8 text-3xl md:text-4xl">新しいスレッド。</h2><form onSubmit={submit} className="space-y-5">{nicknameField}<label className="block text-sm font-medium">カテゴリ<select name="category" className={`${field} mt-2`}>{categories.map(c => <option key={c}>{c}</option>)}</select></label><label className="block text-sm font-medium">タイトル<input name="title" className={`${field} mt-2`} placeholder="どんなことを話したい？" maxLength={100} required /></label><label className="block text-sm font-medium">本文<textarea name="body" className={`${field} mt-2 min-h-40`} placeholder="質問や話したいことを自由に書いてください。" maxLength={2000} required /></label><button disabled={busy} className={primary}>{busy ? "投稿中…" : "スレッドを公開"}</button></form></div>
          : current ? <div className="rounded-3xl bg-white p-6 md:p-10"><button className="mb-5 text-sm text-action hover:underline" onClick={() => { setSelected(null); setNotice(""); }}>← 一覧へ戻る</button><span className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink/70">{current.category}</span><h2 className="headline mt-4 break-words text-3xl">{current.title}</h2><p className="mt-2 text-xs text-subtle">{Math.max(0, current.posts.length - 1)} 件の返信</p><div className="my-6 divide-y divide-black/5">{current.posts.map((p, index) => <article key={p.id} className="py-5"><div className="flex flex-wrap items-center gap-2 text-sm"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-action to-[#e07a7f] font-semibold text-white" aria-hidden="true">{p.name.slice(0, 1)}</span><span className="break-all font-semibold">{p.name}</span><span className="text-xs text-subtle">{index === 0 ? "最初の投稿" : `#${index}`}</span><time dateTime={p.createdAt} className="text-xs text-subtle">{date(p.createdAt)}</time></div><p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7"><PostBody body={p.body} /></p></article>)}</div><h3 className="mb-4 text-lg font-bold">会話に参加する</h3><form key={current.id} onSubmit={submit} className="space-y-4">{nicknameField}<label className="block text-sm font-medium">返信<textarea name="body" value={replyDraft} onChange={e => setReplyDraft(e.target.value)} className={`${field} mt-2 min-h-28`} maxLength={2000} required placeholder="あなたの経験やアイデアを共有しよう。" /></label><button className={primary} disabled={busy}>{busy ? "送信中…" : "返信を投稿"}</button></form></div>
          : <><div className="mb-4 flex items-center justify-between"><h2 className="font-bold">{filter} <span className="ml-2 text-sm font-normal text-subtle">{visible.length} スレッド</span></h2><span className="text-xs text-subtle">更新順</span></div>{loading ? <p role="status" className="rounded-3xl bg-white p-8 text-subtle">読み込み中…</p> : visible.length === 0 ? <div className="rounded-3xl bg-white p-12 text-center"><MessagesSquare aria-hidden="true" className="mx-auto h-10 w-10 text-action" strokeWidth={1.25} /><h3 className="mt-4 text-lg font-bold">{search || filter !== "すべて" ? "該当するスレッドがありません" : "最初の会話を始めよう"}</h3><p className="mt-2 text-sm text-subtle">{search || filter !== "すべて" ? "キーワードやカテゴリを変えてみてください。" : "授業の相談、趣味の話、仲間の募集。どんな話題でもどうぞ。"}</p></div> : <div className="space-y-3">{visible.map(t => <button key={t.id} onClick={() => { setSelected(t.id); setNotice(""); setReplyDraft(""); }} className="w-full rounded-3xl bg-white p-6 text-left transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5"><div className="flex items-center justify-between gap-2"><span className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink/70">{t.category}</span><span className="text-xs text-subtle">{date(t.updatedAt)}</span></div><h3 className="mt-3 break-words text-lg font-bold">{t.title}</h3><p className="mt-2 line-clamp-2 break-words text-sm leading-6 text-subtle">{t.posts[0]?.body || "本文はまだ投稿されていません。"}</p><div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-subtle"><span className="break-all">{t.posts[0]?.name || "投稿なし"}</span><span className="text-action">{Math.max(0, t.posts.length - 1)} 件の返信 →</span></div></button>)}</div>}</>}
        </section>
      </div>
    </div>
  </main>;
}
