import HeroSlider from "../components/home/HeroSlider";
import CourseCard from "../components/courses/CourseCard";
import courses from "../data/courses.json";
import Link from "next/link";
import {
  Lightbulb, Clock, Target, Trophy, Star, TrendingUp, Zap,
  BookOpen, Users, Award
} from "lucide-react";

// Sort by rating to get top 3 popular
const popularCourses = [...courses].sort((a, b) => b.rating - a.rating).slice(0, 3);
const trendingCourses = courses.filter((c) => c.trending);

const instructors = [
  {
    name: "John Doe",
    initials: "JD",
    specialty: "Full-Stack Development",
    courses: 3,
    rating: 4.8,
    students: 12400,
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Sarah Chen",
    initials: "SC",
    specialty: "Machine Learning & AI",
    courses: 4,
    rating: 4.9,
    students: 9800,
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Amira Hassan",
    initials: "AH",
    specialty: "UI/UX & Product Design",
    courses: 2,
    rating: 4.7,
    students: 7300,
    color: "bg-rose-100 text-rose-700",
  },
  {
    name: "Marcus Rivera",
    initials: "MR",
    specialty: "React & Next.js",
    courses: 5,
    rating: 4.8,
    students: 5600,
    color: "bg-emerald-100 text-emerald-700",
  },
];

const tips = [
  {
    icon: <Clock className="w-6 h-6 text-primary" />,
    title: "Study in Short Bursts",
    desc: "Use the Pomodoro Technique — 25 minutes of focused study followed by a 5-minute break to maximize retention.",
  },
  {
    icon: <Target className="w-6 h-6 text-secondary" />,
    title: "Set Clear Goals",
    desc: "Define what you want to achieve before each session. Specific, measurable goals lead to faster progress.",
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-accent" />,
    title: "Apply As You Learn",
    desc: "Build small projects while taking courses. Hands-on application solidifies concepts far better than passive reading.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <HeroSlider />

      {/* Stats bar */}
      <section className="bg-primary text-primary-content py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: <BookOpen className="w-5 h-5" />, val: "6+", label: "Expert Courses" },
            { icon: <Users className="w-5 h-5" />, val: "40K+", label: "Active Students" },
            { icon: <Award className="w-5 h-5" />, val: "4.8★", label: "Avg. Rating" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col sm:flex-row items-center justify-center gap-2">
              {s.icon}
              <div className="text-left">
                <p className="font-extrabold text-lg leading-none">{s.val}</p>
                <p className="text-xs text-primary-content/70">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Courses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            <Star className="w-4 h-4 fill-primary" />
            Top Rated
          </div>
          <h2 className="section-title">🔥 Popular Courses</h2>
          <p className="section-subtitle">Handpicked by our experts — the highest-rated courses on the platform</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/courses" className="btn-brand">
            View All Courses →
          </Link>
        </div>
      </section>

      {/* Learning Tips */}
      <section className="bg-base-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              <Lightbulb className="w-4 h-4" />
              Study Smarter
            </div>
            <h2 className="section-title">📌 Learning Tips</h2>
            <p className="section-subtitle">Science-backed techniques to help you learn faster and retain more</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tips.map((tip) => (
              <div
                key={tip.title}
                className="bg-base-100 rounded-2xl p-6 shadow-sm border border-base-300 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-base-200 rounded-xl flex items-center justify-center mb-4">
                  {tip.icon}
                </div>
                <h3 className="font-bold text-base text-neutral mb-2">{tip.title}</h3>
                <p className="text-sm text-base-content/60 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Instructors */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            <Trophy className="w-4 h-4" />
            Meet the Experts
          </div>
          <h2 className="section-title">🏆 Top Instructors</h2>
          <p className="section-subtitle">Learn from practitioners building the future of tech</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((ins) => (
            <div
              key={ins.name}
              className="bg-base-100 rounded-2xl p-6 shadow-sm border border-base-300 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-xl font-extrabold mb-4 ${ins.color}`}
              >
                {ins.initials}
              </div>
              <h3 className="font-bold text-neutral mb-0.5">{ins.name}</h3>
              <p className="text-xs text-base-content/50 mb-3">{ins.specialty}</p>
              <div className="flex justify-center gap-4 text-xs text-base-content/60">
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {ins.rating}
                </span>
                <span>{ins.students.toLocaleString()} students</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Courses — Extra section */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-4 backdrop-blur-sm">
              <TrendingUp className="w-4 h-4" />
              Hot Right Now
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">🔥 Trending Courses</h2>
            <p className="text-white/60 text-base">What thousands of learners are enrolling in right now</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingCourses.map((course) => (
              <div key={course.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:bg-white/15 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className="inline-flex items-center gap-1.5 bg-orange-500/20 text-orange-300 text-xs font-semibold px-3 py-1 rounded-full">
                    <Zap className="w-3 h-3" />
                    Trending
                  </div>
                  <div className="flex items-center gap-1 text-amber-300 text-sm font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    {course.rating}
                  </div>
                </div>
                <h3 className="font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                  {course.title}
                </h3>
                <p className="text-white/50 text-xs mb-4">by {course.instructor}</p>
                <Link
                  href={`/courses/${course.id}`}
                  className="inline-flex items-center text-sm font-semibold text-blue-300 hover:text-white transition-colors group-hover:gap-2 gap-1"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
