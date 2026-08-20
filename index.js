const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

const authRoutes = require("./routes/auth");
const spotsRoutes = require("./routes/spots");
const conditionsRoutes = require("./routes/conditions");
const catchesRoutes = require("./routes/catches");

app.use("/auth", authRoutes);
app.use("/spots", spotsRoutes);
app.use("/conditions", conditionsRoutes);
app.use("/catches", catchesRoutes);

app.get("/api/test", (req, res) => {
  res.json({ message: "Hello from the backend!" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is flying on port ${PORT}`);
});
