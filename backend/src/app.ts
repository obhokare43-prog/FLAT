import express from "express";
import authRoutes from "./routes/authRoutes.js";
import flatRoutes from "./routes/flatRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

const app = express();

app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/flats", flatRoutes);
app.use("/api/bookings", bookingRoutes);

export default app;
