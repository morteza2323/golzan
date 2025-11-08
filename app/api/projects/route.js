// app/api/projects/route.js
import { connectDB } from "@/app/lib/mongodb";
import Project from "@/app/models/Project";
import { getNextSequence } from "@/app/lib/getNextSequence";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const { title, description, imageUrl } = body;

    // بررسی فیلدهای ضروری
    console.log("🟢 Incoming project data:", body);
    if (!title || !description || !imageUrl) {
      console.error("❌ Missing fields:", { title, description, imageUrl });
      return Response.json({ message: "فیلدهای ضروری ناقص هستند" }, { status: 400 });
    }

    const nextId = await getNextSequence("projects");

    const project = await Project.create({
      numericId: nextId,
      title,
      description,
      imageUrl: body.imageUrl,
      videoUrl: body.videoUrl || "",
      categories: body.categories || [],
      capacity: body.capacity || "",
    });

    console.log("✅ Project saved:", project);
    return Response.json(project, { status: 201 });
  } catch (err) {
  console.error("❌ Error saving project:", err);
  return Response.json({ message: "Server Error", error: err.message, stack: err.stack }, { status: 500 });
}

}

export async function GET() {
  try {
    await connectDB();
    const projects = await Project.find().sort({ createdAt: -1 });
    return Response.json(projects, { status: 200 });
  } catch (err) {
  console.error("❌ Error saving project:", err);
  return Response.json({ message: "Server Error", error: err.message, stack: err.stack }, { status: 500 });
}
}
