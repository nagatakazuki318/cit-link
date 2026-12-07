'use client';

export default function PreferencesSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-ink mb-1">環境設定・通知</h2>
        <p className="text-xs text-subtle mb-6">アプリの通知や表示に関する設定を行います。</p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-mist rounded-xl">
          <div>
            <h3 className="text-sm font-medium text-ink">メール通知</h3>
            <p className="text-xs text-subtle">新しい返信やイベントの案内を受け取る</p>
          </div>
          <input type="checkbox" defaultChecked className="w-4 h-4 accent-action" />
        </div>

        <div className="flex items-center justify-between p-4 bg-mist rounded-xl">
          <div>
            <h3 className="text-sm font-medium text-ink">ダークモード（予定）</h3>
            <p className="text-xs text-subtle">夜間に見やすいダークテーマに切り替える</p>
          </div>
          <input type="checkbox" className="w-4 h-4 accent-action" />
        </div>
      </div>
    </div>
  );
}