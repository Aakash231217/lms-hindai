"use client";

import axios from "axios";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";

import { cn } from "@/lib/utils";
import { useConfettiStore } from "@/hooks/use-confetti-store";
import { getYouTubeEmbedUrl } from "@/lib/youtube";

interface VideoPlayerProps {
  videoUrl?: string | null;
  courseId: string;
  chapterId: string;
  nextChapterId?: string;
  isLocked: boolean;
  completeOnEnd: boolean;
  title: string;
  /** legacy prop kept for backward-compat, unused now */
  playbackId?: string | null;
}

export const VideoPlayer = ({
  videoUrl,
  courseId,
  chapterId,
  nextChapterId,
  isLocked,
  completeOnEnd,
  title,
}: VideoPlayerProps) => {
  const [isReady, setIsReady] = useState(false);
  const router = useRouter();
  const confetti = useConfettiStore();

  const embedUrl = getYouTubeEmbedUrl(videoUrl);

  const handleMarkComplete = async () => {
    try {
      if (!completeOnEnd) return;
      await axios.put(
        `/api/courses/${courseId}/chapters/${chapterId}/progress`,
        { isCompleted: true }
      );

      if (!nextChapterId) {
        confetti.onOpen();
      }

      toast.success("Progress updated");
      router.refresh();

      if (nextChapterId) {
        router.push(`/courses/${courseId}/chapters/${nextChapterId}`);
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="relative aspect-video">
      {!isReady && !isLocked && embedUrl && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-800 dark:bg-slate-200">
          <Loader2 className="h-8 w-8 animate-spin text-secondary" />
        </div>
      )}

      {isLocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-800 dark:bg-slate-200 flex-col gap-y-2 text-secondary">
          <Lock className="h-8 w-8" />
          <p className="text-sm">This chapter is locked</p>
        </div>
      )}

      {!isLocked && embedUrl && (
        <iframe
          title={title}
          className={cn(
            "absolute inset-0 w-full h-full rounded-md",
            !isReady && "opacity-0"
          )}
          src={embedUrl}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          onLoad={() => setIsReady(true)}
        />
      )}

      {!isLocked && !embedUrl && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-800 dark:bg-slate-200 text-secondary text-sm">
          No video available for this chapter.
        </div>
      )}

      {!isLocked && embedUrl && completeOnEnd && (
        <div className="absolute bottom-2 right-2">
          <button
            onClick={handleMarkComplete}
            className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-md shadow"
          >
            Mark as complete
          </button>
        </div>
      )}
    </div>
  );
};
