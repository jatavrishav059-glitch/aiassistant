import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

import { chatController } from "./controllers/chat_controller.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(
  helmet({
    crossOriginResourcePolicy: false
  })
);

app.use(
  cors({
    origin: [
      "https://your-domain.com"
    ],
    methods: ["POST"],
    credentials: false
  })
);

app.use(express.json({ limit: "1mb" }));

app.use(morgan("combined"));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false
});

app.use(limiter);

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "MJ Backend"
  });
});

app.post("/api/chat", chatController);

app.use((err, req, res, next) => {

  console.error(err);

  res.status(500).json({
    error: "Internal Server Error"
  });

});

app.listen(PORT, () => {

  console.log(`MJ Backend running on port ${PORT}`);

});
