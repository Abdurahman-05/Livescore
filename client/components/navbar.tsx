"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")

  const userLinks = [
    { href: "/", label: "Live Scores" },
    { href: "/standings", label: "Standings" },
  ]

  const adminLinks = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/matches", label: "Manage Matches" },
  ]

  const links = isAdmin ? adminLinks : userLinks

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-card">
      <div className="flex items-center justify-between px-4 py-4 md:px-6">
        <Link href={isAdmin ? "/admin" : "/"} className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
            ⚽
          </div>
          <span className="font-bold text-lg hidden sm:inline">{isAdmin ? "Football Admin" : "Live Scores"}</span>
        </Link>

        <div className="flex items-center gap-1 md:gap-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button variant={pathname === link.href ? "default" : "ghost"} className="text-sm">
                {link.label}
              </Button>
            </Link>
          ))}
          {!isAdmin && (
            <Link href="/admin">
              <Button variant="outline" className="text-sm ml-2 bg-transparent">
                Admin
              </Button>
            </Link>
          )}
          {isAdmin && (
            <Link href="/">
              <Button variant="outline" className="text-sm ml-2 bg-transparent">
                User
              </Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
