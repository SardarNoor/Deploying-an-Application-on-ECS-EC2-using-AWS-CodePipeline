const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "ECS UI Demo Application";
const ENVIRONMENT = process.env.ENVIRONMENT || "dev";

// In-memory demo data
const messages = [];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/public", express.static(path.join(__dirname, "public")));

// Health endpoint for ALB Target Group health checks
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    app: APP_NAME,
    env: ENVIRONMENT,
    time: new Date().toISOString()
  });
});

// UI routes
app.get("/", (req, res) => {
  res.render("index", {
    appName: APP_NAME,
    environment: ENVIRONMENT,
    messages: messages.slice().reverse(),
    now: new Date().toLocaleString()
  });
});

app.post("/message", (req, res) => {
  const text = (req.body.text || "").trim();
  if (text.length > 0) {
    messages.push({
      text,
      createdAt: new Date().toISOString()
    });
  }
  res.redirect("/");
});

app.get("/about", (req, res) => {
  res.render("about", {
    appName: APP_NAME,
    environment: ENVIRONMENT
  });
});

app.get("/metrics", (req, res) => {
  res.render("metrics", {
    appName: APP_NAME,
    environment: ENVIRONMENT,
    totalMessages: messages.length,
    uptimeSeconds: process.uptime().toFixed(0),
    memoryMb: (process.memoryUsage().rss / (1024 * 1024)).toFixed(1)
  });
});

// 404
app.use((req, res) => {
  res.status(404).send("Not Found");
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
