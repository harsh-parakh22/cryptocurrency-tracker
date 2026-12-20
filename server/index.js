const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const { db } = require("./firebaseAdmin");
const { verifyAuth, requireAdmin } = require("./middleware/auth");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "*",
  })
);
app.use(express.json());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api/", apiLimiter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email, and message are required" });
  }
  try {
    const docRef = await db.collection("messages").add({
      name: String(name).trim(),
      email: String(email).trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
    });
    return res.status(201).json({ id: docRef.id, status: "received" });
  } catch (err) {
    return res.status(500).json({ error: "Failed to save message" });
  }
});

app.get("/api/admin/users", verifyAuth, requireAdmin, async (req, res) => {
  try {
    const snapshot = await db.collection("users").get();
    const users = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return res.json({ users });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.get("/api/admin/messages", verifyAuth, requireAdmin, async (req, res) => {
  try {
    const snapshot = await db.collection("messages").get();
    const messages = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return res.json({ messages });
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch messages" });
  }
});

app.delete("/api/admin/messages/:id", verifyAuth, requireAdmin, async (req, res) => {
  try {
    await db.collection("messages").doc(req.params.id).delete();
    return res.json({ deleted: true });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete message" });
  }
});

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
