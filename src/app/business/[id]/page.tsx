import Link from "next/link";
import { ArrowLeft, MapPin, Globe, Mail, Phone, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { businesses } from "@/lib/data";

export default function BusinessDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const business = businesses.find((b) => b.id === params.id);

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Business not found</h1>
          <Link href="/directory" className="text-brand-600 hover:text-brand-500">
            Go back to directory
          </Link>
        </div>
      </div>
    );
  }

  const gap = business.potentialScore - business.currentPerformance;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/directory"
          className="inline-flex items-center gap-2 text-brand-600 font-medium mb-6 hover:gap-3 transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to directory
        </Link>

        {/* Hero card */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gray-100 mb-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/3">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden shadow-lg relative">
                <div className="absolute inset-0 bg-brand-500/10" />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold text-brand-600 uppercase tracking-wider shadow-sm">
                  {business.category}
                </div>
              </div>
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{business.name}</h1>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{business.location}</span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{business.rating}</span>
                  <span className="text-sm text-gray-500 ml-1">({business.reviews} reviews)</span>
                </div>
                {business.establishedYear && (
                  <span className="text-sm text-gray-500">
                    Est. {business.establishedYear}
                  </span>
                )}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                {business.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {business.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {business.website && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={business.website} target="_blank" rel="noopener noreferrer">
                      <Globe className="w-4 h-4 mr-2" /> Visit website
                    </a>
                  </Button>
                )}
                {business.email && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={`mailto:${business.email}`}>
                      <Mail className="w-4 h-4 mr-2" /> Email
                    </a>
                  </Button>
                )}
                {business.phone && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={`tel:${business.phone}`}>
                      <Phone className="w-4 h-4 mr-2" /> Call
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Performance metrics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            title="Current performance"
            value={business.currentPerformance}
            max={100}
            color="bg-brand-500"
          />
          <MetricCard
            title="Potential score"
            value={business.potentialScore}
            max={100}
            color="bg-amber-500"
          />
          <MetricCard
            title="Growth gap"
            value={gap}
            max={100}
            color="bg-red-500"
            subtitle="The bigger the gap, the more room to grow"
          />
        </div>

        {/* Growth insights */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Growth insights</h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            This business has a potential score of <strong>{business.potentialScore}/100</strong>{" "}
            but is currently performing at <strong>{business.currentPerformance}/100</strong>.{" "}
            That means there's a <strong>{gap}-point gap</strong> — a significant
            opportunity to grow sales by improving online presence, marketing, and
            customer acquisition.
          </p>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Recommended actions</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-bold mt-0.5">
                1
              </span>
              <span>
                Claim and optimize the Google Business Profile to boost local
                discoverability.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-bold mt-0.5">
                2
              </span>
              <span>
                Build a simple, fast website and start collecting customer emails
                for promotions.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-bold mt-0.5">
                3
              </span>
              <span>
                Encourage happy customers to leave reviews and testimonials.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center text-xs font-bold mt-0.5">
                4
              </span>
              <span>
                Run small, targeted ads on Instagram or Facebook to test what
                resonates.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  max,
  color,
  subtitle,
}: {
  title: string;
  value: number;
  max: number;
  color: string;
  subtitle?: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <span className="text-lg font-bold text-gray-900">
          {value}/{max}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${color}`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
      {subtitle && (
        <p className="text-xs text-gray-500 mt-3">{subtitle}</p>
      )}
    </div>
  );
}
