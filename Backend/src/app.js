import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route.js";
import morgan from "morgan";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5000"],
    credentials: true,
}));
app.use(cookieParser());
app.use(morgan("dev"));


// Routes

app.use("/api/auth", authRouter);

export default app;