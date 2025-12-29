const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

router.post("/order", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: "Order saved" });
  } catch (err) {
    res.status(500).json({ error: err });
  }
});

module.exports = router;
