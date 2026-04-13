import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../services/authService.js";
import { validateEmail, validatePassword } from "../utils/validators.js";

// ✅ SIGNUP
export const signup = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    // 🔍 Validations
    if (!name || !email || !password || !address) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ msg: "Invalid Email" });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({ msg: "Password must be 8-16 chars, include uppercase & special char" });
    }

    // 🔍 Check if user already exists
    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 💾 Create user
    const user = await createUser({
      name,
      email,
      password: hashedPassword,
      address,
    });

    res.status(201).json({
      msg: "User registered successfully",
      user,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server Error" });
  }
};

// ✅ LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔍 Validate input
    if (!email || !password) {
      return res.status(400).json({ msg: "Email & Password required" });
    }

    const user = await findUserByEmail(email);

    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    // 🔐 Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Incorrect password" });
    }

    // 🎟 Generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      msg: "Login successful",
      token,
      user,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server Error" });
  }
};