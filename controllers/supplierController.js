import db from "../config/db.js";

// GET all suppliers
export const getSuppliers = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Suppliers");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// ADD supplier
export const addSupplier = async (req, res) => {
  const { name, contact } = req.body;

  try {
    await db.query(
      "INSERT INTO Suppliers (name, contact) VALUES (?, ?)",
      [name, contact]
    );

    res.json({ message: "Supplier added ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// DELETE supplier
export const deleteSupplier = async (req, res) => {
  const id = req.params.id;

  try {
    await db.query(
      "DELETE FROM Suppliers WHERE supplier_id = ?",
      [id]
    );

    res.json({ message: "Supplier deleted ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};