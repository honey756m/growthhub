"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Edit2,
  Trash2,
  Eye,
  Mail,
  MapPin,
  Globe,
  BarChart3,
  DollarSign,
  Users,
  Star,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { businesses } from "@/lib/data";

export default function DashboardPage() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const myListings = businesses.filter((b) => b.ownerId === user?.id);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">
              Manage your business listings and track your growth
            </p>
          </div>
          <Button onClick={() => setOpen(true)} className="flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add listing
          </Button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <StatCard
            title="Your listings"
            value={myListings.length}
            icon={Briefcase}
            color="bg-brand-50 text-brand-600"
          />
          <StatCard
            title="Total views"
            value={myListings.reduce((s, b) => s + (b.reviews || 0) * 100, 0)}
            icon={Eye}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Avg. rating"
            value={
              myListings.length > 0
                ? (
                  myListings.reduce((s, b) => s + (b.rating || 0), 0) /
                  myListings.length
                ).toFixed(1)
                : "—"
            }
            icon={Star}
            color="bg-amber-50 text-amber-600"
          />
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900">Your business listings</h2>
          {myListings.length === 0 && (
            <p className="text-gray-500">You haven&apos;t listed any businesses yet.</p>
          )}
        </div>

        {myListings.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center border border-dashed border-gray-200">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Briefcase className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No listings yet</h3>
            <p className="text-gray-600 mb-6">
              List your first business to make it discoverable to thousands of
              potential customers.
            </p>
            <Button onClick={() => setOpen(true)}>Add your first listing</Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myListings.map((business) => (
              <ListingCard
                key={business.id}
                business={business}
                onEdit={() => {
                  setEditingId(business.id);
                  setOpen(true);
                }}
                onDelete={() => {
                  if (
                    window.confirm(
                      `Are you sure you want to remove "${business.name}"?`,
                    )
                  ) {
                    // In a real app this would call an API
                    window.location.reload();
                  }
                }}
              />
            ))}
          </div>
        )}

        {/* Add/Edit Listing Modal */}
        <div
          className={`fixed inset-0 z-50 ${
            open ? "flex" : "hidden"
          } items-center justify-center p-4`}
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {editingId ? "Edit listing" : "Add new business"}
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Business name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
                  placeholder="e.g. Mountain Roast Coffee"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Description
                </label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
                  placeholder="Tell people about your business..."
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Category
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
                  >
                    <option>Food & Beverage</option>
                    <option>Handicrafts</option>
                    <option>Fashion</option>
                    <option>Florist</option>
                    <option>Bakery</option>
                    <option>Services</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
                    placeholder="City, State"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Website
                  </label>
                  <input
                    type="url"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
                    placeholder="https://example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
                    placeholder="hello@example.com"
                  />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <Button type="submit" className="flex-1">
                  {editingId ? "Save changes" : "Publish listing"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function Briefcase({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M11.049 2.927a.371.371 0 00-.457 0L9.333 4.36a.371.371 0 01-.457 0c-.23-.186-.29-.615-.122-.955l1.06-2.167c.16-.326.548-.326.748 0l1.06 2.167c.167.34.108.769-.122.955zM20.133 9.634a.371.371 0 00-.457 0l-2.076 1.691a.371.371 0 01-.457 0c-.23-.187-.29-.616-.122-.956l.69-1.724c.16-.4.54-.4.74 0l.69 1.724c.167.34.108.769-.122.956zM5.216 7.466a.371.371 0 00-.457 0L2.45 9.123a.371.371 0 01-.457 0c-.23-.186-.29-.615-.122-.955l1.537-3.143c.16-.327.547-.327.748 0l1.537 3.143c.167.34.108.769-.122.955zM12 18a.371.371 0 01-.371-.371V9.531a.371.371 0 01.371-.371c.204 0 .371.167.371.371v8.096c0 .204-.167.371-.371.371zM17.234 18.896a.371.371 0 01-.457 0c-.229-.187-.289-.616-.122-.955l1.724-.69c.16-.4.16-.846 0-1.246l-1.724-.69c-.229-.187-.289-.616-.122-.955c.161-.4.541-.4.748 0l2.076 1.691c.167.34.108.769-.122.956zM6.765 18.896a.371.371 0 01-.457 0c-.161-.4-.161-.846 0-1.246l2.076-1.691c.167-.34.548-.34.748 0l2.076 1.691c.167.34.108.769-.122.956c-.167.339-.548.339-.748 0l-1.724-.69c-.166-.4-.166-.846 0-1.246l1.724.69c.167.34.108.769-.122.956z"
      />
    </svg>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  return (
    <div className={`glass-card rounded-2xl p-6 border border-gray-100 ${color}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-sm text-gray-600">{title}</div>
    </div>
  );
}

interface ListingCardProps {
  business: (typeof businesses)[number];
  onEdit: () => void;
  onDelete: () => void;
}

function ListingCard({ business, onEdit, onDelete }: ListingCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 font-bold">
          {business.name.charAt(0)}
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="p-2 rounded-lg bg-white/50 hover:bg-brand-50 text-brand-600"
            title="Edit"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-2 rounded-lg bg-white/50 hover:bg-red-50 text-red-600"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{business.name}</h3>
      <p className="text-xs text-brand-600 font-medium mb-2">{business.category}</p>
      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {business.description}
      </p>
      <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-3 h-3" />
          <span>{business.location}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span>{business.rating}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Link
          href={`/business/${business.id}`}
          className="flex-1 py-2.5 rounded-xl border border-brand-200 text-brand-600 text-sm font-medium text-center hover:bg-brand-50 transition-colors"
        >
          View
        </Link>
        <button
          onClick={onEdit}
          className="flex-1 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-medium hover:bg-brand-500 transition-colors"
        >
          Edit
        </button>
      </div>
    </div>
  );
}
