"use client"

import { useState } from "react"

export default function SuperAdminLogin() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function login() {
        const res = await fetch("/api/super-admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        })

        if (res.ok) {
            window.location.href = "/super-admin/dashboard"
        } else {
            alert("Login gagal")
        }
    }


    return (
        <div className="min-h-screen flex items-center justify-center">
        <div className="w-full max-w-sm space-y-4">
            <h1 className="text-xl font-bold">Super Admin Login</h1>

            <input
            className="w-full border p-2"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />

            <input
            className="w-full border p-2"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />

            <button
            className="w-full bg-white text-black py-2"
            onClick={login}
            >
            Login
            </button>
        </div>
        </div>
    )
}
