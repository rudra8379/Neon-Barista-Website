import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock database for orders
  const orders: any[] = [];

  // API routes
  app.post("/api/orders", (req, res) => {
    const { items, total, customer } = req.body;
    const newOrder = {
      id: Math.random().toString(36).substr(2, 9),
      items,
      total,
      customer,
      status: "pending",
      createdAt: new Date(),
    };
    orders.push(newOrder);
    console.log("New Order Received:", newOrder);
    res.status(201).json({ success: true, order: newOrder });
  });

  app.get("/api/orders", (req, res) => {
    res.json(orders);
  });

  app.get("/api/orders/:email", (req, res) => {
    const { email } = req.params;
    const userOrders = orders.filter(o => o.customer.email.toLowerCase() === email.toLowerCase());
    res.json(userOrders);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
