import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[70vh] px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-extrabold text-primary/20 mb-4 leading-none">404</div>
        <h1 className="text-3xl font-extrabold text-neutral mb-3">Page not found</h1>
        <p className="text-base-content/60 text-base mb-8">
          Oops! The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn btn-primary rounded-xl font-bold">
            Go Home
          </Link>
          <Link href="/courses" className="btn btn-outline rounded-xl font-bold">
            Browse Courses
          </Link>
        </div>
      </div>
    </div>
  );
}
