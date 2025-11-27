"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { LiveMatchCard } from "@/components/live-match-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface Match {
  _id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: "live" | "scheduled" | "finished";
  matchTime: number;
  league: string;
  startTime?: string;
}

export default function LiveScoresPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<
    "all" | "live" | "scheduled" | "finished"
  >("all");

  useEffect(() => {
    console.log("Connecting SSE for matches...");

    const eventSource = new EventSource(
      "http://localhost:8000/api/stream/matches"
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
          setMatches(parsed.payload);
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

  const filteredMatches = matches.filter((match) => {
    if (filter === "all") return true;
    return match.status === filter;
  });

  const liveMatches = matches.filter((m) => m.status === "live").length;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Live Scores</h1>
            <p className="text-muted-foreground">
              {liveMatches} matches live now • {matches.length} total matches
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            {(["all", "live", "scheduled", "finished"] as const).map(
              (status) => (
                <Button
                  key={status}
                  variant={filter === status ? "default" : "outline"}
                  onClick={() => setFilter(status)}
                  className="capitalize"
                >
                  {status}
                </Button>
              )
            )}
          </div>

          {/* Matches Grid */}
          {loading ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Loading matches...</p>
            </Card>
          ) : filteredMatches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMatches.map((match) => (
                <LiveMatchCard key={match._id} match={match} />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No {filter} matches found</p>
            </Card>
          )}
        </div>
      </main>
    </>
  );
}
