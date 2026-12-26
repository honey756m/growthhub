"use client";

import Link from "next/link";
import { ArrowRight, Play, TrendingUp, Mail, MapPin, Star, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { businesses, guides, videos, tools } from "@/lib/data";

export default function HomePage() {
  const featured = businesses.filter((b) => b.isFeatured);
  const underperforming = businesses.filter(
    (b) => b.potentialScore - b.currentPerformance > 30,
  );

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Nav user={null} />

      <main className="relative overflow-hidden">
        {/* Hero Section */}
        <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-32 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center lg:text-left lg:max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-sm font-medium mb-6 border border-brand-100"
              >
                <TrendingUp className="w-4 h-4" /> Helping businesses grow
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight text-balance mb-6"
              >
                Grow your business.{" "}
                <span className="text-brand-600">Reach more customers.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed"
              >
                Get practical sales guides, list your business in our public
                directory, and discover underperforming businesses with hidden
                potential — all in one place.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button size="lg" asChild>
                  <Link href="/register">List your business</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/directory">Explore directory</Link>
                </Button>
              </motion.div>
            </div>

            <div className="mt-12 lg:mt-20 lg:absolute lg:right-0 lg:top-20 lg:w-1/2 hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-100 to-brand-50 rounded-3xl blur-3xl" />
                <div className="relative rounded-3xl overflow-hidden border border-brand-200 shadow-2xl bg-white/80 backdrop-blur-md">
                  <div className="grid grid-cols-2 gap-4 p-6">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-32 rounded-2xl bg-gray-100 overflow-hidden relative group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/40 to-transparent" />
                        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-brand-600/20" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="border-y border-gray-100 bg-white/50 py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg shadow-sm border border-gray-100">
                  <ShieldCheck className="w-5 h-5 text-brand-500" />
                  <span className="text-sm font-medium text-gray-600">Trusted by {i}0K+ entrepreneurs</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guides Section */}
        <section className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Growth guides</h2>
                <p className="text-gray-600">Practical strategies to increase your sales</p>
              </div>
              <Link href="/guides" className="text-brand-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {guides.map((guide) => (
                <Link
                  key={guide.id}
                  href={`/guides/${guide.id}`}
                  className="block group"
                >
                  <div className="glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 border border-gray-100">
                    <div className="h-32 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 mb-5 overflow-hidden relative">
                      <div className="absolute inset-0 bg-brand-500/10" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-medium text-brand-600 uppercase tracking-wider">
                        {guide.category}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                      {guide.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{guide.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                        <Play className="w-3 h-3" />
                        {guide.readTime}
                      </div>
                      <span className="text-xs font-medium text-brand-600">Read guide</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Businesses */}
        <section className="py-24 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured businesses</h2>
                <p className="text-gray-600">Discover and support local businesses</p>
              </div>
              <Link href="/directory" className="text-brand-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Browse all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((business) => (
                <Link
                  key={business.id}
                  href={`/business/${business.id}`}
                  className="block"
                >
                  <div className="glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 border border-gray-100 group">
                    <div className="h-32 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 mb-4 overflow-hidden relative">
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-[10px] font-bold text-brand-600 uppercase tracking-wider shadow-sm">
                        Featured
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors">
                      {business.name}
                    </h3>
                    <p className="text-xs text-brand-600 font-medium mb-2">{business.category}</p>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{business.rating}</span>
                      <span className="text-xs text-gray-400 ml-1">({business.reviews})</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-2">{business.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Underperforming Businesses */}
        <section className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-12">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Businesses with hidden potential</h2>
                <p className="text-gray-600 max-w-xl">
                  These businesses have great products but aren't reaching their
                  full potential online. Discover them and help them grow.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {underperforming.map((business) => {
                const gap = business.potentialScore - business.currentPerformance;
                return (
                  <Link
                    key={business.id}
                    href={`/business/${business.id}`}
                    className="block group"
                  >
                    <div className="glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 border border-gray-100 group">
                      <div className="h-32 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 mb-4 overflow-hidden relative border border-amber-200">
                        <div className="absolute top-3 right-3 bg-amber-100/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-amber-700 uppercase tracking-wider shadow-sm">
                          Growth potential
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors">
                        {business.name}
                      </h3>
                      <p className="text-xs text-brand-600 font-medium mb-2">{business.category}</p>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">{business.description}</p>
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                          <span>Current performance</span>
                          <span className="font-medium text-gray-900">{business.currentPerformance}/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-brand-500"
                            style={{ width: `${business.currentPerformance}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Potential score</span>
                          <span className="font-medium text-gray-900">{business.potentialScore}/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-amber-500"
                            style={{ width: `${business.potentialScore}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                        <MapPin className="w-3 h-3" />
                        <span>{business.location}</span>
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <Button variant="outline" size="sm" className="w-full text-brand-600 border-brand-200 hover:bg-amber-50 hover:border-amber-200" asChild>
                          <Link href={`/business/${business.id}`}>View profile</Link>
                        </Button>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 sm:p-12 text-center border border-brand-100 shadow-2xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to grow your business?</h2>
            <p className="text-gray-600 mb-8 text-lg">
              List your business in our directory and start reaching more customers today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/register">List your business</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/guides">Explore guides</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
