"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, User, LogOut, Home, Play, Briefcase, TrendingUp, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/guides", label: "Guides", icon: Play },
  { href: "/directory", label: "Directory", icon: Briefcase },
  { href: "/tools", label: "Tools", icon: TrendingUp },
];

export function Nav({ user }: { user: User | null }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold shadow-lg shadow-brand-600/30">
              G
            </div>
            <span className="font-bold text-xl tracking-tight text-brand-900">GrowthHub</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">
              Dashboard
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <Button variant="ghost" size="sm" onClick={() => {}}>
                  <User className="w-4 h-4 mr-2" />
                  {user.name}
                </Button>
                <Button variant="outline" size="sm" onClick={() => {}}>
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">Sign in</Link>
                </Button>
                <Button asChild>
                  <Link href="/register">Get started</Link>
                </Button>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 text-gray-600 hover:text-brand-600"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/dashboard"
              className="block px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600"
            >
              Dashboard
            </Link>
            <div className="px-4 py-2">
              <Button variant="ghost" className="w-full justify-start" onClick={() => {}}>
                <User className="w-4 h-4 mr-2" /> Sign in
              </Button>
              <Button className="w-full mt-2" asChild>
                <Link href="/register">Get started</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

type User = {
  id: string;
  name: string;
  email: string;
};
