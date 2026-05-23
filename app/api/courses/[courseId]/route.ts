import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: { courseId: string } }
) {
  try {
    const { userId } = await auth();
    const { courseId } = params;
    const body = await req.json();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { categoryName, ...values } = body as {
      categoryName?: string;
      [key: string]: unknown;
    };

    // If the form sent a free-text category name, find-or-create the Category
    // and map it to categoryId.
    if (typeof categoryName === "string" && categoryName.trim().length > 0) {
      const name = categoryName.trim();
      const existing = await db.category.findFirst({ where: { name } });
      const category =
        existing ?? (await db.category.create({ data: { name } }));
      (values as Record<string, unknown>).categoryId = category.id;
    }

    const course = await db.course.update({
      where: {
        id: courseId,
        userId,
      },
      data: {
        ...values,
      },
    });

    return NextResponse.json(course);
  } catch (error) {
    console.log("[COURSE_ID]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
