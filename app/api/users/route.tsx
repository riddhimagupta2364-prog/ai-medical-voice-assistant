import { db } from "@/config/db";
import { eq } from "drizzle-orm";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

//we check whether a user is new or not using authentication and authorization
export async function POST(req: NextRequest) {

    try{
        const user = await currentUser();
        if (!user) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        const email = user.primaryEmailAddress?.emailAddress;
        if (!email) {
            return NextResponse.json(
                { error: "User email not found" },
                { status: 400 }
            );
        }

        //check if user Already exist
        const users = await db.select().from(usersTable)
            .where(eq(usersTable.email, email));

        if (users.length == 0) {
            //create new user
            const result = await db.insert(usersTable).values({
                name: user.fullName || "Unnamed User",
                email: email,
                credits: 10
            }) 
            .returning();  

            return NextResponse.json(result[0]);
        }
        return NextResponse.json(users[0]);
    }
    catch(e){
        console.log(e);
        return NextResponse.json(
            {error:"internal server error"},
            {status:500}
        );
    }
}