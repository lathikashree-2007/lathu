import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "college-discovery-secret"
    ) as {
      userId: number;
    };

    const body = await request.json();
    const collegeId = Number(body.collegeId);

    if (!collegeId || isNaN(collegeId)) {
      return NextResponse.json(
        { error: "Valid college ID is required" },
        { status: 400 }
      );
    }

    const college = await prisma.college.findUnique({
      where: { id: collegeId },
    });

    if (!college) {
      return NextResponse.json(
        { error: "College not found" },
        { status: 404 }
      );
    }

    const existingSaved = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId: decoded.userId,
          collegeId,
        },
      },
    });

    if (existingSaved) {
      return NextResponse.json(
        { error: "College already saved" },
        { status: 409 }
      );
    }

    const savedCollege = await prisma.savedCollege.create({
      data: {
        userId: decoded.userId,
        collegeId,
      },
    });

    return NextResponse.json(
      {
        message: "College saved successfully",
        savedCollege,
      },
      { status: 201 }
    );
  } 
  catch (error) {
    console.error("SAVE COLLEGE ERROR:", error);

    return NextResponse.json(
      { error: "Invalid or expired token" },
      { status: 401 }
    );
  }
}
export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "college-discovery-secret"
    ) as {
      userId: number;
    };

    const savedColleges = await prisma.savedCollege.findMany({
      where: {
        userId: decoded.userId,
      },
      include: {
        college: {
          include: {
            courses: true,
          },
        },
      },
    });

    return NextResponse.json({
      savedColleges,
    });
  } catch (error) {
    console.error("GET SAVED COLLEGES ERROR:", error);

    return NextResponse.json(
      { error: "Invalid or expired token" },
      { status: 401 }
    );
  }
}