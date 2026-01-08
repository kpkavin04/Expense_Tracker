const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
  try {
      const { name, email, password } = req.body;
      
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
      
      const newUser = new User({
          name,
          email,
          password
      })

      await newUser.save()

    // 3️⃣ Send response
    // the error message is not returned to client to prevent information leakage. instead it can be logged internally.  
    res.status(201).json({
      message: "User registered successfully"
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", "error": "halabalu"});
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials, user thappu" });
    }

    // 2️⃣ Compare passwords
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials, password thappu" });
    }

    // 3️⃣ Generate JWT
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 4️⃣ Send token
    res.json({
      token
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;