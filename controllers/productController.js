import db from "../config/db.js";

// GET all products
export const getProducts = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Products");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// ADD product
export const addProduct = async (req, res) => {
  const { name, category, price, stock, supplier_id } = req.body;

  try {
    await db.query(
      "INSERT INTO Products (name, category, price, stock, supplier_id) VALUES (?, ?, ?, ?, ?)",
      [name, category, price, stock, supplier_id]
    );

    res.json({ message: "Product added ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// DELETE product
export const deleteProduct = async (req, res) => {
  const id = req.params.id;

  try {
    await db.query(
      "DELETE FROM Products WHERE product_id = ?",
      [id]
    );

    res.json({ message: "Product deleted ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};