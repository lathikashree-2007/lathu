import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const exam = searchParams.get("exam") || "";
    const rank = Number(searchParams.get("rank") || 0);

    if (!exam || !rank || rank <= 0) {
      return NextResponse.json(
        { error: "Exam and valid rank are required" },
        { status: 400 }
      );
    }

    const colleges = await prisma.college.findMany({
      orderBy: {
        rating: "desc",
      },
    });

    let recommendedColleges = [];

    if (exam.toLowerCase() === "jee main") {
      if (rank <= 5000) {
        recommendedColleges = colleges.filter(
          (college) =>
            college.name.startsWith("IIT") ||
            college.name.startsWith("NIT")
        );
      } else if (rank <= 15000) {
        recommendedColleges = colleges.filter(
          (college) => college.name.startsWith("NIT")
        );
      } else {
        recommendedColleges = colleges.filter(
          (college) => college.name.startsWith("NIT")
        );
      }
    } else if (exam.toLowerCase() === "jee advanced") {
      recommendedColleges = colleges.filter((college) =>
        college.name.startsWith("IIT")
      );
    } else {
      recommendedColleges = colleges.slice(0, 5);
    }

    return NextResponse.json({
      exam,
      rank,
      recommendations: recommendedColleges.slice(0, 5),
    });
  } catch (error) {
    console.error("PREDICTOR API ERROR:", error);

    return NextResponse.json(
      { error: "Failed to generate recommendations" },
      { status: 500 }
    );
  }
}