import db from "../config/db.js";

// GET all orders
export const getOrders = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Orders");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// ADD order
export const addOrder = async (req, res) => {
  const { product_id, user_id, quantity, order_type, date } = req.body;

  try {
    await db.query(
      "INSERT INTO Orders (product_id, user_id, quantity, order_type, date) VALUES (?, ?, ?, ?, ?)",
      [product_id, user_id, quantity, order_type, date]
    );

    res.json({ message: "Order added ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// DELETE order
export const deleteOrder = async (req, res) => {
  const id = req.params.id;

  try {
    await db.query(
      "DELETE FROM Orders WHERE order_id = ?",
      [id]
    );

    res.json({ message: "Order deleted ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};