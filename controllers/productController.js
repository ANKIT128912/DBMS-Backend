import db from "../config/db.js";

// GET all products
export const getProducts = (req, res) => {
  db.query("SELECT * FROM Products", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// ADD product
export const addProduct = (req, res) => {
  const { name, category, price, stock } = req.body;

  const sql = "INSERT INTO Products (name, category, price, stock) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, category, price, stock], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product added ✅" });
  });
};