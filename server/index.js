const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Behind Render's proxy, trust the first hop so req.ip is the real client (used for rate limiting).
app.set("trust proxy", 1);

// CLIENT_URL can be a comma-separated list of exact origins, e.g.
// "https://johnlesterc.github.io,http://localhost:5173"
const allowedOrigins = (
  process.env.CLIENT_URL || "https://johnlesterc.github.io,http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no Origin header (e.g. curl, health checks).
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(null, false);
    },
  }),
);
app.use(express.json());

// Routes
app.use("/api/contact", require("./routes/contact"));

// Health check
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Start server immediately — MongoDB is optional
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Connect to MongoDB if URI is set (used to persist messages)
if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) =>
      console.warn(
        "MongoDB unavailable (messages will not be persisted):",
        err.message,
      ),
    );
}
