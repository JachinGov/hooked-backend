const axios = require("axios");

async function getWeather(lat, lng) {
  try {
    const response = await axios.get(
      "https://api.stormglass.io/v2/weather/point",
      {
        params: {
          lat,
          lng,
          params: "airTemperature,pressure,cloudCover,windSpeed,windDirection",
        },
        headers: {
          Authorization: process.env.STORMGLASS_API_KEY,
        },
      },
    );

    return response.data;
  } catch (err) {
    console.error("Stormglass Error:");

    if (err.response) {
      console.log(err.response.data);
    } else {
      console.log(err.message);
    }

    throw err;
  }
}

module.exports = {
  getWeather,
};
