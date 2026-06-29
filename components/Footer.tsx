export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm text-gray-500">
          &copy; {year} 山田 太郎. All rights reserved.
        </p>
        <p className="text-xs text-gray-400">Built with Next.js &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
