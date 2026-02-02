"use client"

import { useEffect, useState } from "react"

type SiteData = {
    name: string
    tagline: string
}

export default function Hero({ slug }: { slug: string }) {
    const [data, setData] = useState<SiteData | null>(null)

    useEffect(() => {
        fetch(`/api/site/${slug}`)
        .then((res) => res.json())
        .then(setData)
    }, [slug])

    if (!data) return null

    return (
        <section className="py-20 text-center">
        <h1 className="text-4xl font-bold">
            {data.name}
        </h1>
        <p className="mt-4 text-lg">
            {data.tagline}
        </p>
        </section>
    )
}
