const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");  // Token kontrolü

// Sipariş oluştur
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "Sipariş ürünleri boş olamaz." });
    }

    const totalPrice = items.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    const order = new Order({
      user: req.user.id,
      items,
      shippingAddress,
      totalPrice
    });

    await order.save();

    res.status(201).json({
      message: "Sipariş oluşturuldu.",
      order
    });
  } catch (err) {
    console.error("Sipariş oluşturma hatası:", err);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

router.get("/user/:id", authMiddleware, async (req, res) => {
  try {
    // Güvenlik için token'dan gelen id ile parametre id uyuşuyor mu kontrol et
    if (req.user.id !== req.params.id) {
      return res.status(403).json({ error: "Yetkisiz erişim." });
    }

    const orders = await Order.find({ user: req.params.id })
      .sort({ createdAt: -1 })
      .select("-__v");
    
    res.json(orders);
  } catch (err) {
    console.error("Siparişleri getirme hatası:", err);
    res.status(500).json({ error: "Sunucu hatası." });
  }
});


module.exports = router;