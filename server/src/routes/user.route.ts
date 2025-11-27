// routes/match.routes.ts
import { Router } from "express";
import { streamAllMatches, streamSingleMatch } from "../controller/user.controller";


const router = Router();

// POST /admin/assign-teams
// router.post("/matches", createMatch);
// router.post("/matches/:id/start", startMatch);
// router.post("/matches/:id/event", addEvent);
// // router.post("/matches/:id/end", endMatch);
// router.get("/matches", getAllMatches);
router.get("/matches", streamAllMatches);
router.get("/matches/:id", streamSingleMatch);

export default router;
