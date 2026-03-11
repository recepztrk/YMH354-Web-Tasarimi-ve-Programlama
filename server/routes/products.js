const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Tüm ürünleri getir
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

// Tek bir ürünü getir
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Ürün bulunamadı" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

// Yeni ürün oluştur
router.post("/", async (req, res) => {
  const { name, description, price, category, image } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: "Ad ve fiyat zorunludur" });
  }

  try {
    const newProduct = new Product({
      name,
      description,
      price,
      category,
      image
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

// Ürün güncelle
router.put("/:id", async (req, res) => {
  const { name, description, price, category, image } = req.body;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, price, category, image },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Ürün bulunamadı" });
    }

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

router.get("/search", async (req, res) => {
  const query = req.query.q;
  if (!query) {
    return res.status(400).json({ error: "Arama terimi gerekli" });
  }

  try {
    const products = await Product.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } }
      ]
    });
    console.log("Arama sonucu:", products);
    res.json(products);
  } catch (err) {
    console.error("Arama hatası:", err);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});


// Ürün sil
router.delete("/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ error: "Ürün bulunamadı" });
    }

    res.json({ message: "Ürün silindi" });
  } catch (err) {
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

module.exports = router;
