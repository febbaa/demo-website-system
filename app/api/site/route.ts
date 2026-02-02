let siteData = {
    name: "Demo Company",
    tagline: "Solusi digital untuk bisnis kamu",
}

export async function  GET() {
    return Response.json(siteData)
}

export async function POST(request: Request) {
    const body = await request.json()
    siteData = {
        ...siteData,
        ...body,
    }
    return Response.json({})
}