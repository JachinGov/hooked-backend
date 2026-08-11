function parseWeather(weather) {
  const current = weather.hours[0];

  return {
    airTemperature: current.airTemperature?.sg ?? null,
    pressure: current.pressure?.sg ?? null,
    windSpeed: current.windSpeed?.sg ?? null,
    windDirection: current.windDirection?.sg ?? null,
    cloudCover: current.cloudCover?.sg ?? null,
  };
}

module.exports = {
  parseWeather,
};
