const express = require("express");
const db = require("../db");
const verifyToken = require("../middleware/verifyToken");
const router = express.Router();

router.post("/", verifyToken, async (req, res) => {
  const { name, latitude, longitude, water_type, notes } = req.body;
  const userId = req.userId;

  if (!name || latitude == null || longitude == null || !water_type) {
    return res
      .status(400)
      .json({ error: "Name, location, and water type are required" });
  }

  try {
    const result = await db.query(
      `INSERT INTO spots (user_id, name, latitude, longitude, water_type, notes)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [userId, name, latitude, longitude, water_type, notes || null],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save spot" });
  }
});

router.get("/", verifyToken, async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM spots WHERE user_id = $1 ORDER BY created_at DESC",
      [req.userId],
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not fetch spots" });
  }
});

router.get("/favorite", verifyToken, async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM spots WHERE user_id = $1 AND is_favorite = TRUE LIMIT 1",
      [req.userId],
    );
    res.json(result.rows[0] || null);
  } catch (err) {
    console.error("Get favorite spot error:", err);
    res.status(500).json({ error: "Could not fetch favorite spot" });
  }
});

router.put("/:id/favorite", verifyToken, async (req, res) => {
  const { id } = req.params;

  try {
    await db.query("UPDATE spots SET is_favorite = FALSE WHERE user_id = $1", [
      req.userId,
    ]);

    const result = await db.query(
      "UPDATE spots SET is_favorite = TRUE WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, req.userId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Spot not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error setting favorite spot:", err);
    res.status(500).json({ error: "Could not set favorite spot" });
  }
});

router.get("/:id", verifyToken, async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM spots WHERE id = $1 AND user_id = $2",
      [req.params.id, req.userId],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Spot not found" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not fetch spot" });
  }
});

router.delete("/:id", verifyToken, async (req, res) => {
  const { id } = req.params;
  const userId = req.userId;

  try {
    const result = await db.query(
      "DELETE FROM spots WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, userId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Spot not found or unauthorized" });
    }

    res.json({ message: "Spot deleted successfully" });
  } catch (err) {
    console.error("Error deleting spot:", err);
    res.status(500).json({ error: "Could not delete spot" });
  }
});

module.exports = router;
