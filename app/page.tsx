import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  PlayCircle,
  Sparkles,
  Users,
  Languages,
  Award,
} from "lucide-react";

import { db } from "@/lib/db";
import { Logo } from "./(dashboard)/_components/logo";

export default async function LandingPage() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  // Fetch a few published courses for the "Featured" section
  const featured = await db.course.findMany({
    where: { isPublished: true },
    include: {
      category: true,
      chapters: { where: { isPublished: true }, select: { id: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-slate-800/70 bg-white/80 dark:bg-slate-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <Logo />
          <nav className="hidden md:flex items-center gap-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-indigo-600 transition">Features</a>
            <a href="#courses" className="hover:text-indigo-600 transition">Courses</a>
            <a href="#why" className="hover:text-indigo-600 transition">Why Hindai</a>
          </nav>
          <div className="flex items-center gap-x-2">
            <Link
              href="/sign-in"
              className="hidden sm:inline-flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 transition"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-x-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-sm font-semibold transition shadow-sm"
            >
              Get started
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-950 dark:to-purple-950/30" />
        <div className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-indigo-300/30 dark:bg-indigo-700/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-purple-300/30 dark:bg-purple-700/20 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-x-2 rounded-full bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            Made for Indian learners
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold tracking-tight">
            Learn anything,{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              in your language
            </span>
          </h1>
          <p className="mt-5 max-w-2xl mx-auto text-base md:text-lg text-slate-600 dark:text-slate-400">
            Hindai is a modern learning platform with courses from top
            instructors. Watch, practice, and grow — at your own pace, on any
            device.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-x-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 text-base font-semibold transition shadow-lg shadow-indigo-600/20"
            >
              Start learning free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-x-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-white dark:bg-slate-900 px-6 py-3 text-base font-semibold text-slate-700 dark:text-slate-200 transition"
            >
              <PlayCircle className="h-4 w-4" />
              I already have an account
            </Link>
          </div>

          {/* stats row */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { label: "Courses", value: "100+" },
              { label: "Students", value: "10K+" },
              { label: "Instructors", value: "50+" },
              { label: "Hours of content", value: "500+" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                  {s.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Everything you need to learn
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Beautiful courses, progress tracking, certificates — all in one
              place.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Expert-led courses",
                desc: "Curated content from instructors who actually built things.",
              },
              {
                icon: Languages,
                title: "Learn in your language",
                desc: "Hindi, English, regional — pick what works for you.",
              },
              {
                icon: GraduationCap,
                title: "Become an instructor",
                desc: "Teach what you know. Upload, publish, earn.",
              },
              {
                icon: PlayCircle,
                title: "Watch anywhere",
                desc: "Smooth video playback on mobile, tablet, or desktop.",
              },
              {
                icon: Award,
                title: "Track your progress",
                desc: "See completed chapters and pick up where you left off.",
              },
              {
                icon: Users,
                title: "Community",
                desc: "Join thousands of learners growing together.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:shadow-md hover:-translate-y-0.5 transition"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured courses */}
      {featured.length > 0 && (
        <section id="courses" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Featured courses
                </h2>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  Start with these popular picks.
                </p>
              </div>
              <Link
                href="/sign-in"
                className="inline-flex items-center gap-x-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                Browse all
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((c) => (
                <Link
                  key={c.id}
                  href="/sign-in"
                  className="group flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition"
                >
                  <div className="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    {c.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={c.imageUrl}
                        alt={c.title}
                        className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-400">
                        <BookOpen className="h-10 w-10" />
                      </div>
                    )}
                    {c.category && (
                      <span className="absolute top-2 left-2 rounded-full bg-white/90 dark:bg-slate-900/80 backdrop-blur px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                        {c.category.name}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col p-4 gap-y-2 flex-1">
                    <h3 className="text-base font-semibold line-clamp-2 min-h-[3rem] group-hover:text-indigo-600 transition">
                      {c.title}
                    </h3>
                    <div className="flex items-center gap-x-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <BookOpen className="h-3.5 w-3.5" />
                      {c.chapters.length}{" "}
                      {c.chapters.length === 1 ? "Chapter" : "Chapters"}
                    </div>
                    <div className="mt-auto pt-2 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                      {c.price && c.price > 0 ? `₹${c.price}` : "Free"}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why */}
      <section id="why" className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ready to start your journey?
          </h2>
          <p className="mt-3 text-white/90 text-base md:text-lg">
            Join Hindai today and unlock courses from the best instructors. It’s
            free to sign up.
          </p>
          <Link
            href="/sign-up"
            className="mt-8 inline-flex items-center gap-x-2 rounded-lg bg-white text-indigo-700 hover:bg-white/95 px-6 py-3 text-base font-semibold transition shadow-lg"
          >
            Create your free account
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Hindai. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
