// services/scoring.js

function calculateFishingScore({
  pressure,
  pressureTrend,
  windSpeed,
  cloudCover,
  moonIllumination,
  tideState,
}) {
  let score = 50; // start neutral
  const reasons = [];

  // Pressure (highest weight)
  if (pressureTrend === "stable" || pressureTrend === "falling_slowly") {
    score += 20;
    reasons.push("stable pressure");
  } else if (pressureTrend === "rising_fast") {
    score -= 15;
    reasons.push("rapidly rising pressure");
  }

  // Tide (second highest weight, saltwater only)
  if (tideState === "moving") {
    // within ~2hrs of a high/low
    score += 15;
    reasons.push("moving tide");
  }

  // Wind
  if (windSpeed >= 5 && windSpeed <= 15) {
    score += 10;
    reasons.push("light winds");
  } else if (windSpeed > 25) {
    score -= 15;
    reasons.push("strong winds");
  }

  // Cloud cover
  if (cloudCover >= 40 && cloudCover <= 80) {
    score += 10;
    reasons.push("good cloud cover");
  }

  // Moon phase (lowest weight)
  const moonBoost = Math.abs(moonIllumination - 50) / 50; // closer to 0% or 100% = bigger boost
  score += moonBoost * 5;

  score = Math.max(0, Math.min(100, Math.round(score)));

  return { score, reasons };
}

module.exports = { calculateFishingScore };
