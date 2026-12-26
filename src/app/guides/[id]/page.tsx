import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { guides } from "@/lib/data";

export default function GuideDetailPage({ params }: { params: { id: string } }) {
  const guide = guides.find((g) => g.id === params.id);
  if (!guide) return notFound();

  return (
    <div className="min-h-screen bg-gray-50">
      <Nav user={null} />
      <main className="max-w-3xl mx-auto px-4 py-12">
        <Link
          href="/guides"
          className="inline-flex items-center gap-2 text-brand-600 font-medium mb-6 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to guides
        </Link>
        <article className="glass-card rounded-3xl p-8 sm:p-12 border border-gray-100">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-medium uppercase tracking-wider mb-3">
              {guide.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              {guide.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>{guide.author}</span>
              <span>·</span>
              <span>{guide.readTime} read</span>
            </div>
          </div>
          <div className="prose prose-gray max-w-none">
            {guide.content.split("\n").map((line, i) => {
              if (line.startsWith("# ")) {
                return (
                  <h2 key={i} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                    {line.replace("# ", "")}
                  </h2>
                );
              }
              if (line.startsWith("## ")) {
                return (
                  <h3 key={i} className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {line.replace("## ", "")}
                  </h3>
                );
              }
              if (line.trim() === "") {
                return <br key={i} />;
              }
              return (
                <p key={i} className="text-gray-700 leading-relaxed mb-4">
                  {line}
                </p>
              );
            })}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
