import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const posts = await Post.find();
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const newPost = await Post.create(body);
  return NextResponse.json(newPost);
}
