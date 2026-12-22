import { prisma } from "../../../lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    
    const newOrder = await prisma.order.create({
      data: {
        items: JSON.stringify(body.items), // แปลง array เป็น string ถ้าใน DB เป็น text
        total: parseFloat(body.total),
        customer: body.customer || "Anonymous", // รับชื่อลูกค้า
      },
    });

    return NextResponse.json(newOrder);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}