const express = require("express");
const app = express();
const port = process.env.PORT || 8080;

// Health check endpoint
app.get("/healthz", (req, res) => {
  res.send("ok");
});

app.get("/testing", (req, res) => {
  res.send("hello from testing");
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
