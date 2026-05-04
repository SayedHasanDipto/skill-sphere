"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { User, Mail, Pencil, LogOut, BookOpen, Star, Award } from "lucide-react";

export default function MyProfilePage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login?redirect=/my-profile");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!session) return null;

  const { user } = session;
  const initials = user.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-neutral mb-8">My Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1">
          <div className="bg-base-100 rounded-2xl border border-base-300 shadow-sm p-6 text-center">
            {user.image ? (
              <div className="relative w-24 h-24 mx-auto mb-4">
                <Image
                  src={user.image}
                  alt={user.name}
                  fill
                  className="rounded-2xl object-cover ring-4 ring-primary/20"
                />
              </div>
            ) : (
              <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 ring-4 ring-primary/20">
                <span className="text-2xl font-extrabold text-primary">{initials}</span>
              </div>
            )}

            <h2 className="text-xl font-bold text-neutral mb-0.5">{user.name}</h2>
            <p className="text-sm text-base-content/50 mb-6">{user.email}</p>

            <Link
              href="/my-profile/edit"
              className="btn btn-outline btn-sm w-full rounded-xl gap-2 mb-3"
            >
              <Pencil className="w-3.5 h-3.5" />
              Update Profile
            </Link>
            <button
              onClick={() => signOut().then(() => router.push("/"))}
              className="btn btn-error btn-outline btn-sm w-full rounded-xl gap-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* Info + Stats */}
        <div className="md:col-span-2 space-y-6">
          {/* Account info */}
          <div className="bg-base-100 rounded-2xl border border-base-300 shadow-sm p-6">
            <h3 className="font-bold text-neutral mb-4">Account Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-base-200 rounded-xl">
                <User className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-base-content/40 leading-none mb-0.5">Full Name</p>
                  <p className="text-sm font-semibold text-neutral">{user.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-base-200 rounded-xl">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <div>
                  <p className="text-xs text-base-content/40 leading-none mb-0.5">Email Address</p>
                  <p className="text-sm font-semibold text-neutral">{user.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Learning stats */}
          <div className="bg-base-100 rounded-2xl border border-base-300 shadow-sm p-6">
            <h3 className="font-bold text-neutral mb-4">Learning Overview</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: <BookOpen className="w-5 h-5 text-primary" />, value: "0", label: "Courses Enrolled", bg: "bg-primary/10" },
                { icon: <Star className="w-5 h-5 text-amber-500" />, value: "0", label: "Completed", bg: "bg-amber-50" },
                { icon: <Award className="w-5 h-5 text-accent" />, value: "0", label: "Certificates", bg: "bg-accent/10" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-base-200 rounded-xl">
                  <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                    {stat.icon}
                  </div>
                  <p className="text-xl font-extrabold text-neutral">{stat.value}</p>
                  <p className="text-xs text-base-content/50">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick action */}
          <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-lg mb-1">Ready to learn?</h3>
            <p className="text-white/70 text-sm mb-4">Explore our latest courses and expand your skill set.</p>
            <Link href="/courses" className="btn bg-white text-primary border-none btn-sm rounded-xl font-bold hover:bg-white/90">
              Browse Courses →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
