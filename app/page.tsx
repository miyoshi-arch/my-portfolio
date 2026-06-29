import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-28 sm:py-36 bg-gradient-to-b from-indigo-50 to-white">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold tracking-wide uppercase">
          Available for work
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 mb-4 leading-tight">
          山田 太郎
        </h1>
        <p className="text-xl sm:text-2xl font-medium text-indigo-600 mb-6">
          フルスタックエンジニア
        </p>
        <p className="max-w-xl text-gray-500 text-base sm:text-lg mb-10 leading-relaxed">
          モダンなウェブアプリケーションを設計・開発しています。
          ユーザー体験を大切にしながら、スケーラブルで保守性の高いコードを書くことを心がけています。
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/about"
            className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            About Me
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-medium hover:border-indigo-400 hover:text-indigo-600 transition-colors"
          >
            Contact
          </Link>
        </div>
      </section>

      {/* Feature cards */}
      <section className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-10 text-center">できること</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: "💻",
              title: "フロントエンド開発",
              desc: "React / Next.js を中心に、パフォーマンスとアクセシビリティを意識した UI を構築します。",
            },
            {
              icon: "⚙️",
              title: "バックエンド開発",
              desc: "Node.js / Python / Go を使ったスケーラブルな API・サーバーサイドシステムを設計・実装します。",
            },
            {
              icon: "☁️",
              title: "クラウド / インフラ",
              desc: "AWS・GCP を活用した CI/CD パイプラインの構築と、インフラのコード化（IaC）を行います。",
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="text-3xl mb-3">{icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
