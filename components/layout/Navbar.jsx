"use client";

import Link from "next/link";
import { useSession, signOut } from "../../lib/auth-client";
import { useState } from "react";
import { BookOpen, Menu, X, LogOut, User } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-base-100/95 backdrop-blur-md border-b border-base-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-neutral">
              Skill<span className="text-primary">Sphere</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-base-content/70 hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              href="/courses"
              className="text-sm font-medium text-base-content/70 hover:text-primary transition-colors"
            >
              Courses
            </Link>
            {session && (
              <Link
                href="/my-profile"
                className="text-sm font-medium text-base-content/70 hover:text-primary transition-colors"
              >
                My Profile
              </Link>
            )}
          </div>

          {/* Auth section */}
          <div className="hidden md:flex items-center gap-3">
            {isPending ? (
              <div className="w-8 h-8 rounded-full bg-base-300 animate-pulse" />
            ) : session ? (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="flex items-center gap-2 cursor-pointer">
                  {session.user.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name}
                      width={36}
                      height={36}
                      className="rounded-full object-cover ring-2 ring-primary/30"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-primary/30">
                      <span className="text-sm font-bold text-primary">
                        {session.user.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <span className="text-sm font-medium text-neutral hidden lg:block">
                    {session.user.name?.split(" ")[0]}
                  </span>
                </label>
                <ul
                  tabIndex={0}
                  className="dropdown-content z-[100] menu p-2 shadow-lg bg-base-100 rounded-2xl w-52 mt-2 border border-base-300"
                >
                  <li>
                    <Link href="/my-profile" className="flex items-center gap-2 rounded-xl">
                      <User className="w-4 h-4" />
                      My Profile
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-error rounded-xl"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-semibold text-base-content/70 hover:text-primary transition-colors px-4 py-2"
                >
                  Login
                </Link>
                <Link href="/register" className="btn-brand text-sm py-2 px-5 rounded-xl">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-base-200 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-base-300 space-y-2">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 text-sm font-medium hover:bg-base-200 rounded-xl transition-colors"
            >
              Home
            </Link>
            <Link
              href="/courses"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 text-sm font-medium hover:bg-base-200 rounded-xl transition-colors"
            >
              Courses
            </Link>
            {session ? (
              <>
                <Link
                  href="/my-profile"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-sm font-medium hover:bg-base-200 rounded-xl transition-colors"
                >
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm font-medium text-error hover:bg-error/10 rounded-xl transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2 px-4 pt-2">
                <Link href="/login" className="btn btn-outline btn-sm flex-1 rounded-xl">
                  Login
                </Link>
                <Link href="/register" className="btn btn-primary btn-sm flex-1 rounded-xl">
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
