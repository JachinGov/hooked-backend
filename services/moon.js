const SunCalc = require("suncalc");

function getMoonPhaseName(phase) {
  if (phase < 0.03 || phase > 0.97) return "New Moon";
  if (phase < 0.22) return "Waxing Crescent";
  if (phase < 0.28) return "First Quarter";
  if (phase < 0.47) return "Waxing Gibbous";
  if (phase < 0.53) return "Full Moon";
  if (phase < 0.72) return "Waning Gibbous";
  if (phase < 0.78) return "Last Quarter";
  return "Waning Crescent";
}

function getMoon(lat, lng) {
  const now = new Date();

  const illumination = SunCalc.getMoonIllumination(now);
  const times = SunCalc.getMoonTimes(now, lat, lng);

  return {
    illumination: Math.round(illumination.fraction * 100),
    phase: getMoonPhaseName(illumination.phase),
    rise: times.rise,
    set: times.set,
  };
}

module.exports = {
  getMoon,
};
