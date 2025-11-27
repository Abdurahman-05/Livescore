"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import axios from "axios"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Event {
  time?: string
  type: "goal" | "yellow" | "red" | "substitution"
  player: string
  team: ""
  description: string
}

interface MatchDetails {
  _id: string
  homeTeam: string
  awayTeam: string
  homeScore: number
  awayScore: number
  status: "live" | "scheduled" | "finished"
  matchTime: number
  league: string
  events: Event[]
}

export default function MatchDetailPage() {
  const params = useParams()
  const matchId = params.id as string
  const [match, setMatch] = useState<MatchDetails | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log("Connecting SSE for matches...");

    const eventSource = new EventSource(
      `http://localhost:8000/api/stream/matches/${matchId}`
    );

    eventSource.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);

        if (parsed.type === "connected") {
          console.log("SSE Connected");
          setLoading(false); // ✅ connection established → stop loading
        }

        if (parsed.type === "matches") {
          // ✅ Update React state with the received matches
          setMatch(parsed.payload);
          setLoading(false);
        }
      } catch (err) {
        console.error("JSON parse error:", err);
      }
    };

    eventSource.onerror = (err) => {
      console.error("SSE error:", err);
      eventSource.close();
      setLoading(false); // ❌ stop loading if SSE fails
    };

    return () => eventSource.close();
  }, []);

    

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background">
          <div className="container max-w-4xl mx-auto px-4 py-8">
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Loading match details...</p>
            </Card>
          </div>
        </main>
      </>
    )
  }

  if (!match) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background">
          <div className="container max-w-4xl mx-auto px-4 py-8">
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Match not found</p>
            </Card>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="container max-w-4xl mx-auto px-4 py-8">
          {/* Match Header */}
          <Card className="p-6 md:p-8 mb-8 border-border/50">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{match.league}</p>
              </div>
              {match.status === "live" && (
                <Badge variant="default" className="bg-red-600 animate-pulse">
                  LIVE
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 items-center mb-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">{match.homeTeam}</h2>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-5xl font-bold mb-2">
                  {match.homeScore}
                  <span className="text-2xl text-muted-foreground mx-3">-</span>
                  {match.awayScore}
                </div>
                <p className="text-lg text-primary font-semibold">{match.matchTime}'</p>
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">{match.awayTeam}</h2>
              </div>
            </div>
          </Card>

          {/* Match Events */}
          <Card className="border-border/50">
            <div className="p-6 md:p-8">
              <h3 className="text-xl font-bold mb-6">Match Events</h3>
              <div className="space-y-4">
                {match.events.length === 0 ? (
                  <p className="text-muted-foreground">No events yet</p>
                ) : (
                  match.events.map((event, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 pb-4 border-b border-border/50 last:border-0"
                    >
                      {/* <div className="flex-shrink-0 w-12 text-center">
                        <Badge variant="outline" className="text-xs">
                          {event.time}'
                        </Badge>
                      </div> */}
                      <div className="flex-grow">
                        <p className="font-semibold text-foreground">{event.description}</p>
                        <p className="text-sm text-muted-foreground">{event.player}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <span
                          className={`text-2xl ${
                            event.type === "goal"
                              ? "⚽"
                              : event.type === "yellow"
                              ? "🟨"
                              : event.type === "red"
                              ? "🟥"
                              : "🔄"
                          }`}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </Card>
        </div>
      </main>
    </>
  )
}