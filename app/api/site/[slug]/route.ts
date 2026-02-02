import { demoStore } from "@/lib/demoStore"

type Context = {
    params: Promise<{ slug: string }>
}

export async function GET(
    _req: Request,
    context: Context
    ) {
    const { slug } = await context.params

    const demo = demoStore[slug]

    if (!demo) {
        return Response.json({ error: "Not found" }, { status: 404 })
    }

    if (Date.now() > demo.expiredAt) {
        delete demoStore[slug]
        return Response.json({ error: "Expired" }, { status: 410 })
    }

    return Response.json(demo)
}

export async function POST(
    req: Request,
    context: Context
    ) {
    const { slug } = await context.params
    const body = await req.json()

    demoStore[slug] = {
        name: body.name,
        tagline: body.tagline,
        expiredAt: Date.now() + 24 * 60 * 60 * 1000
    }

    return Response.json({ success: true })
}
