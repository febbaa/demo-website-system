"use client"

import { useState } from "react"
import { siteData } from "@/data/site"

export default function AdminPage() {
    const [name, setName] = useState(siteData.name)
    const [tagline, setTagline] = useState(siteData.tagline)

    async function save() {
        await fetch("/api/site", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, tagline }),
        })
    }

    return (
        <div className="p-8 max-w-xl">
            <h1 className="text-2xl font-bold mb-6">
            Admin Demo
        </h1>

        <div className="space-y-4">
            <div>
                <label>Nama Bisnis</label>
                <input
                    className="w-full border p-2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div> 
                <label>Tagline</label>
                <input
                    className="w-full border p-2"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                />
            </div>
            <button className="px-4 py-2 bg-white text-black" onClick={save}>
                Simpan
            </button>
        </div>
        </div>
    )
}
