import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const discussions = await prisma.discussion.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      discussions,
    });
  } catch (error) {
    console.error("GET DISCUSSIONS ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch discussions" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const question = body.question?.trim();
    const userName = body.userName?.trim();

    if (!question || !userName) {
      return NextResponse.json(
        { error: "Question and user name are required" },
        { status: 400 }
      );
    }

    const discussion = await prisma.discussion.create({
      data: {
        question,
        userName,
      },
    });

    return NextResponse.json(
      {
        message: "Question posted successfully",
        discussion,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST DISCUSSION ERROR:", error);

    return NextResponse.json(
      { error: "Failed to post question" },
      { status: 500 }
    );
  }
}