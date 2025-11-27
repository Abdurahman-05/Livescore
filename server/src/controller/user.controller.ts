// controllers/match.controller.ts
import { Request, Response } from "express";
import match from "../models/match.model";


export const streamAllMatches = async (req: Request, res: Response) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  
  const interval = setInterval(async () => {
    
    const matches = await match.find();
    res.write(`data: ${JSON.stringify({ type: "matches", payload: matches })}\n\n`);
    
  }, 5000);

  req.on("close", () => {
    clearInterval(interval);
    console.log("SSE closed: /stream/matches");
  });
};




export const streamSingleMatch = async (req: Request, res: Response) => {
  const matchId = req.params.id;
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const interval = setInterval(async () => {
    
    const matches = await match.findById(matchId);
    res.write(`data: ${JSON.stringify({ type: "matches", payload: matches })}\n\n`);
    
  }, 5000);
    
  
 req.on("close", () => {
    clearInterval(interval);
    console.log("SSE closed: /stream/matches");
  });
};



