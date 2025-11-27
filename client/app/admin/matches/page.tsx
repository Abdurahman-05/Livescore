// // // "use client"

// // // import { useState, useEffect } from "react"
// // // import { Navbar } from "@/components/navbar"
// // // import { Card } from "@/components/ui/card"
// // // import { Button } from "@/components/ui/button"
// // // import { Badge } from "@/components/ui/badge"

// // // interface AdminMatch {
// // //   _id: string
// // //   homeTeam: string
// // //   awayTeam: string
// // //   homeScore: number
// // //   awayScore: number
// // //   status: "live" | "scheduled" | "finished"
// // //   matchTime: number
// // //   league: string
// // //   date: string
// // // }

// // // export default function AdminMatchesPage() {
// // //   const [matches, setMatches] = useState<AdminMatch[]>([])
// // //   const [loading, setLoading] = useState(true)
// // //   const [editingId, setEditingId] = useState<string | null>(null)

// // //   useEffect(() => {
// // //     const fetchMatches = async () => {
// // //       try {
// // //         const res = await fetch("http://localhost:8000/api/admin/matches")
// // //         console.log(res);
        
      
// // //         if (!res.ok) throw new Error("Failed to fetch matches")
// // //         const data: AdminMatch[] = await res.json()
// // //         setMatches(data)
// // //       } catch (err) {
// // //         console.error("Error fetching matches:", err)
// // //       } finally {
// // //         setLoading(false)
// // //       }
// // //     }

// // //     fetchMatches()
// // //   }, [])

// // //   const handleUpdateScore = (id: string) => {
// // //     // Simulate updating score locally
// // //     setMatches((prev) =>
// // //       prev.map((match) =>
// // //         match._id === id
// // //           ? {
// // //               ...match,
// // //               homeScore: match.homeScore + 1,
// // //               matchTime: Math.min(match.matchTime + 1, 90),
// // //             }
// // //           : match,
// // //       ),
// // //     )
// // //     setEditingId(null)
// // //   }

// // //   const handleStatusChange = (id: string, newStatus: AdminMatch["status"]) => {
// // //     setMatches((prev) =>
// // //       prev.map((match) => (match._id === id ? { ...match, status: newStatus } : match)),
// // //     )
// // //   }

// // //   return (
// // //     <>
// // //       <Navbar />
// // //       <main className="min-h-screen bg-background">
// // //         <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
// // //           {/* Header */}
// // //           <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
// // //             <div>
// // //               <h1 className="text-3xl md:text-4xl font-bold mb-2">Manage Matches</h1>
// // //               <p className="text-muted-foreground">Update scores and match details</p>
// // //             </div>
// // //             <Button className="bg-primary text-primary-foreground">Create New Match</Button>
// // //           </div>

// // //           {/* Matches List */}
// // //           <div className="space-y-4">
// // //             {loading ? (
// // //               <Card className="p-8 text-center">
// // //                 <p className="text-muted-foreground">Loading matches...</p>
// // //               </Card>
// // //             ) : matches.length > 0 ? (
// // //               matches.map((match) => (
// // //                 <Card key={match._id} className="p-4 md:p-6 border-border/50">
// // //                   <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
// // //                     <div className="flex-grow">
// // //                       <div className="flex items-center gap-3 mb-3">
// // //                         <Badge
// // //                           variant={
// // //                             match.status === "live"
// // //                               ? "default"
// // //                               : match.status === "finished"
// // //                               ? "secondary"
// // //                               : "outline"
// // //                           }
// // //                           className={match.status === "live" ? "bg-red-600 animate-pulse" : ""}
// // //                         >
// // //                           {match.status.toUpperCase()}
// // //                         </Badge>
// // //                         <span className="text-xs text-muted-foreground">{match.league}</span>
// // //                       </div>
// // //                       <div className="grid grid-cols-3 gap-4 items-center mb-3">
// // //                         <div>
// // //                           <p className="font-semibold">{match.homeTeam}</p>
// // //                         </div>
// // //                         <div className="text-center">
// // //                           <p className="text-2xl font-bold">
// // //                             {match.homeScore} - {match.awayScore}
// // //                           </p>
// // //                           {match.status === "live" && <p className="text-xs text-primary">{match.matchTime}'</p>}
// // //                         </div>
// // //                         <div className="text-right">
// // //                           <p className="font-semibold">{match.awayTeam}</p>
// // //                         </div>
// // //                       </div>
// // //                     </div>

