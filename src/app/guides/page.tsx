import Link from "next/link";
import { Play, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { guides } from "@/lib/data";

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Nav user={null} />
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Growth guides</h1>
            <p className="text-gray-600">
              Practical strategies to increase your sales
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/">Back home</Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.id}
              href={`/guides/${guide.id}`}
              className="block group"
            >
              <div className="glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                <div className="h-36 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 mb-5 overflow-hidden relative">
                  <div className="absolute inset-0 bg-brand-500/10" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-medium text-brand-600 uppercase tracking-wider">
                    {guide.category}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                  {guide.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {guide.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                    <Clock className="w-3 h-3" />
                    {guide.readTime}
                  </div>
                  <span className="text-xs font-medium text-brand-600 flex items-center gap-1">
                    Read guide <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
