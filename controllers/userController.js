import db from "../config/db.js";

// GET all users
export const getUsers = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Users");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// ADD user
export const addUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    await db.query(
      "INSERT INTO Users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password]
    );

    res.json({ message: "User added ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};

// DELETE user
export const deleteUser = async (req, res) => {
  const id = req.params.id;

  try {
    await db.query(
      "DELETE FROM Users WHERE user_id = ?",
      [id]
    );

    res.json({ message: "User deleted ✅" });
  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};