// // //                     <div className="flex flex-wrap gap-2">
// // //                       {match.status === "live" && (
// // //                         <>
// // //                           <Button size="sm" variant="outline" onClick={() => handleUpdateScore(match._id)}>
// // //                             Update Score
// // //                           </Button>
// // //                           <Button size="sm" variant="outline" onClick={() => handleStatusChange(match._id, "finished")}>
// // //                             End Match
// // //                           </Button>
// // //                         </>
// // //                       )}
// // //                       {match.status === "scheduled" && (
// // //                         <Button size="sm" variant="outline" onClick={() => handleStatusChange(match._id, "live")}>
// // //                           Start Match
// // //                         </Button>
// // //                       )}
// // //                       <Button size="sm" variant="outline">
// // //                         Edit
// // //                       </Button>
// // //                     </div>
// // //                   </div>
// // //                 </Card>
// // //               ))
// // //             ) : (
// // //               <Card className="p-8 text-center">
// // //                 <p className="text-muted-foreground">No matches found</p>
// // //               </Card>
// // //             )}
// // //           </div>
// // //         </div>
// // //       </main>
// // //     </>
// // //   )
// // // }
// // "use client"

// // import { useState, useEffect } from "react"
// // import { Navbar } from "@/components/navbar"
// // import { Card } from "@/components/ui/card"
// // import { Button } from "@/components/ui/button"
// // import { Badge } from "@/components/ui/badge"
// // import { CreateMatchDialog } from "@/components/create-match-dialog"

// // interface AdminMatch {
// //   id: string
// //   homeTeam: string
// //   awayTeam: string
// //   homeScore: number
// //   awayScore: number
// //   status: "live" | "scheduled" | "finished"
// //   matchTime: number
// //   league: string
// //   date: string
// // }

// // export default function AdminMatchesPage() {
// //   const [matches, setMatches] = useState<AdminMatch[]>([])
// //   const [loading, setLoading] = useState(true)
// //   const [editingId, setEditingId] = useState<string | null>(null)

