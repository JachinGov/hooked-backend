const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// This allows your server to read JSON bodies sent from your React / Mobile apps
app.use(express.json());

// Your first endpoint / route
app.get("/api/test", (req, res) => {
  res.json({ message: "Hello from the backend!" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is flying on port ${PORT}`);
});
