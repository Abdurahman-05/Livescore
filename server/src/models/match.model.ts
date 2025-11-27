// import { Schema, model } from "mongoose";
import mongoose, { Schema, Document } from "mongoose";

interface IEvent {  
  time:string;      // Minute of the match
  type: string;         // goal, yellow, red, substitution, etc.
  player: string;
  team: string;         // "home" or "away"
  description: string;
}

interface IMatch extends Document {
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: "not_started" | "live" | "finished";
  matchTime: number;    // Current minute
  league: string;
  venue: string;
  date: Date;
  events: IEvent[];
}

const EventSchema: Schema<IEvent> = new Schema({
  time: { type: String, required: true },
  type: { type: String, required: true },
  player: { type: String, required: true },
  team: { type: String, required: true },
  description: { type: String, required: true },
});

const MatchSchema: Schema<IMatch> = new Schema({
  homeTeam: { type: String, required: true },
  awayTeam: { type: String, required: true },
  homeScore: { type: Number, default: 0 },
  awayScore: { type: Number, default: 0 },
  status: { type: String, enum: ["not_started", "live", "finished","scheduled"], default: "not_started" },
  matchTime: { type: Number, default: 0 },
  league: { type: String },
  venue: { type: String },
  date: { type: Date },
  events: { type: [EventSchema], default: [] },
}, { timestamps: true });

export default mongoose.model<IMatch>("Match", MatchSchema);
