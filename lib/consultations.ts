import { db } from "@/config/db";
import { consultationsTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";

export async function getUserConsultations(limit = 6) {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  if (!email) return [];

  try {
    return await db
      .select()
      .from(consultationsTable)
      .where(eq(consultationsTable.userEmail, email))
      .orderBy(desc(consultationsTable.createdAt))
      .limit(limit);
  } catch {
    return [];
  }
}
