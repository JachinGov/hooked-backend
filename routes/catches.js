const express = require("express");
const db = require("../db");
const verifyToken = require("../middleware/verifyToken");

const router = express.Router();

// CREATE A CATCH
router.post("/", verifyToken, async (req, res) => {
  try {
    const { spotId, species, weight, length, notes } = req.body;

    if (!spotId || !species) {
      return res.status(400).json({
        error: "Spot and species are required",
      });
    }

    // Make sure the spot belongs to this user
    const spotResult = await db.query(
      `
      SELECT *
      FROM spots
      WHERE id = $1
      AND user_id = $2
      `,
      [spotId, req.userId],
    );

    if (spotResult.rows.length === 0) {
      return res.status(404).json({
        error: "Spot not found",
      });
    }

    const result = await db.query(
      `
      INSERT INTO catches (
        user_id,
        spot_id,
        species,
        weight,
        length,
        caught_at,
        notes
      )
      VALUES ($1, $2, $3, $4, $5, NOW(), $6)
      RETURNING *
      `,
      [
        req.userId,
        spotId,
        species,
        weight || null,
        length || null,
        notes || null,
      ],
    );

    console.log("🎣 Catch created:", result.rows[0]);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Create catch error:", err);

    res.status(500).json({
      error: "Could not save catch",
    });
  }
});

// GET ALL USER CATCHES
// routes/catches.js
router.get("/", verifyToken, async (req, res) => {
  try {
    const result = await db.query(
      `
      SELECT 
        catches.*,
        spots.name AS spot_name
      FROM catches
      LEFT JOIN spots 
        ON catches.spot_id::text = spots.id::text
      WHERE catches.user_id::text = $1::text
      ORDER BY catches.caught_at DESC
      `,
      [String(req.userId)],
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Get catches error:", err);
    res.status(500).json({ error: "Could not load catches" });
  }
});

module.exports = router;
