const { admin } = require("../firebaseAdmin");

const ADMIN_EMAIL = "harshparakh.me@gmail.com";

async function verifyAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing or invalid Authorization header" });
  }

  const token = authHeader.split("Bearer ")[1];
  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const isAdmin =
    Boolean(req.user.admin) || req.user.email === ADMIN_EMAIL;
  if (!isAdmin) {
    return res.status(403).json({ error: "Forbidden: Admin access required" });
  }
  return next();
}

module.exports = { verifyAuth, requireAdmin };
