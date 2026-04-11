import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";
import "./config/db.js";

dotenv.config();

const app = express();

// CORS for frontend
app.use(cors({
  origin: "https://dbms-frontend-umber.vercel.app",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.options("*", cors());

// middleware
app.use(express.json());

// routes
app.use("/api/products", productRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API running 🚀");
});

export default app;