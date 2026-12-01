import React from 'react';

interface LinkItem {
  title: string;
  description: string;
  url: string;
  badge?: string;
}

interface CategorySection {
  category: string;
  items: LinkItem[];
}

const linkData: CategorySection[] = [
  {
    category: "Portals & Systems",
    items: [
      {
        title: "大学公式ポータル (CIT Portal)",
        description: "時間割、休講情報、成績確認のハブ。",
        url: "https://www.it-chiba.ac.jp/",
        badge: "Essential",
      },
      {
        title: "Webシラバス",
        description: "講義内容、担当教員、評価基準の検索。",
        url: "https://www.it-chiba.ac.jp/",
      },
      {
        title: "LMS (授業支援システム)",
        description: "課題提出・教材ダウンロード・小テスト。",
        url: "https://www.it-chiba.ac.jp/",
      },
    ],
  },
  {
    category: "Campus Life",
    items: [
      {
        title: "図書館・蔵書検索 (OPAC)",
        description: "学内図書館の本の検索と貸出状況の確認。",
        url: "https://www.it-chiba.ac.jp/",
      },
      {
        title: "学生支援課・各種申請",
        description: "奨学金、証明書発行、通学定期等の手続き。",
        url: "https://www.it-chiba.ac.jp/",
      },
      {
        title: "バスダイヤ表",
        description: "新習志野、津田沼間をつなぐバスのダイヤ表",
        url: "https://kmsk.is.it-chiba.ac.jp/portal/whole/gakubu/bus_schedule.pdf"
      },
      {
        title: "CITサービス",
        description: "学食のメニューや購買の営業時間",
        url: "https://www.cit-s.com/"
      },
    ],
  },
  {
    category: "Career",
    items: [
      {
        title: "キャリアセンター",
        description: "学内求人、面談予約、インターンシップ情報。",
        url: "https://www.it-chiba.ac.jp/",
        badge: "Career",
      },
    ],
  },
];

export default function LinksPage() {
  return (
    <main className="min-h-screen bg-mist text-ink py-12 px-5 md:py-20">
      <div className="max-w-2xl mx-auto">
        
        {/* Apple風ヘッダー */}
        <div className="text-center mb-16">
          <h1 className="headline text-5xl md:text-6xl mb-4">
            リンク集。
          </h1>
          <p className="text-subtle text-xl leading-relaxed max-w-md mx-auto">
            学内インフラと、キャンパスライフをスムーズにするためのリンク集。
          </p>
        </div>

        {/* カテゴリごとのリスト */}
        <div className="space-y-12">
          {linkData.map((section, index) => (
            <section key={index}>
              <h2 className="text-sm font-semibold text-subtle mb-3 px-5">
                {section.category}
              </h2>
              
              <div className="bg-white rounded-3xl overflow-hidden divide-y divide-black/5">
                {section.items.map((item, itemIdx) => (
                  <a
                    key={itemIdx}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block px-6 py-5 transition-all duration-200 hover:bg-mist/70"
                  >
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[17px] font-medium text-ink group-hover:text-action transition-colors">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span className="text-[10px] font-medium uppercase tracking-wider bg-action/10 text-action px-2 py-0.5 rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-subtle font-normal">
                          {item.description}
                        </p>
                      </div>

                      <div className="text-black/20 group-hover:text-action group-hover:translate-x-0.5 transition-all pl-4">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>

      </div>
    </main>
  );
}