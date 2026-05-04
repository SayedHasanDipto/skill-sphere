import Link from "next/link";
import { BookOpen, Twitter, Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Skill<span className="text-primary">Sphere</span>
              </span>
            </div>
            <p className="text-neutral-content/60 text-sm leading-relaxed mb-4">
              Empowering learners worldwide with expert-led courses and a community that grows
              together.
            </p>
            <div className="flex gap-3">
              <a
                href="https://x.com/devsayedhasan"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/SayedHasanDipto"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sayedhasandipto/"
                className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Courses", "Login", "Register"].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-sm text-neutral-content/60 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-white mb-4">Categories</h4>
            <ul className="space-y-2">
              {["Development", "Design", "Data Science", "Security", "Cloud"].map((cat) => (
                <li key={cat}>
                  <Link
                    href="/courses"
                    className="text-sm text-neutral-content/60 hover:text-primary transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-neutral-content/60">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                dev.sayedhasan@gmail.com
              </li>
              <li className="flex items-center gap-2 text-sm text-neutral-content/60">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                +880 01940 863413
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-content/60">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                Jamalpur, Mymenshing, Bangladesh
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-content/40">
            © {new Date().getFullYear()} SkillSphere. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-neutral-content/40 hover:text-primary transition-colors">
              Terms & Conditions
            </a>
            <a href="#" className="text-xs text-neutral-content/40 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-neutral-content/40 hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
