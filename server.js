import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/products", productRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000 🔥");
});