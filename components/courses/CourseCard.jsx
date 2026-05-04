import Image from "next/image";
import Link from "next/link";
import { Star, Clock, Users } from "lucide-react";

export default function CourseCard({ course }) {
  const { id, title, instructor, instructorAvatar, duration, rating, level, image, students, category } = course;

  const levelClass = {
    Beginner: "badge-beginner",
    Intermediate: "badge-intermediate",
    Advanced: "badge-advanced",
  }[level] || "badge-beginner";

  return (
    <div className="card-course group flex flex-col">
      {/* Thumbnail */}
      <div className="relative overflow-hidden aspect-video">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className={levelClass}>{level}</span>
        </div>
        <div className="absolute top-3 right-3 bg-base-100/90 backdrop-blur-sm rounded-lg px-2 py-1">
          <span className="text-xs font-semibold text-neutral">{category}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-bold text-base text-neutral mb-2 line-clamp-2 group-hover:text-primary transition-colors leading-snug">
          {title}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-xs font-bold text-primary">{instructorAvatar}</span>
          </div>
          <span className="text-xs text-base-content/60">{instructor}</span>
        </div>

        <div className="flex items-center gap-3 mb-4 text-xs text-base-content/50">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {duration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {students?.toLocaleString()} students
          </span>
        </div>

        <div className="flex items-center gap-1 mb-4 mt-auto">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-bold text-neutral">{rating}</span>
          <span className="text-xs text-base-content/40">rating</span>
        </div>

        <Link
          href={`/courses/${id}`}
          className="btn btn-primary btn-sm w-full rounded-xl font-semibold"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
