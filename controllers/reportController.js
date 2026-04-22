import db from "../config/db.js";

export const getFullReport = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        o.order_id,
        u.name AS user_name,
        p.name AS product_name,
        s.name AS supplier_name,
        o.quantity,
        o.order_type,
        o.date
      FROM Orders o
      JOIN Users u ON o.user_id = u.user_id
      JOIN Products p ON o.product_id = p.product_id
      JOIN Suppliers s ON p.supplier_id = s.supplier_id
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};
