import { NextResponse } from "next/server";
import { transformLayout } from "@/lib/transformLayout";

export async function POST(req: Request) {
  const body = await req.json();

  const updated = transformLayout(
    body.layout,
    body.message
  );

  return NextResponse.json(updated);
}