import { db } from "@/lib/db";
import { SafeProfile } from "@/types";
import { auth, currentUser } from "@clerk/nextjs/server";

export default async function getSafeProfile() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return null;
    }

    // Try to find existing profile
    let currentProfile = await db.profile.findUnique({
      where: { userId },
      select: {
        id: true,
        userId: true,
        name: true,
        imageUrl: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    // Auto-create profile on first login (no webhook needed)
    if (!currentProfile) {
      const user = await currentUser();
      if (!user) return null;

      currentProfile = await db.profile.create({
        data: {
          userId,
          name:
            `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() ||
            user.username ||
            "User",
          imageUrl: user.imageUrl ?? null,
          email: user.emailAddresses[0]?.emailAddress ?? "",
        },
        select: {
          id: true,
          userId: true,
          name: true,
          imageUrl: true,
          email: true,
          role: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    }

    const safeProfile: SafeProfile = {
      ...currentProfile,
      createdAt: currentProfile.createdAt.toISOString(),
      updatedAt: currentProfile.updatedAt.toISOString(),
    };

    return safeProfile;
  } catch (error: any) {
    console.error("[GET_SAFE_PROFILE]", error);
    return null;
  }
}

