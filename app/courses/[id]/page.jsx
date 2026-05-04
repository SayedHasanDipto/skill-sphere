"use client";

import { useSession } from "../../../lib/auth-client";
import { useRouter, useParams } from "next/navigation";
import { useEffect } from "react";
import courses from "../../../data/courses.json";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, Users, CheckCircle, BookOpen, ArrowLeft, Lock } from "lucide-react";

export default function CourseDetailPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const { id } = useParams();

  const course = courses.find((c) => c.id === parseInt(id));

  useEffect(() => {
    if (!isPending && !session) {
      router.push(`/login?redirect=/courses/${id}`);
    }
  }, [session, isPending, id, router]);

  // Loading state
  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary" />
          <p className="mt-4 text-base-content/50 text-sm">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Lock className="w-12 h-12 text-base-content/30 mx-auto mb-4" />
          <p className="text-base-content/50">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-neutral mb-2">Course not found</h2>
          <Link href="/courses" className="btn btn-primary rounded-xl mt-4">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const levelClass = {
    Beginner: "badge-beginner",
    Intermediate: "badge-intermediate",
    Advanced: "badge-advanced",
  }[course.level];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back link */}
      <Link
        href="/courses"
        className="inline-flex items-center gap-2 text-sm text-base-content/60 hover:text-primary transition-colors mb-8 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Hero image */}
          <div className="relative rounded-2xl overflow-hidden aspect-video shadow-lg">
            <Image src={course.image} alt={course.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Details */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={levelClass}>{course.level}</span>
              <span className="inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-base-300 text-base-content/60">
                {course.category}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-neutral mb-4 leading-tight">{course.title}</h1>
            <p className="text-base-content/70 text-base leading-relaxed mb-6">{course.description}</p>

            <div className="flex flex-wrap gap-6 text-sm text-base-content/60 mb-6">
              <span className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <strong className="text-neutral">{course.rating}</strong> rating
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <strong className="text-neutral">{course.students?.toLocaleString()}</strong> students
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <strong className="text-neutral">{course.duration}</strong>
              </span>
            </div>

            <div className="flex items-center gap-3 p-4 bg-base-200 rounded-xl">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary">
                {course.instructorAvatar}
              </div>
              <div>
                <p className="text-xs text-base-content/40">Instructor</p>
                <p className="font-semibold text-neutral">{course.instructor}</p>
              </div>
            </div>
          </div>

          {/* Curriculum */}
          <div>
            <h2 className="text-xl font-bold text-neutral mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Course Curriculum
            </h2>
            <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden shadow-sm">
              {course.curriculum?.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 border-b border-base-300 last:border-b-0 hover:bg-base-50 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                    {i + 1}
                  </div>
                  <CheckCircle className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-sm text-base-content">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-base-100 rounded-2xl border border-base-300 shadow-sm p-6 sticky top-24">
            <div className="text-3xl font-extrabold text-neutral mb-1">
              ${course.price}
            </div>
            <p className="text-xs text-base-content/40 mb-6">One-time purchase · Lifetime access</p>

            <button className="btn btn-primary w-full rounded-xl font-bold mb-3">
              Enroll Now
            </button>
            <button className="btn btn-outline w-full rounded-xl mb-6">
              Add to Wishlist
            </button>

            <div className="space-y-3 text-sm text-base-content/60">
              {[
                ["Duration", course.duration],
                ["Level", course.level],
                ["Students", course.students?.toLocaleString()],
                ["Rating", `${course.rating} / 5.0`],
                ["Lessons", course.curriculum?.length + " modules"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between">
                  <span>{label}</span>
                  <span className="font-semibold text-neutral">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
