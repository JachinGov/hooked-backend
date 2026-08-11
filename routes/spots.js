const express = require("express");
const db = require("../db");
const verifyToken = require("../middleware/verifyToken"); // see Part 2
const router = express.Router();

// CREATE a spot
router.post("/", verifyToken, async (req, res) => {
  const { name, latitude, longitude, water_type, notes } = req.body;
  const userId = req.userId; // set by verifyToken middleware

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

// LIST spots for the logged-in user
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

// GET one spot by id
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

module.exports = router;
