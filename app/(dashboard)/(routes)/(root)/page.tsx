import Link from "next/link";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { CheckCircle, Clock, Compass, Sparkles } from "lucide-react";

import { getDashboardCourses } from "@/actions/get-dashboard-courses";
import { CoursesList } from "@/components/courses-list";

import { InfoCard } from "./_components/info-card";

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/sign-in");
  }

  const user = await currentUser();
  const firstName = user?.firstName || user?.username || "there";

  const { completedCourses, coursesInProgress } = await getDashboardCourses(
    userId
  );

  const allCourses = [...coursesInProgress, ...completedCourses];

  return (
    <div className="p-6 space-y-6">
      {/* Hero banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6 md:p-10 text-white shadow-lg">
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-x-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            Welcome back
          </div>
          <h1 className="mt-3 text-2xl md:text-4xl font-bold tracking-tight">
            Hi {firstName}, ready to level up?
          </h1>
          <p className="mt-2 max-w-2xl text-sm md:text-base text-white/90">
            Pick up where you left off, or browse the catalog to learn something
            new today.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/search"
              className="inline-flex items-center gap-x-2 rounded-lg bg-white text-indigo-700 px-4 py-2 text-sm font-semibold hover:bg-white/90 transition shadow-sm"
            >
              <Compass className="h-4 w-4" />
              Browse courses
            </Link>
            <Link
              href="/teacher/courses"
              className="inline-flex items-center gap-x-2 rounded-lg bg-white/15 hover:bg-white/25 px-4 py-2 text-sm font-semibold transition"
            >
              Teacher panel
            </Link>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InfoCard
          icon={Clock}
          label="In Progress"
          numberOfItems={coursesInProgress.length}
        />
        <InfoCard
          icon={CheckCircle}
          label="Completed"
          numberOfItems={completedCourses.length}
          variant="success"
        />
      </div>

      {/* My courses */}
      <div>
        <h2 className="text-lg font-semibold mb-3 text-slate-800 dark:text-slate-100">
          Your courses
        </h2>
        {allCourses.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              You haven&apos;t enrolled in any course yet.
            </p>
            <Link
              href="/search"
              className="mt-3 inline-flex items-center gap-x-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              <Compass className="h-4 w-4" />
              Find your first course
            </Link>
          </div>
        ) : (
          <CoursesList items={allCourses} />
        )}
      </div>
    </div>
  );
}

