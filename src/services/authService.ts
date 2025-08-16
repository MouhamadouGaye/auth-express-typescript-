import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../db";
import { User } from "../types/user";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

export class AuthService {
  static async register(
    username: string,
    password: string
  ): Promise<User | null> {
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *",
      [username, hashedPassword]
    );
    return result.rows[0];
  }

  static async login(
    username: string,
    password: string
  ): Promise<string | null> {
    const result = await pool.query("SELECT * FROM users WHERE username = $1", [
      username,
    ]);
    const user = result.rows[0];

    if (user && (await bcrypt.compare(password, user.password))) {
      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET
      );
      await pool.query("UPDATE users SET status = $1 WHERE id = $2", [
        "online",
        user.id,
      ]);
      return token;
    }
    return null;
  }

  static async logout(userId: number): Promise<void> {
    await pool.query("UPDATE users SET status = $1 WHERE id = $2", [
      "offline",
      userId,
    ]);
  }
}
