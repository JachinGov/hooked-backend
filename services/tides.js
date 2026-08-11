const axios = require("axios");

async function getTides(lat, lng) {
  const response = await axios.get(
    "https://api.stormglass.io/v2/tide/extremes/point",
    {
      params: {
        lat,
        lng,
      },
      headers: {
        Authorization: process.env.STORMGLASS_API_KEY,
      },
    },
  );

  return response.data;
}

module.exports = {
  getTides,
};

function parseTide(tides) {
  const now = new Date();

  const upcoming = tides.data.find((t) => new Date(t.time) > now);

  if (!upcoming) {
    return {
      state: "unknown",
      next: null,
    };
  }

  return {
    state: upcoming.type, // "high" or "low"
    next: upcoming.time,
  };
}

module.exports = {
  getTides,
  parseTide,
};
