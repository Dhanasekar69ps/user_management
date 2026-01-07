import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET() {
const users = await prisma.user.findMany();
return NextResponse.json(users);
}


export async function POST(req: Request) {
const { name, email, role } = await req.json();


if (!name || !email || !role) {
return NextResponse.json({ error: "All fields required" }, { status: 400 });
}


const user = await prisma.user.create({
data: { name, email, role },
});


return NextResponse.json(user, { status: 201 });
}