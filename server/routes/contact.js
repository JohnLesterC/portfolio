const express = require("express");
const router = express.Router();
const { Resend } = require("resend");
const mongoose = require("mongoose");
const Contact = require("../models/Contact");

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple in-memory rate limit: max submissions per IP per window.
// Resets when the server restarts, which is fine for a low-traffic contact form.
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

// Escape HTML to prevent injection in email body
function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// POST /api/contact
router.post("/", async (req, res) => {
  // Honeypot: real users never fill the hidden "website" field. Pretend success for bots.
  if (req.body.website) {
    return res.status(201).json({ success: true });
  }

  if (isRateLimited(req.ip)) {
    return res
      .status(429)
      .json({ error: "Too many messages sent. Please try again later or email me directly." });
  }

  const name = String(req.body.name || "")
    .trim()
    .slice(0, 100);
  const email = String(req.body.email || "")
    .trim()
    .slice(0, 200);
  const projectType = String(req.body.projectType || "General inquiry")
    .trim()
    .slice(0, 100);
  const message = String(req.body.message || "")
    .trim()
    .slice(0, 2000);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email address." });
  }
  // Send email via Resend
  let sendError;
  try {
    ({ error: sendError } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "johnlestercamit@gmail.com",
      reply_to: email,
      subject: `New ${esc(projectType)} enquiry from ${esc(name)}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px">
          <h2 style="color:#6d28d9">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${esc(name)}</p>
          <p><strong>Email:</strong> <a href="mailto:${esc(email)}">${esc(email)}</a></p>
          <p><strong>Project type:</strong> ${esc(projectType)}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0">
          <p style="white-space:pre-wrap">${esc(message)}</p>
        </div>
      `,
    }));
  } catch (err) {
    sendError = err;
  }

  if (sendError) {
    console.error("Resend error:", sendError);
    return res
      .status(500)
      .json({ error: "Failed to send message. Please try again." });
  }

  // Persist to MongoDB only when connected. Without a connection, Mongoose would
  // buffer the write and hold the response for ~10 seconds before failing.
  if (mongoose.connection.readyState === 1) {
    try {
      await Contact.create({ name, email, projectType, message });
    } catch (err) {
      console.warn("Could not save contact message:", err.message);
    }
  }

  res.status(201).json({ success: true });
});

module.exports = router;
