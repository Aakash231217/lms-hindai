import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";

import { IconBadge } from "@/components/icon-badge";
import { formatPrice } from "@/lib/format";
import { CourseProgress } from "@/components/course-progress";

interface CourseCardProps {
  id: string;
  title: string;
  imageUrl: string;
  chaptersLength: number;
  price: number;
  progress: number | null;
  category: string;
};

export const CourseCard = ({
  id,
  title,
  imageUrl,
  chaptersLength,
  price,
  progress,
  category
}: CourseCardProps) => {
  return (
    <Link
      href={`/courses/${id}`}
      className="group flex flex-col h-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-lg hover:-translate-y-0.5 transition"
    >
      <div className="relative w-full aspect-video overflow-hidden">
        <Image
          fill
          className="object-cover group-hover:scale-105 transition duration-500"
          alt={title}
          src={imageUrl}
        />
        {category && (
          <span className="absolute top-2 left-2 rounded-full bg-white/90 dark:bg-slate-900/80 backdrop-blur px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
            {category}
          </span>
        )}
      </div>
      <div className="flex flex-col p-4 gap-y-2 flex-1">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition line-clamp-2 min-h-[3rem]">
          {title}
        </h3>
        <div className="flex items-center gap-x-1.5 text-xs text-slate-500 dark:text-slate-400">
          <IconBadge size="sm" icon={BookOpen} />
          <span>
            {chaptersLength} {chaptersLength === 1 ? "Chapter" : "Chapters"}
          </span>
        </div>
        <div className="mt-auto pt-2">
          {progress !== null ? (
            <CourseProgress
              variant={progress === 100 ? "success" : "default"}
              size="sm"
              value={progress}
            />
          ) : (
            <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
              {price === 0 ? "Free" : formatPrice(price)}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}