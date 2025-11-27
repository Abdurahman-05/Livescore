"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Match {
  _id: string
  homeTeam: string
  awayTeam: string
  homeScore: number
  awayScore: number
  status: "live" | "scheduled" | "finished"
  matchTime: number
  league: string
  startTime?: string
}

export function LiveMatchCard({ match }: { match: Match }) {
  const isLive = match.status === "live"
  const isFinished = match.status === "finished"

  return (
    <Link href={`/match/${match._id}`}>
      <Card className="overflow-hidden hover:bg-card/80 transition-colors cursor-pointer border-border/50">
        <div className="p-4 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <Badge
              variant={isLive ? "default" : isFinished ? "secondary" : "outline"}
              className={isLive ? "bg-red-600 animate-pulse" : ""}
            >
              {isLive ? "LIVE" : isFinished ? "Finished" : "Scheduled"}
            </Badge>
            <span className="text-xs text-muted-foreground">{match.league}</span>
          </div>

          <div className="grid grid-cols-3 gap-4 items-center">
            <div className="text-right">
              <p className="font-semibold text-sm md:text-base text-foreground">{match.homeTeam}</p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="text-2xl md:text-4xl font-bold tabular-nums">
                {match.homeScore}
                <span className="text-muted-foreground text-base md:text-2xl mx-2">-</span>
                {match.awayScore}
              </div>
              {isLive && <span className="text-xs text-primary font-semibold">{match.matchTime}'</span>}
              {!isLive && match.startTime && <span className="text-xs text-muted-foreground">{match.startTime}</span>}
            </div>

            <div className="text-left">
              <p className="font-semibold text-sm md:text-base text-foreground">{match.awayTeam}</p>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
