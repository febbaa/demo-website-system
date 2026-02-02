"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"

export default function AdminClient({ slug }: { slug: string }) {
  const searchParams = useSearchParams()
  const token = searchParams.get("token")

  const [authorized, setAuthorized] = useState(false)
  const [name, setName] = useState("")
  const [tagline, setTagline] = useState("")

  useEffect(() => {
    fetch(`/api/site/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.adminToken === token) {
          setAuthorized(true)
          setName(data.name)
          setTagline(data.tagline)
        }
      })
  }, [slug, token])

  if (!authorized) {
    return <p className="p-8">Unauthorized</p>
  }

  async function save() {
    await fetch(`/api/site/${slug}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, tagline }),
    })
  }

  return (
    <div className="p-8 max-w-xl">
      <h1 className="text-2xl font-bold mb-6">
        Admin Demo: {slug}
      </h1>

      <input
        className="w-full border p-2 mb-4"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full border p-2 mb-4"
        value={tagline}
        onChange={(e) => setTagline(e.target.value)}
      />

      <button
        className="px-4 py-2 bg-white text-black"
        onClick={save}
      >
        Simpan
      </button>
    </div>
  )
}
