function calculateFishingScore({
  pressure,
  pressureTrend,
  windSpeed,
  cloudCover,
  moonIllumination,
  tideState,
}) {
  let score = 50;
  const reasons = [];

  if (pressureTrend === "stable" || pressureTrend === "falling_slowly") {
    score += 20;
    reasons.push("stable pressure");
  } else if (pressureTrend === "rising_fast") {
    score -= 15;
    reasons.push("rapidly rising pressure");
  }

  if (tideState === "moving") {
    score += 15;
    reasons.push("moving tide");
  }
  if (windSpeed >= 5 && windSpeed <= 15) {
    score += 10;
    reasons.push("light winds");
  } else if (windSpeed > 25) {
    score -= 15;
    reasons.push("strong winds");
  }
  if (cloudCover >= 40 && cloudCover <= 80) {
    score += 10;
    reasons.push("good cloud cover");
  }

  const moonBoost = Math.abs(moonIllumination - 50) / 50;

  score = Math.max(0, Math.min(100, Math.round(score)));

  return { score, reasons };
}

module.exports = { calculateFishingScore };
