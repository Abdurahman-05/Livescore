// controllers/match.controller.ts
import { Request, Response } from "express";
import match from "../models/match.model";

// In-memory storage for matches

export const createMatch = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    console.log(data);
    const matchInstance = await match.create({
      homeTeam: data.homeTeam, // Name of the home team
      awayTeam: data.awayTeam, // Name of the away team
      homeScore: 0, // Initial score
      awayScore: 0, // Initial score
      status: "scheduled", // Match is not live yet
      events: [],
      league: data?.league, 

    });

    res.json(matchInstance);
  } catch (error) {
    res.status(500).json({ message: "Error creating match", error });
  }
};

export const startMatch = async (req: Request, res: Response) => {
  try {
    const matchInstance = await match.findById(req.params._id);
    if (!matchInstance)
      return res.status(404).json({ message: "Match not found" });

    matchInstance.status = "live";
    await matchInstance.save();
    res.json({ message: "Match started", match: matchInstance });
  } catch (error) {
    res.status(500).json({ message: "Error starting match", error });
  }
};


export const addEvent = async (req: Request, res: Response) => {
  try {
    const matchInstance = await match.findById(req.params._id);
    console.log(req.params);
    if (!matchInstance)
      return res.status(404).json({ message: "Match not found" });

    const { type, player, team, description} = req.body;

    // Validation
    if (!type || !player || !team || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const event = { type, player, team, description , time: Date.now().toString()}; // Add current time as event time
    matchInstance.events.push(event);

    // Update score only if event is a goal
    if (type === "goal") {
      if (team === matchInstance.homeTeam) matchInstance.homeScore += 1;
      else if (team === matchInstance.awayTeam) matchInstance.awayScore += 1;
    }

    await matchInstance.save();

    // Optional: push event for SSE
    if ((matchInstance as any).pushEvent)
      (matchInstance as any).pushEvent(event);

    res.status(201).json({ message: "Event added", event });
  } catch (error) {
    console.error("[v0] Error adding event:", error);
    res.status(500).json({ message: "Error adding event", error });
  }
};


export const getAllMatches = async (req: Request, res: Response) => {
  try {
    const matches = await match.find();
    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: "Error fetching matches", error });
  }
};

// export const createMatch = async (req: Request, res: Response) => {
//   try {
//     const { homeTeam, awayTeam } = req.body;
//     const match = await Match.create({
//       homeTeam,
//       awayTeam,
//       score: { home: 0, away: 0 },
//       status: "NOT_STARTED",
//       events: [],
//     });
//     res.json(match);
//   } catch (error) {
//     res.status(500).json({ message: "Error creating match", error });
//   }
// };

// // --- Start a match ---
// export const startMatch = async (req: Request, res: Response) => {
//   try {
//     const match = await Match.findById(req.params.id);
//     if (!match) return res.status(404).json({ message: "Match not found" });

//     match.status = "LIVE";
//     await match.save();

//     res.json({ message: "Match started", match });
//   } catch (error) {
//     res.status(500).json({ message: "Error starting match", error });
//   }
// };

// // --- Add an event ---
// export const addEvent = async (req: Request, res: Response) => {
//   try {
//     const match = await Match.findById(req.params.id);
//     if (!match) return res.status(404).json({ message: "Match not found" });

//     const event = req.body; // { time, type, team, player }
//     match.events.push(event);

//     // Optional: update score if event is goal
//     if (event.type === "goal") {
//       if (event.team === "home") match.score.home += 1;
//       else if (event.team === "away") match.score.away += 1;
//     }

//     await match.save();

//     // Optional: pushEvent for SSE if implemented
//     if ((match as any).pushEvent) (match as any).pushEvent(event);

//     res.json({ message: "Event added", event });
//   } catch (error) {
//     res.status(500).json({ message: "Error adding event", error });
//   }
// };

// // --- End a match ---
export const endMatch = async (req: Request, res: Response) => {
  try {
    const matchInstance = await match.findById(req.params.id);
    if (!matchInstance)
      return res.status(404).json({ message: "Match not found" });

    matchInstance.status = "finished";
    await matchInstance.save();
    res.json({ message: "Match ended", match: matchInstance });
  } catch (error) {
    res.status(500).json({ message: "Error ending match", error });
  }
};

// // --- Get all matches ---

// // export const startMatch = (req: Request, res: Response) => {
// //   const match = matches.find((m) => m.id === parseInt(req.params.id));
// //   if (!match) return res.status(404).json({ message: "Match not found" });

// //   match.status = "LIVE";
// //   res.json({ message: "Match started", match });
// // };

// // // --- Add an event ---
// // export const addEvent = (req: Request, res: Response) => {
// //   const match = matches.find((m) => m.id === parseInt(req.params.id));
// //   if (!match) return res.status(404).json({ message: "Match not found" });

// //   const event: MatchEvent = req.body; // { time, type, team, player }
// //   match.events.push(event);

// //   // For SSE: pushEvent function will broadcast to connected clients
// //   if (match.pushEvent) match.pushEvent(event);

// //   res.json({ message: "Event added", event });
// // };

// // // --- End a match ---
// // export const endMatch = (req: Request, res: Response) => {
// //   const match = matches.find((m) => m.id === parseInt(req.params.id));
// //   if (!match) return res.status(404).json({ message: "Match not found" });

// //   match.status = "FINISHED";
// //   res.json({ message: "Match ended", match });
// // };

// // // --- Get all matches ---
// // export const getAllMatches = (req: Request, res: Response) => {
// //   res.json(matches);
// // };
