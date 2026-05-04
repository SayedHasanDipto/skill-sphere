"use client";

import { useState, useMemo } from "react";
import CourseCard from "../../components/courses/CourseCard";
import courses from "../../data/courses.json";
import { Search, SlidersHorizontal } from "lucide-react";

const categories = ["All", ...new Set(courses.map((c) => c.category))];
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  const filtered = useMemo(() => {
    return courses.filter((course) => {
      const matchQuery = course.title.toLowerCase().includes(query.toLowerCase());
      const matchCat = category === "All" || course.category === category;
      const matchLevel = level === "All" || course.level === level;
      return matchQuery && matchCat && matchLevel;
    });
  }, [query, category, level]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-neutral mb-2">All Courses</h1>
        <p className="text-base-content/60">
          Explore {courses.length} expert-crafted courses to level up your skills
        </p>
      </div>

      {/* Search & Filters */}
      <div className="bg-base-100 rounded-2xl border border-base-300 p-5 mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
            <input
              type="text"
              placeholder="Search by course title..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input input-bordered w-full pl-10 rounded-xl focus:outline-none focus:border-primary"
            />
          </div>

          {/* Category filter */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-base-content/40 shrink-0" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select select-bordered rounded-xl focus:outline-none focus:border-primary"
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Level filter */}
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="select select-bordered rounded-xl focus:outline-none focus:border-primary"
          >
            {levels.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-base-content/50 mb-6">
        Showing <span className="font-semibold text-neutral">{filtered.length}</span> course
        {filtered.length !== 1 ? "s" : ""}
        {query && (
          <>
            {" "}
            for &quot;<span className="text-primary font-semibold">{query}</span>&quot;
          </>
        )}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-neutral mb-2">No courses found</h3>
          <p className="text-base-content/50">Try a different search term or clear the filters.</p>
          <button
            onClick={() => { setQuery(""); setCategory("All"); setLevel("All"); }}
            className="mt-6 btn btn-primary rounded-xl"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
