function calculateFreshwaterScore(data) {
  let score = 50;
  const reasons = [];

  if (
    data.pressureTrend === "stable" ||
    data.pressureTrend === "falling_slowly"
  ) {
    score += 25;
    reasons.push("Stable pressure");
  }

  if (data.waterTemperature >= 18 && data.waterTemperature <= 25) {
    score += 20;
    reasons.push("Ideal water temperature");
  }

  if (data.airTemperature >= 18 && data.airTemperature <= 30) {
    score += 10;
    reasons.push("Comfortable air temperature");
  }

  if (data.windSpeed <= 15) {
    score += 10;
    reasons.push("Calm wind");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  return {
    score,
    reasons,
  };
}

module.exports = calculateFreshwaterScore;
