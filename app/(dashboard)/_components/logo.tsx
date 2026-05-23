import Link from "next/link";
import { GraduationCap } from "lucide-react";

export const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-x-2 px-2 py-1 group"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 shadow-sm group-hover:scale-105 transition">
        <GraduationCap className="h-5 w-5 text-white" strokeWidth={2.5} />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
          SkillForge
        </span>
        <span className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Learn · Build · Grow
        </span>
      </div>
    </Link>
  );
};
