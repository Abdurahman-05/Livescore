"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface DashboardStats {
  totalMatches: number
  liveMatches: number
  scheduledMatches: number
  totalUsers: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalMatches: 0,
    liveMatches: 0,
    scheduledMatches: 0,
    totalUsers: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching admin stats
    setStats({
      totalMatches: 128,
      liveMatches: 4,
      scheduledMatches: 12,
      totalUsers: 5243,
    })
    setLoading(false)
  }, [])

  const statCards = [
    { label: "Total Matches", value: stats.totalMatches, color: "bg-blue-500/10" },
    { label: "Live Now", value: stats.liveMatches, color: "bg-red-500/10", highlight: true },
    { label: "Scheduled", value: stats.scheduledMatches, color: "bg-yellow-500/10" },
    { label: "Total Users", value: stats.totalUsers, color: "bg-green-500/10" },
  ]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage matches, users, and system metrics</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statCards.map((stat, index) => (
              <Card key={index} className={`p-6 border-border/50 ${stat.color}`}>
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.highlight ? "text-red-500" : ""}`}>{stat.value}</p>
              </Card>
            ))}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6 border-border/50">
              <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  Create New Match
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  Update Live Scores
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  Manage Users
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  View Reports
                </Button>
              </div>
            </Card>

            <Card className="p-6 border-border/50">
              <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Liverpool vs Man United</span>
                  <Badge variant="outline">Updated 2 min ago</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Barcelona vs Real Madrid</span>
                  <Badge variant="outline">Updated 5 min ago</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Bayern Munich vs Dortmund</span>
                  <Badge variant="outline">Updated 12 min ago</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}
