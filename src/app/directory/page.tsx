"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businesses } from "@/lib/data";

const categories = [
  "All categories",
  ...Array.from(new Set(businesses.map((b) => b.category))),
];

export default function DirectoryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");

  const filtered = useMemo(() => {
    return businesses.filter(
      (b) =>
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.description.toLowerCase().includes(search.toLowerCase()) ||
        b.category.toLowerCase().includes(search.toLowerCase()) &&
          (category === "All categories" || b.category === category),
    );
  }, [search, category]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Business directory</h1>
            <p className="text-gray-600">
              Discover businesses and support local entrepreneurs
            </p>
          </div>
          <Button
            variant="outline"
            asChild
          >
            <Link href="/register">List your business</Link>
          </Button>
        </div>

        {/* Search & filters */}
        <div className="glass-card rounded-2xl p-6 mb-10 border border-gray-100 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search businesses, categories, locations..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-64 py-3.5 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-brand-500 outline-none pl-4 pr-4 text-sm"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm font-medium text-gray-600">
            {filtered.length} business{filtered.length !== 1 ? "es" : ""} found
          </span>
          <div className="h-px w-24 flex-1 bg-gray-200" />
        </div>

        {/* Business grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.length > 0 ? (
            filtered.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))
          ) : (
            <div className="col-span-full glass-card rounded-2xl p-16 text-center border border-gray-100">
              <Search className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                No businesses found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search or filters.
              </p>
              <Button variant="outline" className="text-brand-600 border-brand-200 hover:bg-brand-50" onClick={() => {
                setSearch("");
                setCategory("All categories");
              }}>
                Reset filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BusinessCard({ business }: { business: (typeof businesses)[number] }) {
  const gap = business.potentialScore - business.currentPerformance;
  return (
    <Link href={`/business/${business.id}`} className="block group">
      <div className="glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 border border-gray-100">
        <div className="h-40 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 mb-4 overflow-hidden relative group-hover:scale-105 transition-transform duration-300">
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-brand-600 uppercase tracking-wider shadow-sm">
            {business.category}
          </div>
          {gap > 30 && (
            <div className="absolute top-3 right-3 bg-amber-100/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-amber-700 uppercase tracking-wider shadow-sm">
              High potential
            </div>
          )}
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors">
          {business.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {business.description}
        </p>
        <div className="mb-4">
          <div className="flex items-center gap-1 text-sm text-gray-500 mb-1">
            <MapPin className="w-3 h-3" />
            <span>{business.location}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{business.rating}</span>
            <span className="ml-1">({business.reviews})</span>
          </div>
        </div>
        <div className="pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Performance</span>
            <span className="font-medium text-gray-900">{business.currentPerformance}/100</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
            <div
              className="h-1.5 rounded-full bg-brand-500"
              style={{ width: `${business.currentPerformance}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Potential</span>
            <span className="font-medium text-gray-900">{business.potentialScore}/100</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