// //   const fetchMatches = async () => {
// //     try {
// //       const res = await fetch("http://localhost:8000/api/admin/matches")
// //       if (!res.ok) throw new Error("Failed to fetch matches")
// //       const data: AdminMatch[] = await res.json()
// //       setMatches(data)
// //     } catch (err) {
// //       console.error("[v0] Error fetching matches:", err)
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   useEffect(() => {
// //     fetchMatches()
// //   }, [])

// //   const handleUpdateScore = (id: string) => {
// //     setMatches((prev) =>
// //       prev.map((match) =>
// //         match._id === id
// //           ? {
// //               ...match,
// //               homeScore: match.homeScore + 1,
// //               matchTime: Math.min(match.matchTime + 1, 90),
// //             }
// //           : match,
// //       ),
// //     )
// //     setEditingId(null)
// //   }

// //   const handleStatusChange = (id: string, newStatus: AdminMatch["status"]) => {
// //     setMatches((prev) => prev.map((match) => (match._id === id ? { ...match, status: newStatus } : match)))
// //   }

// //   return (
// //     <>
// //       <Navbar />
// //       <main className="min-h-screen bg-background">
// //         <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
// //           {/* Header */}
// //           <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
// //             <div>
// //               <h1 className="text-3xl md:text-4xl font-bold mb-2">Manage Matches</h1>
// //               <p className="text-muted-foreground">Update scores and match details</p>
// //             </div>
// //             <CreateMatchDialog onMatchCreated={fetchMatches} />
// //           </div>

// //           {/* Matches List */}
// //           <div className="space-y-4">
// //             {loading ? (
// //               <Card className="p-8 text-center">
// //                 <p className="text-muted-foreground">Loading matches...</p>
// //               </Card>
// //             ) : matches.length > 0 ? (
// //               matches.map((match,index) => (
// //                 <Card key={index} className="p-4 md:p-6 border-border/50">
// //                   <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
// //                     <div className="flex-grow">
// //                       <div className="flex items-center gap-3 mb-3">
// //                         <Badge
// //                           variant={
// //                             match.status === "live" ? "default" : match.status === "finished" ? "secondary" : "outline"
// //                           }
// //                           className={match.status === "live" ? "bg-red-600 animate-pulse" : ""}
// //                         >
// //                           {match.status.toUpperCase()}
// //                         </Badge>
// //                         <span className="text-xs text-muted-foreground">{match.league}</span>
// //                       </div>
// //                       <div className="grid grid-cols-3 gap-4 items-center mb-3">
// //                         <div>
// //                           <p className="font-semibold">{match.homeTeam}</p>
// //                         </div>
// //                         <div className="text-center">
// //                           <p className="text-2xl font-bold">
// //                             {match.homeScore} - {match.awayScore}
// //                           </p>
// //                           {match.status === "live" && <p className="text-xs text-primary">{match.matchTime}'</p>}
// //                         </div>
// //                         <div className="text-right">
// //                           <p className="font-semibold">{match.awayTeam}</p>
// //                         </div>
// //                       </div>
// //                     </div>

// //                     <div className="flex flex-wrap gap-2">
// //                       {match.status === "live" && (
// //                         <>
// //                           <Button size="sm" variant="outline" onClick={() => handleUpdateScore(match._id)}>
// //                             Update Score
// //                           </Button>
// //                           <Button size="sm" variant="outline" onClick={() => handleStatusChange(match._id, "finished")}>
// //                             End Match
// //                           </Button>
// //                         </>
// //                       )}
// //                       {match.status === "scheduled" && (
// //                         <Button size="sm" variant="outline" onClick={() => handleStatusChange(match._id, "live")}>
// //                           Start Match
// //                         </Button>
// //                       )}
// //                       <Button size="sm" variant="outline">
// //                         Event
// //                       </Button>
// //                     </div>
// //                   </div>
// //                 </Card>
// //               ))
// //             ) : (
// //               <Card className="p-8 text-center">
// //                 <p className="text-muted-foreground">No matches found</p>
// //               </Card>
// //             )}
// //           </div>
// //         </div>
// //       </main>
// //     </>
// //   )
// // }

// "use client"

// import { useState, useEffect } from "react"
// import { Navbar } from "@/components/navbar"
// import { Card } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { CreateMatchDialog } from "@/components/create-match-dialog"
// import { EventDialog } from "@/components/event-dialog"

// interface AdminMatch {
//   _id: string
//   homeTeam: string
//   awayTeam: string
//   homeScore: number
//   awayScore: number
//   status: "live" | "scheduled" | "finished"
//   matchTime: number
//   league: string
//   date: string
// }

// export default function AdminMatchesPage() {
//   const [matches, setMatches] = useState<AdminMatch[]>([])
//   const [loading, setLoading] = useState(true)
//   const [editingId, setEditingId] = useState<string | null>(null)

//   const fetchMatches = async () => {
//     try {
//       const res = await fetch("http://localhost:8000/api/admin/matches")
//       if (!res.ok) throw new Error("Failed to fetch matches")
//       const data: AdminMatch[] = await res.json()
//       setMatches(data)
//     } catch (err) {
//       console.error("[v0] Error fetching matches:", err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchMatches()
//   }, [])

//   // const handleUpdateScore = (id: string) => {
//   //   setMatches((prev) =>
//   //     prev.map((match) =>
//   //       match._id === id
//   //         ? {
//   //             ...match,
//   //             homeScore: match.homeScore + 1,
//   //             matchTime: Math.min(match.matchTime + 1, 90),
//   //           }
//   //         : match,
//   //     ),
//   //   )
//   //   setEditingId(null)
//   // }

//   const handleStatusChange = (_id: string, newStatus: AdminMatch["status"]) => {
//     setMatches((prev) => prev.map((match) => (match._id === _id ? { ...match, status: newStatus } : match)))
//   }

//   return (
//     <>
//       <Navbar />
//       <main className="min-h-screen bg-background">
//         <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
//           {/* Header */}
//           <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//             <div>
//               <h1 className="text-3xl md:text-4xl font-bold mb-2">Manage Matches</h1>
//               <p className="text-muted-foreground">Update scores and match details</p>
//             </div>
//             <CreateMatchDialog onMatchCreated={fetchMatches} />
//           </div>

//           {/* Matches List */}
//           <div className="space-y-4">
//             {loading ? (
//               <Card className="p-8 text-center">
//                 <p className="text-muted-foreground">Loading matches...</p>
//               </Card>
//             ) : matches.length > 0 ? (
//               matches.map((match, index) => (
//                 <Card key={index} className="p-4 md:p-6 border-border/50">
//                   <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//                     <div className="flex-grow">
//                       <div className="flex items-center gap-3 mb-3">
//                         <Badge
//                           variant={
//                             match.status === "live" ? "default" : match.status === "finished" ? "secondary" : "outline"
//                           }
//                           className={match.status === "live" ? "bg-red-600 animate-pulse" : ""}
//                         >
//                           {match.status.toUpperCase()}
//                         </Badge>
//                         <span className="text-xs text-muted-foreground">{match.league}</span>
//                       </div>
//                       <div className="grid grid-cols-3 gap-4 items-center mb-3">
//                         <div>
//                           <p className="font-semibold">{match.homeTeam}</p>
//                         </div>
//                         <div className="text-center">
//                           <p className="text-2xl font-bold">
//                             {match.homeScore} - {match.awayScore}
//                           </p>
//                           {match.status === "live" && <p className="text-xs text-primary">{match.matchTime}'</p>}
//                         </div>
//                         <div className="text-right">
//                           <p className="font-semibold">{match.awayTeam}</p>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="flex flex-wrap gap-2">
//                       {match.status === "live" && (
//                         <>
                          
//                           <Button size="sm" variant="outline" onClick={() => handleStatusChange(match._id, "finished")}>
//                             End Match
//                           </Button>
//                         </>
//                       )}
//                       {match.status === "scheduled" && (
//                         <Button size="sm" variant="outline" onClick={() => handleStatusChange(match._id, "live")}>
//                           Start Match
//                         </Button>
//                       )}
//                       <EventDialog
//                         matchId={match._id}
//                         homeTeam={match.homeTeam}
//                         awayTeam={match.awayTeam}
//                         onEventCreated={fetchMatches}
//                       />
                     
//                     </div>
//                   </div>
//                 </Card>
//               ))
//             ) : (
//               <Card className="p-8 text-center">
//                 <p className="text-muted-foreground">No matches found</p>
//               </Card>
//             )}
//           </div>
//         </div>
//       </main>
//     </>
//   )
// }

"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreateMatchDialog } from "@/components/create-match-dialog"
import { EventDialog } from "@/components/event-dialog"

interface AdminMatch {
  _id: string
  homeTeam: string
  awayTeam: string
  homeScore: number
  awayScore: number
  status: "live" | "scheduled" | "finished"
  matchTime: number
  league: string
  date: string
}

export default function AdminMatchesPage() {
  const [matches, setMatches] = useState<AdminMatch[]>([])
  const [loading, setLoading] = useState(true)
 

  const fetchMatches = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/admin/matches")
      if (!res.ok) throw new Error("Failed to fetch matches")
      const data: AdminMatch[] = await res.json()
      setMatches(data)
    } catch (err) {
      console.error("[v0] Error fetching matches:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMatches()
  }, [])

 
  const handleStatusChange = async (id: string, newStatus: AdminMatch["status"]) => {
    try {
      if (newStatus === "live") {
        const res = await fetch(`http://localhost:8000/api/admin/matches/${id}/start`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        })
        if (!res.ok) throw new Error("Failed to start match")
      }
      setMatches((prev) => prev.map((match) => (match._id === id ? { ...match, status: newStatus } : match)))
    } catch (err) {
      console.error("[v0] Error updating match status:", err)
      alert("Failed to update match status")
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
          {/* Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Manage Matches</h1>
              <p className="text-muted-foreground">Update scores and match details</p>
            </div>
            <CreateMatchDialog onMatchCreated={fetchMatches} />
          </div>

          {/* Matches List */}
          <div className="space-y-4">
            {loading ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">Loading matches...</p>
              </Card>
            ) : matches.length > 0 ? (
              matches.map((match) => (
                <Card key={match._id} className="p-4 md:p-6 border-border/50">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge
                          variant={
                            match.status === "live" ? "default" : match.status === "finished" ? "secondary" : "outline"
                          }
                          className={match.status === "live" ? "bg-red-600 animate-pulse" : ""}
                        >
                          {match.status.toUpperCase()}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{match.league}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 items-center mb-3">
                        <div>
                          <p className="font-semibold">{match.homeTeam}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold">
                            {match.homeScore} - {match.awayScore}
                          </p>
                          {match.status === "live" && <p className="text-xs text-primary">{match.matchTime}'</p>}
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{match.awayTeam}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {match.status === "live" && (
                        <>
                         
                          <Button size="sm" variant="outline" onClick={() => handleStatusChange(match._id, "finished")}>
                            End Match
                          </Button>
                        </>
                      )}
                      {match.status === "scheduled" && (
                        <Button size="sm" variant="outline" onClick={() => handleStatusChange(match._id, "live")}>
                          Start Match
                        </Button>
                      )}
                      <EventDialog
                        matchId={match._id}
                        homeTeam={match.homeTeam}
                        awayTeam={match.awayTeam}
                        onEventCreated={fetchMatches}
                      />
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No matches found</p>
              </Card>
            )}
          </div>
        </div>
      </main>
    </>
  )
}

