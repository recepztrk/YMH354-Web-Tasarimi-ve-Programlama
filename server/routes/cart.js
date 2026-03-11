const express = require('express');
const Cart = require('../models/Cart');
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

// Sepet getir
router.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json(cart || { userId: req.params.userId, items: [] });
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası", details: err });
  }
});

// Sepete ürün ekle
router.post('/:userId', async (req, res) => {
  const { productId, quantity } = req.body;

  try {
    let cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      cart = new Cart({ userId: req.params.userId, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.productId === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası", details: err });
  }
});

// Ürün miktarını güncelle
router.put('/:userId', async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || quantity == null) {
    return res.status(400).json({ error: "productId ve quantity gereklidir" });
  }

  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) return res.status(404).json({ error: "Sepet bulunamadı" });

    const itemIndex = cart.items.findIndex(item => item.productId === productId);
    if (itemIndex === -1) return res.status(404).json({ error: "Ürün sepette bulunamadı" });

    if (quantity < 1) {
      // Miktar 1'in altına düştüyse ürünü çıkar
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası", details: err });
  }
});

// Sepetten ürün sil
router.delete('/:userId/:productId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) return res.status(404).json({ error: "Sepet bulunamadı" });

    cart.items = cart.items.filter(item => item.productId !== req.params.productId);
    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası", details: err });
  }
});

// Sepeti tamamen sil
router.delete("/:userId", authMiddleware, async (req, res) => {
  const { userId } = req.params;

  try {
    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ error: "Sepet bulunamadı" });
    }

    await Cart.deleteOne({ _id: cart._id });

    res.json({ message: "Sepet başarıyla sıfırlandı / silindi" });
  } catch (err) {
    console.error("Sepet silme hatası:", err);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

module.exports = router;
