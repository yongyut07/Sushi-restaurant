import { prisma } from "../../../lib/prisma"; 
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const foods = await prisma.food.findMany({
      orderBy: {
        id: 'asc' // เรียงจาก id น้อยไปมาก
      }
    });
    return NextResponse.json(foods);
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Connect Database Failed" }, { status: 500 });
  }
}