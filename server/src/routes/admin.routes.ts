// routes/match.routes.ts
import { Router } from "express";
import {  addEvent, createMatch, endMatch, getAllMatches, startMatch } from "../controller/admin.controller";

const router = Router();

// POST /admin/assign-teams
router.post("/matches", createMatch);
router.post("/matches/:_id/start", startMatch);
router.post("/matches/:_id/event", addEvent);
router.get("/matches", getAllMatches);


export default router;
