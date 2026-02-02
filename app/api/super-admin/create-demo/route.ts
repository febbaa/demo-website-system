import crypto from "crypto"
import { demoStore } from "@/lib/demoStore"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    const { slug, name, tagline, hours } = await req.json()

    if (!slug) {
        return NextResponse.json({ error: "Slug required" }, { status: 400 })
    }

    const adminToken = crypto.randomBytes(16).toString("hex")

    demoStore[slug] = {
        name: name || "Demo Company",
        tagline: tagline || "Solusi digital untuk bisnis kamu",
        expiredAt: Date.now() + (hours || 24) * 60 * 60 * 1000,
        adminToken,
    }

    return NextResponse.json({
        success: true,
        demoUrl: `/${slug}`,
        adminUrl: `/admin/${slug}?token=${adminToken}`,
    })
}
