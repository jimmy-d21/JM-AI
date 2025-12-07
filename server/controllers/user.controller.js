import { generateTokenAndSetCookie } from "../middleware/generateTokenAndSetCookie.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ $or: [{ username }, { email }] });

    if (!username || !email || !password) {
      return res.json({ error: "Please provide all required fields" });
    }

    if (existingUser) {
      return res.json({ error: "Username or email already exists" });
    }

    const emailLength = email.length;

    const isEmailValid =
      email.slice(emailLength - 10, emailLength) === "@gmail.com";
    if (!isEmailValid) {
      return res.json({ error: "Email must be a valid gmail.com address" });
    }

    if (password.length < 6) {
      return res.json({ error: "Password must be at least 6 characters long" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    if (newUser) {
      generateTokenAndSetCookie(newUser._id, res);
      res.json({ message: "User registered successfully", newUser });
    } else {
      res.json({ error: "Invalid user data" });
    }
  } catch (error) {
    res.json({ message: "Server error" + error.message });
    console.error("Error registering user:", error);
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!email || !password) {
      return res.json({ error: "Please provide all required fields" });
    }

    if (!user) {
      return res.json({ error: "Invalid email or password" });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.json({ error: "Invalid email or password" });
    }

    if (user) {
      generateTokenAndSetCookie(user._id, res);
      res.json({ message: "User logged in successfully", user });
    } else {
      res.json({ error: "Invalid user data" });
    }
  } catch (error) {
    res.json({ error: "Server error" + error.message });
    console.error("Error loginUser user:", error);
  }
};

export const logoutUser = async (req, res) => {
  res.cookie("jwt", "", { maxAge: 0 });
  res.json({ message: "User logged out successfully" });
};

export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ user });
  } catch (error) {
    res.json({ message: "Server error", error: error.message });
    console.error("Error getUserProfile:", error);
  }
};
