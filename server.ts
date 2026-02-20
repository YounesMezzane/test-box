import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("orders.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phone TEXT,
    address TEXT,
    city TEXT,
    notes TEXT,
    items TEXT,
    total REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Admin Login
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    
    if (password === adminPassword) {
      res.json({ success: true, token: "admin-session-token" });
    } else {
      res.status(401).json({ error: "Invalid password" });
    }
  });

  // API Routes
  app.post("/api/orders", (req, res) => {
    const { name, phone, address, city, notes, items, total } = req.body;
    try {
      const stmt = db.prepare(`
        INSERT INTO orders (name, phone, address, city, notes, items, total)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      stmt.run(name, phone, address, city, notes, JSON.stringify(items), total);
      res.json({ success: true });
    } catch (error) {
      console.error("Error saving order:", error);
      res.status(500).json({ error: "Failed to save order" });
    }
  });

  // Admin API: Get all orders as JSON
  app.get("/api/admin/orders", (req, res) => {
    try {
      const orders = db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // Admin API: Export as CSV
  app.get("/api/admin/export", (req, res) => {
    try {
      const orders = db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
      const header = "ID,Date,Name,Phone,City,Address,Total,Items,Notes\n";
      const rows = (orders as any[]).map(o => {
        const items = JSON.parse(o.items).map((i: any) => `${i.name} (x${i.quantity})`).join("; ");
        return `${o.id},"${o.created_at}","${o.name}","${o.phone}","${o.city}","${o.address}",${o.total},"${items}","${o.notes || ""}"`;
      }).join("\n");
      
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", "attachment; filename=orders.csv");
      res.send(header + rows);
    } catch (error) {
      res.status(500).send("Export failed");
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
