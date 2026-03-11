const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "senin_gizli_anahtarın"; // Gerçekte .env dosyasına koy!


router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  console.log("login middleware");

  try {
    // Şifre alanını dahil ederek kullanıcıyı bul
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ error: "Kullanıcı bulunamadı" });
    }

    // Şifreyi kontrol et
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Hatalı şifre" });
    }

    // Token oluştur
    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
        email: user.email,
        isAdmin: user.isAdmin
      },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Giriş başarılı",
      token
    });

  } catch (err) {
    console.error("Login hatası:", err);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
    console.log("Register API çağrıldı");
  try {
    // Aynı email veya username var mı kontrol et
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Bu e-posta zaten kullanılıyor." });
    }

    // Şifreyi hash'le
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Yeni kullanıcı oluştur
    const newUser = new User({
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();

    // Token oluştur
    const token = jwt.sign(
      { id: newUser._id, username: newUser.username, email: newUser.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(201).json({
      message: "Kayıt başarılı",
      token
    });

  } catch (err) {
    console.error("Kayıt hatası:", err);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});

router.get('/admin/stats', authMiddleware, async (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ error: "Yetkiniz yok" });

  const totalUsers = await User.countDocuments();
  const totalOrders = await Order.countDocuments();
  const totalRevenue = await Order.aggregate([
    { $group: { _id: null, total: { $sum: "$totalPrice" } } }
  ]);

  res.json({
    totalUsers,
    totalOrders,
    totalRevenue: totalRevenue[0]?.total || 0
  });
});

router.get("/admin/orders", authMiddleware, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ error: "Yetkiniz yok" });
    }

    const orders = await Order.find()
      .populate("user", "username email")  // Kullanıcı adı ve email getir
      .sort({ createdAt: -1 });            // Yeni siparişler önce gelsin

    res.json(orders);
  } catch (err) {
    console.error("Sipariş listeleme hatası:", err);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});


/*
// örnek: routes/users.js
router.put("/:id", authMiddleware, async (req, res) => {
  const { username, email } = req.body;
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, email },
      { new: true, runValidators: true }
    );
    if (!user) return res.status(404).json({ error: "Kullanıcı bulunamadı" });
    res.json({ message: "Profil güncellendi", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Sunucu hatası" });
  }
});
*/

module.exports = router;
