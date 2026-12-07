'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  // サーバー描画時は false、クライアントでは true（ハイドレーションのズレを防ぐ）
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isAuthPage = pathname === '/login' || pathname === '/login/callback';

  // クライアントサイドでマウントされた後に認証チェックを行うことで、SSRの不一致（ハイドレーションエラー）を防ぐ
  useEffect(() => {
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user && !isAuthPage) {
        router.push('/login');
      }
    }

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session && !isAuthPage) {
        router.push('/login');
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [pathname, isAuthPage, router]);

  // ログインページは誰でも見られるので、サーバー側でも中身をそのまま描画する
  // （検索エンジンがページ内容を読み取れるようにするため）
  if (isAuthPage) {
    return <div className="flex-grow">{children}</div>;
  }

  // それ以外のページは、マウント前は最低限のHTMLだけを返す
  if (!isMounted) {
    return (
      <div className="flex-grow flex items-center justify-center text-sm text-zinc-400">
        読み込み中...
      </div>
    );
  }

  return (
    <>
      <Header />
      <div className="flex-grow">{children}</div>
      <Footer />
    </>
  );
}
