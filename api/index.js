import express from "express";
import pg from "pg";

const app = express();
const port = process.env.PORT || 8080;

const pool = new pg.Pool({
  host: process.env.POSTGRES_HOST || "db",
  port: Number(process.env.POSTGRES_PORT || 5432),
  user: process.env.POSTGRES_USER || "lab",
  password: process.env.POSTGRES_PASSWORD || "labpass",
  database: process.env.POSTGRES_DB || "labdb",
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/time", async (_req, res) => {
  try {
    const r = await pool.query("SELECT NOW() as now;");
    res.json({ now: r.rows[0].now });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(port, () => {
  console.log(`API running on port ${port}`);
});