import Link from "next/link";
import { Play, Eye } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { videos } from "@/lib/data";

export default function VideosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Nav user={null} />
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Video tutorials</h1>
          <p className="text-gray-600">
            Learn from real entrepreneurs and growth experts
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="glass-card rounded-2xl overflow-hidden border border-gray-100 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 text-brand-600 ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur px-2 py-1 rounded text-xs text-white">
                  {video.duration}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {video.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {video.views.toLocaleString()} views
                  </span>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-600 font-medium hover:text-brand-500"
                  >
                    Watch now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
