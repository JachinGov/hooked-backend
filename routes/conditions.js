const express = require("express");
const { calculateScore } = require("../scoring");
const { parseWeather } = require("../services/weatherParser");
const db = require("../db");
const verifyToken = require("../middleware/verifyToken");
const { getWeather } = require("../services/stormglass");
const { getMoon } = require("../services/moon");
const { getPressureTrend } = require("../services/pressure");

const router = express.Router();

router.get("/:spotId", verifyToken, async (req, res) => {
  console.log("✅ Conditions endpoint hit");

  try {
    const { spotId } = req.params;

    console.log("Spot ID:", spotId);

    // --------------------------------
    // 1. Get spot from database
    // --------------------------------

    const result = await db.query(
      `SELECT *
       FROM spots
       WHERE id = $1
       AND user_id = $2`,
      [spotId, req.userId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Spot not found",
      });
    }

    const spot = result.rows[0];

    console.log("Spot:", spot);

    // --------------------------------
    // 2. Get weather from Stormglass
    // --------------------------------

    const weather = await getWeather(spot.latitude, spot.longitude);

    console.log("✅ Weather received");

    // --------------------------------
    // 3. Parse weather
    // --------------------------------

    const conditions = parseWeather(weather);

    console.log("✅ Weather parsed:", conditions);

    // --------------------------------
    // 4. Calculate pressure trend
    // --------------------------------

    const pressureTrend = getPressureTrend(weather.hours);

    console.log("✅ Pressure trend:", pressureTrend);

    // --------------------------------
    // 5. Get moon information
    // --------------------------------

    const moon = getMoon(spot.latitude, spot.longitude);

    console.log("✅ Moon calculated:", moon);

    // --------------------------------
    // 6. Tide
    // --------------------------------
    // Temporary until we add a tide service.
    // We are NOT calling a tide API yet.

    const tideState = "unknown";

    console.log("🌊 Tide state:", tideState);

    // --------------------------------
    // 7. Calculate fishing score
    // --------------------------------

    const fishing = calculateScore(spot, {
      ...conditions,

      pressureTrend,

      moonIllumination: moon.illumination,

      tideState,
    });

    console.log("✅ Fishing score calculated:", fishing);

    // --------------------------------
    // 8. Send response to app
    // --------------------------------

    res.json({
      score: fishing.score,
      reasons: fishing.reasons,
      pressureTrend,
      tideState,
      moon,
      weather: conditions,
    });
  } catch (err) {
    console.error("❌ Conditions error:");
    console.error(err);

    res.status(500).json({
      error: "Could not load conditions",
    });
  }
});

module.exports = router;
