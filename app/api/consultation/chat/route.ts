import { getDoctorBySlug } from "@/lib/constants/doctors";
import { generateDoctorReply } from "@/lib/consultation-ai";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { doctorSlug, message, history = [] } = body as {
      doctorSlug?: string;
      message?: string;
      history?: { role: "user" | "assistant"; content: string }[];
    };

    if (!doctorSlug || !message) {
      return NextResponse.json(
        { error: "doctorSlug and message are required" },
        { status: 400 }
      );
    }

    const doctor = getDoctorBySlug(doctorSlug);
    if (!doctor) {
      return NextResponse.json({ error: "Doctor not found" }, { status: 404 });
    }

    const reply = generateDoctorReply(doctor.specialty, message, history);

    return NextResponse.json({ reply });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to generate reply" },
      { status: 500 }
    );
  }
}
