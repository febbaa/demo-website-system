import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    const { email, password } = await req.json()

    if (email !== process.env.SUPER_ADMIN_EMAIL) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const valid = await bcrypt.compare(
        password,
        process.env.SUPER_ADMIN_PASSWORD_HASH || ""
    )

    if (!valid) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const response = NextResponse.json({ success: true })

    response.cookies.set({
        name: "super_admin",
        value: "true",
        httpOnly: true,
        sameSite: "strict",
        path: "/",
    })

    return response
}
