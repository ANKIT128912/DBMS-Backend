import db from "../config/db.js";

// GET all products
export const getProducts = (req, res) => {
  const sql = "SELECT * FROM Products";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// ADD product
export const addProduct = (req, res) => {
  const { name, category, price, stock } = req.body;

  const sql = "INSERT INTO Products (name, category, price, stock) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, category, price, stock], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product added ✅" });
  });
};

// DELETE product
export const deleteProduct = (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM Products WHERE product_id = ?";

  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Product deleted ✅" });
  });
};