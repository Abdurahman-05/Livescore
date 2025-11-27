"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"

interface StandingsTeam {
  position: number
  name: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  points: number
}

interface StandingsProps {
  teams: StandingsTeam[]
  league: string
}

export function StandingsTable({ teams, league }: StandingsProps) {
  return (
    <Card className="border-border/50">
      <div className="p-4 md:p-6">
        <h3 className="text-lg md:text-xl font-bold mb-4">{league}</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead className="w-8 text-center">#</TableHead>
                <TableHead>Team</TableHead>
                <TableHead className="text-center hidden sm:table-cell">P</TableHead>
                <TableHead className="text-center hidden sm:table-cell">W</TableHead>
                <TableHead className="text-center hidden sm:table-cell">D</TableHead>
                <TableHead className="text-center hidden sm:table-cell">L</TableHead>
                <TableHead className="text-center hidden md:table-cell">GD</TableHead>
                <TableHead className="text-center font-bold">Pts</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teams.map((team) => (
                <TableRow key={team.name} className="border-border/50 hover:bg-card/50">
                  <TableCell className="text-center font-semibold text-primary">{team.position}</TableCell>
                  <TableCell className="font-medium">{team.name}</TableCell>
                  <TableCell className="text-center hidden sm:table-cell text-sm">{team.played}</TableCell>
                  <TableCell className="text-center hidden sm:table-cell text-sm">{team.won}</TableCell>
                  <TableCell className="text-center hidden sm:table-cell text-sm">{team.drawn}</TableCell>
                  <TableCell className="text-center hidden sm:table-cell text-sm">{team.lost}</TableCell>
                  <TableCell className="text-center hidden md:table-cell text-sm">
                    {team.goalsFor - team.goalsAgainst > 0 ? "+" : ""}
                    {team.goalsFor - team.goalsAgainst}
                  </TableCell>
                  <TableCell className="text-center font-bold text-primary">{team.points}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  )
}
