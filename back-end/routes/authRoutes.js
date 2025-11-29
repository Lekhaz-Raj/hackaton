import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// ---------------- SIGNUP ---------------- //
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role, adminKey } = req.body;

    // Admin key validation
    if (role === "Admin" && adminKey !== process.env.ADMIN_KEY) {
      return res.json({ success: false, msg: "Invalid Admin Key" });
    }

    // Check if user exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ success: false, msg: "Email already registered" });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashed,
      role
    });

    await newUser.save();

    res.json({ success: true, msg: "Signup successful" });
  } catch (err) {
    console.log(err);
    res.json({ success: false, msg: "Signup failed" });
  }
});

// ---------------- LOGIN ---------------- //
router.post("/login", async (req, res) => {
  try {
    const { email, password, role, adminKey } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ success: false, msg: "User not found" });

    // Role mismatch
    if (user.role !== role)
      return res.json({ success: false, msg: "Incorrect role selected" });

    // Admin key check
    if (role === "Admin" && adminKey !== process.env.ADMIN_KEY)
      return res.json({ success: false, msg: "Invalid Admin Key" });

    // Check password
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ success: false, msg: "Wrong password" });

    // Create JWT
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      msg: "Login successful",
      token,
      role: user.role
    });

  } catch (err) {
    console.log(err);
    res.json({ success: false, msg: "Login failed" });
  }
});

export default router;
