import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

/* SIGNUP */
export const signup = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // 1. Check if user exists (Optional, but good practice)
    const [existingUser] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
    );
    if (existingUser.length > 0) {
      return res.status(409).json("User already exists");
    }

    // 2. Hash the password
    const hashedPassword = bcrypt.hashSync(password, 10);

    // 3. Insert User
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    await db.query(sql, [name, email, hashedPassword]);

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    // SPECIFIC ERROR HANDLING FOR DUPLICATES
    // If the previous check was skipped, the DB will throw this error code
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json("User already exists");
    }

    console.error(err); // Log the full error for yourself
    res.status(500).json("Internal Server Error");
  }
};

/* LOGIN */
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const sql = "SELECT * FROM users WHERE email=?";
    // Note: With mysql2/promise, query returns an array: [rows, fields]
    // We destructured it to get just the rows (data)
    const [data] = await db.query(sql, [email]);

    if (data.length === 0) {
      return res.status(404).json("User not found");
    }

    const isMatch = bcrypt.compareSync(password, data[0].password);
    if (!isMatch) {
      return res.status(400).json("Invalid credentials");
    }

    const token = jwt.sign({ id: data[0].id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // Return the token and user info (excluding password)
    const { password: _, ...otherDetails } = data[0];
    res.json({ token, user: otherDetails });
  } catch (err) {
    console.error(err);
    res.status(500).json("Internal Server Error");
  }
};
