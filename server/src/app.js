import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import { notFound } from "./middlewares/notFound.js";
import { errorHandler } from "./middlewares/errorHandler.js";
const app = express();

app.use(express.json());
app.use(cookieParser()); 
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});


app.use("/api/auth", authRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;