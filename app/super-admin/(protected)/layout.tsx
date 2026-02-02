import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  const headerStore = await headers()
  const cookieHeader = headerStore.get("cookie") || ""

  const isLoggedIn = cookieHeader.includes("super_admin=true")

  if (!isLoggedIn) {
    redirect("/super-admin")
  }

  return <>{children}</>
}
