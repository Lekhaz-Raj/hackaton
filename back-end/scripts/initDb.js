const pool = require("../db");
const bcrypt = require("bcryptjs");
require("dotenv").config();

async function init() {
  try {
    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        role ENUM('user','admin') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create careers table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS careers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        category VARCHAR(255) DEFAULT 'General',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("Tables ensured.");

    // Seed admin user if ADMIN_EMAIL present in env, otherwise skip
    const adminEmail = process.env.ADMIN_EMAIL || "admin@careerpath.local";
    const adminPassword = process.env.ADMIN_PASSWORD || "adminpass";

    const [rows] = await pool.query("SELECT id FROM users WHERE email = ?", [adminEmail]);
    if (rows.length === 0) {
      const hash = await bcrypt.hash(adminPassword, 10);
      await pool.query(
        "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
        ["Admin", adminEmail, hash]
      );
      console.log(`Seeded admin user: ${adminEmail} / ${adminPassword}`);
    } else {
      console.log("Admin user already exists, skipping seeding.");
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

init();
