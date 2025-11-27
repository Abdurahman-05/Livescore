"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface CreateMatchDialogProps {
  onMatchCreated: () => void
}

const LEAGUES = ["Premier League", "La Liga", "Bundesliga", "Serie A", "Ligue 1", "MLS", "Championship"]

export function CreateMatchDialog({ onMatchCreated }: CreateMatchDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    homeTeam: "",
    awayTeam: "",
    league: "Premier League",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleLeagueChange = (value: string) => {
    setFormData((prev) => ({ ...prev, league: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    if (!formData.homeTeam.trim() || !formData.awayTeam.trim()) {
      setError("Please enter both team names")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("http://localhost:8000/api/admin/matches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          homeTeam: formData.homeTeam,
          awayTeam: formData.awayTeam,
          homeScore: 0,
          awayScore: 0,
          status: "scheduled",
          events: [],
          league: formData.league,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create match")
      }

      console.log("[v0] Match created successfully")
      setFormData({ homeTeam: "", awayTeam: "", league: "Premier League" })
      setOpen(false)
      onMatchCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      console.error("[v0] Error creating match:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary text-primary-foreground">Create New Match</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Match</DialogTitle>
          <DialogDescription>Add a new match to the schedule. It will start in scheduled status.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="homeTeam">Home Team</Label>
            <Input
              id="homeTeam"
              name="homeTeam"
              placeholder="e.g., Manchester United"
              value={formData.homeTeam}
              onChange={handleInputChange}
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="awayTeam">Away Team</Label>
            <Input
              id="awayTeam"
              name="awayTeam"
              placeholder="e.g., Liverpool"
              value={formData.awayTeam}
              onChange={handleInputChange}
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="league">League</Label>
            <Select value={formData.league} onValueChange={handleLeagueChange} disabled={loading}>
              <SelectTrigger id="league">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LEAGUES.map((league) => (
                  <SelectItem key={league} value={league}>
                    {league}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={loading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "Creating..." : "Create Match"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
