import express from "express";
import type { Request, Response } from "express";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());

// Health Check
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
