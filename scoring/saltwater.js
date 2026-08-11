function calculateSaltwaterScore(data) {
  let score = 50;
  const reasons = [];

  if (
    data.pressureTrend === "stable" ||
    data.pressureTrend === "falling_slowly"
  ) {
    score += 20;
    reasons.push("Stable pressure");
  }

  if (data.tideState === "moving") {
    score += 15;
    reasons.push("Moving tide");
  }

  if (data.windSpeed >= 5 && data.windSpeed <= 15) {
    score += 10;
    reasons.push("Light winds");
  }

  if (data.windSpeed > 25) {
    score -= 15;
    reasons.push("Strong winds");
  }

  if (data.cloudCover >= 40 && data.cloudCover <= 80) {
    score += 10;
    reasons.push("Good cloud cover");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  return {
    score,
    reasons,
  };
}

module.exports = calculateSaltwaterScore;
