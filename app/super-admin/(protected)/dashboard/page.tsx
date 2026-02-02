"use client"

import { useState } from "react"

export default function Dashboard() {
    const [slug, setSlug] = useState("")

    async function logout() {
        await fetch("/api/super-admin/logout", { method: "POST" })
        window.location.href = "/super-admin"
    }

    async function createDemo() {
        const res = await fetch("/api/super-admin/create-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
        })

        const data = await res.json()

        if (res.ok) {
        alert(
            `Demo dibuat\n\nDemo: ${data.demoUrl}\nAdmin: ${data.adminUrl}`
        )
        } else {
        alert("Gagal buat demo")
        }
    }


    return (
        <div className="p-8 max-w-xl">
        <button
            className="px-4 py-2 border mt-6"
            onClick={logout}
            >
            Logout
        </button>

        <h1 className="text-2xl font-bold mb-6">
            Super Admin Dashboard
        </h1>

        <input
            className="w-full border p-2 mb-4"
            placeholder="Slug demo. contoh: alpha-bakery"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
        />

        <button
            className="px-4 py-2 bg-white text-black"
            onClick={createDemo}
        >
            Buat Demo
        </button>
        </div>
    ) 
}
