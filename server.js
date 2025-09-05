const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Health check endpoint
app.get("/healthz", (req, res) => {
  res.send("ok");
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    name: "apprunner-demo",
    env: process.env.APP_ENV || "nitin-production",
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
