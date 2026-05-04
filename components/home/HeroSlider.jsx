"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import Link from "next/link";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    heading: "Upgrade Your Skills Today 🚀",
    sub: "Learn from industry experts and land your dream job",
    cta: "Browse Courses",
    href: "/courses",
    bg: "from-slate-900 via-blue-900 to-indigo-900",
    accent: "text-blue-300",
  },
  {
    id: 2,
    heading: "Learn from the Best in the Industry",
    sub: "Over 6 expert-crafted courses to accelerate your career",
    cta: "Start Learning",
    href: "/courses",
    bg: "from-slate-900 via-violet-900 to-purple-900",
    accent: "text-purple-300",
  },
  {
    id: 3,
    heading: "Build Real-World Skills That Matter",
    sub: "Hands-on projects, mentorship, and a global community",
    cta: "Join Now",
    href: "/register",
    bg: "from-slate-900 via-emerald-900 to-teal-900",
    accent: "text-emerald-300",
  },
];

export default function HeroSlider() {
  return (
    <section className="hero-swiper">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-[480px] md:h-[560px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className={`w-full h-full bg-gradient-to-br ${slide.bg} flex items-center justify-center relative overflow-hidden`}
            >
              {/* Decorative circles */}
              <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
              <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-white/5 blur-2xl" />

              <div className="relative z-10 text-center px-6 max-w-3xl">
                <p className={`text-sm font-semibold tracking-widest uppercase mb-4 ${slide.accent}`}>
                  SkillSphere Learning Platform
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                  {slide.heading}
                </h1>
                <p className="text-lg text-white/70 mb-8 max-w-xl mx-auto">{slide.sub}</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href={slide.href}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-[0.98] shadow-lg shadow-primary/30"
                  >
                    {slide.cta}
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-all backdrop-blur-sm"
                  >
                    Join for Free
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
