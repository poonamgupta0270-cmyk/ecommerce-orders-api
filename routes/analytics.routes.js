import express from "express";
import fs from "fs";

const router = express.Router();
const readDB = () => JSON.parse(fs.readFileSync("db.json"));

// 1️⃣ All Orders
router.get("/allorders", (req, res) => {
  const db = readDB();
  res.json({ count: db.orders.length, orders: db.orders });
});

// 2️⃣ Cancelled Orders
router.get("/cancelled-orders", (req, res) => {
  const cancelled = readDB().orders.filter(o => o.status === "cancelled");
  res.json({ count: cancelled.length, orders: cancelled });
});

// 3️⃣ Shipped Orders
router.get("/shipped", (req, res) => {
  const shipped = readDB().orders.filter(o => o.status === "shipped");
  res.json({ count: shipped.length, orders: shipped });
});

// 4️⃣ Total Revenue by Product
router.get("/total-revenue/:productId", (req, res) => {
  const db = readDB();
  const product = db.products.find(p => p.id == req.params.productId);

  const revenue = db.orders
    .filter(o => o.productId == req.params.productId && o.status !== "cancelled")
    .reduce((sum, o) => sum + o.quantity * product.price, 0);

  res.json({ totalRevenue: revenue });
});

// 5️⃣ Overall Revenue
router.get("/alltotalrevenue", (req, res) => {
  const db = readDB();

  const revenue = db.orders
    .filter(o => o.status !== "cancelled")
    .reduce((sum, o) => {
      const product = db.products.find(p => p.id === o.productId);
      return sum + o.quantity * product.price;
    }, 0);

  res.json({ totalRevenue: revenue });
});

export default router;
