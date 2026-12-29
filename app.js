import "dotenv/config";
import path from "node:path";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import authRouter from "./routes/auth.js";
import todoRouter from "./routes/todos.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";

const app = express();
const publicDir = path.join(import.meta.dirname, "public");

// Azure puts one proxy in front of the app
app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    credentials: true,
    origin: new RegExp(process.env.FRONTEND_ORIGIN || "http://localhost:5173"),
  }),
);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes. The /api prefix keeps them separate from the React routes.
app.use("/api/auth", authRouter);
app.use("/api/todos", todoRouter);

// React build (created by "npm run build")
app.use(express.static(publicDir));

// Every other page is handled by React Router, except unknown /api routes
app.get("/{*path}", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.join(publicDir, "index.html"));
});

// not found
app.use(notFoundHandler);

// error handling
app.use(errorHandler);
export default app;
