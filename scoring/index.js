const saltwater = require("./saltwater");
const freshwater = require("./freshwater");

function calculateScore(spot, conditions) {
  if (spot.water_type === "saltwater") {
    return saltwater(conditions);
  }

  return freshwater(conditions);
}

module.exports = {
  calculateScore,
};
