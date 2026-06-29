const skills = [
  { category: "フロントエンド", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"] },
  { category: "バックエンド", items: ["Node.js", "Python", "Go", "PostgreSQL", "Redis"] },
  { category: "インフラ / ツール", items: ["AWS", "GCP", "Docker", "GitHub Actions", "Terraform"] },
];

const timeline = [
  {
    year: "2023 – 現在",
    role: "シニアフルスタックエンジニア",
    company: "株式会社テックサンプル",
    desc: "大規模 SaaS プロダクトのアーキテクチャ設計とチームリードを担当。マイクロサービス移行を主導し、デプロイ頻度を週次から日次に改善。",
  },
  {
    year: "2020 – 2023",
    role: "フロントエンドエンジニア",
    company: "ウェブデザイン合同会社",
    desc: "React を用いたコンポーネントライブラリの構築と、複数クライアントの UI 開発を担当。",
  },
  {
    year: "2018 – 2020",
    role: "ジュニアエンジニア",
    company: "スタートアップ株式会社",
    desc: "フルスタック開発に携わり、PHP / Laravel から Node.js へのバックエンド移行プロジェクトに参加。",
  },
];

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      {/* Profile */}
      <section className="flex flex-col sm:flex-row gap-10 mb-20">
        {/* Avatar placeholder */}
        <div className="flex-shrink-0 flex items-start justify-center sm:justify-start">
          <div className="w-36 h-36 rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center text-5xl shadow-sm">
            👤
          </div>
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">山田 太郎</h1>
          <p className="text-indigo-600 font-medium mb-5">フルスタックエンジニア / 東京在住</p>
          <p className="text-gray-600 leading-relaxed mb-4">
            2018年よりウェブ開発に従事。フロントエンドからバックエンド、クラウドインフラまで幅広く対応できるフルスタックエンジニアです。
          </p>
          <p className="text-gray-600 leading-relaxed">
            オープンソースへの貢献や技術ブログの執筆も行っており、開発者コミュニティへの参加を大切にしています。
            趣味は登山と自作キーボード制作です。
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">スキル</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {skills.map(({ category, items }) => (
            <div key={category} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-4 text-sm uppercase tracking-wide">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-8">経歴</h2>
        <div className="relative pl-6 border-l-2 border-indigo-100 flex flex-col gap-10">
          {timeline.map(({ year, role, company, desc }) => (
            <div key={year} className="relative">
              <span className="absolute -left-[1.375rem] top-1 w-4 h-4 rounded-full bg-indigo-500 border-2 border-white shadow" />
              <p className="text-xs font-semibold text-indigo-500 mb-1 uppercase tracking-wide">{year}</p>
              <h3 className="font-bold text-gray-900">{role}</h3>
              <p className="text-sm text-gray-500 mb-2">{company}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
