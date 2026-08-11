function getPressureTrend(hours) {
  if (!hours || hours.length < 4) {
    return "stable";
  }

  const first = hours[0].pressure.sg;
  const last = hours[3].pressure.sg;

  const difference = last - first;

  if (difference >= 3) {
    return "rising_fast";
  }

  if (difference >= 1) {
    return "rising_slowly";
  }

  if (difference <= -3) {
    return "falling_fast";
  }

  if (difference <= -1) {
    return "falling_slowly";
  }

  return "stable";
}

module.exports = {
  getPressureTrend,
};
