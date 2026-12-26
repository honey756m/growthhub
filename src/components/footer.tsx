import Link from "next/link";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold">
              G
            </div>
            <span className="font-bold text-lg tracking-tight text-brand-900">GrowthHub</span>
          </div>

          <div className="flex gap-6 text-sm text-gray-600">
            <Link href="/" className="hover:text-brand-600 transition-colors">
              Home
            </Link>
            <Link href="/guides" className="hover:text-brand-600 transition-colors">
              Guides
            </Link>
            <Link href="/directory" className="hover:text-brand-600 transition-colors">
              Directory
            </Link>
            <Link href="/tools" className="hover:text-brand-600 transition-colors">
              Tools
            </Link>
          </div>

          <p className="text-sm text-gray-500">
            &copy; {currentYear} GrowthHub. Helping entrepreneurs grow.
          </p>
        </div>
      </div>
    </footer>
  );
}
