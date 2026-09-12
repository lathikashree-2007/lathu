import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search") || "";
    const location = searchParams.get("location") || "";
    const minRating = Number(searchParams.get("minRating") || 0);
    const maxFees = Number(searchParams.get("maxFees") || 0);

    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 6);

    const skip = (page - 1) * limit;

    const where = {
      AND: [
        search
          ? {
              OR: [
                {
                  name: {
                    contains: search,
                    mode: "insensitive" as const,
                  },
                },
                {
                  location: {
                    contains: search,
                    mode: "insensitive" as const,
                  },
                },
              ],
            }
          : {},

        location
          ? {
              location: {
                contains: location,
                mode: "insensitive" as const,
              },
            }
          : {},

        minRating > 0
          ? {
              rating: {
                gte: minRating,
              },
            }
          : {},

        maxFees > 0
          ? {
              fees: {
                lte: maxFees,
              },
            }
          : {},
      ],
    };

    const colleges = await prisma.college.findMany({
      where,
      include: {
        courses: true,
      },
      skip,
      take: limit,
      orderBy: {
        rating: "desc",
      },
    });

    const total = await prisma.college.count({
      where,
    });

    return NextResponse.json({
      colleges,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("COLLEGE API ERROR:", error);

    return NextResponse.json(
      {
        error: "Failed to fetch colleges",
      },
      { status: 500 }
    );
  }
}