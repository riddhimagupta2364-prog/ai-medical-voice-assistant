import { db } from "@/config/db";
import { consultationsTable } from "@/config/schema";
import { getDoctorBySlug } from "@/lib/constants/doctors";
import { currentUser } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const email = user.primaryEmailAddress?.emailAddress;
    if (!email) {
      return NextResponse.json({ error: "Email not found" }, { status: 400 });
    }

    const consultations = await db
      .select()
      .from(consultationsTable)
      .where(eq(consultationsTable.userEmail, email))
      .orderBy(desc(consultationsTable.createdAt));

    return NextResponse.json(consultations);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch consultations" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const email = user.primaryEmailAddress?.emailAddress;
    if (!email) {
      return NextResponse.json({ error: "Email not found" }, { status: 400 });
    }

    const body = await req.json();
    const { doctorSlug, summary } = body as {
      doctorSlug?: string;
      summary?: string;
    };

    if (!doctorSlug) {
      return NextResponse.json(
        { error: "doctorSlug is required" },
        { status: 400 }
      );
    }

    const doctor = getDoctorBySlug(doctorSlug);
    if (!doctor) {
      return NextResponse.json({ error: "Doctor not found" }, { status: 404 });
    }

    const result = await db
      .insert(consultationsTable)
      .values({
        userEmail: email,
        doctorSlug: doctor.slug,
        doctorName: doctor.name,
        summary: summary?.slice(0, 2000) ?? null,
      })
      .returning();

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to save consultation" },
      { status: 500 }
    );
  }
}
