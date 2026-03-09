import app from "./app.js";
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Flat from "./models/Flat.js";
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;

// Connect to MongoDB
connectDB();

// Seed logic
const seedData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const hashedPassword = bcrypt.hashSync("A@143", 10);
      const admin = new User({ name: "System Admin", email: "Admin@123", password: hashedPassword, role: "admin" });
      await admin.save();
      
      const userPassword = bcrypt.hashSync("user123", 10);
      const user = new User({ name: "John Doe", email: "user@example.com", password: userPassword, role: "user" });
      await user.save();

      const flats = [
        { title: "Modern Studio in Downtown", price: 1200, location: "New York", bhk: 1, imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800", description: "Beautiful flat with all modern amenities.", amenities: "WiFi, Parking, Gym" },
        { title: "Spacious 2BHK with Balcony", price: 2500, location: "Los Angeles", bhk: 2, imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800", description: "Beautiful flat with all modern amenities.", amenities: "WiFi, Parking, Gym" },
        { title: "Luxury Penthouse", price: 5000, location: "Miami", bhk: 3, imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800", description: "Beautiful flat with all modern amenities.", amenities: "WiFi, Parking, Gym" },
        { title: "Cozy Apartment near Park", price: 1800, location: "Chicago", bhk: 1, imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800", description: "Beautiful flat with all modern amenities.", amenities: "WiFi, Parking, Gym" }
      ];

      await Flat.insertMany(flats);
      console.log("Database seeded successfully");
    } else {
      const adminExists = await User.findOne({ email: "Admin@123" });
      if (!adminExists) {
        const hashedPassword = bcrypt.hashSync("A@143", 10);
        const admin = new User({ name: "System Admin", email: "Admin@123", password: hashedPassword, role: "admin" });
        await admin.save();
      }
    }
  } catch (error) {
    console.error("Seeding error:", error);
  }
};

seedData();

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, the backend structure is different, adjust paths
    const distPath = path.resolve(__dirname, "../../dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
