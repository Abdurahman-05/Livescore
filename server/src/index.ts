import  matchRoutes from './routes/admin.routes';
import express , { Request, Response } from 'express';
import * as dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import userRoutes from './routes/user.route';

dotenv.config();

const app = express();
const port: number = 8000;


app.use(express.json());

app.use(cors());
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World with TypeScript!');
});

app.use("/api/admin", matchRoutes);
app.use("/api/stream", userRoutes);

mongoose.connect(process.env.DATABASE_URL || "")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

