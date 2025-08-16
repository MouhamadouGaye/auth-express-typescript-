import { Request, Response } from "express";
import { AuthService } from "../services/authService";

export class AuthController {
  static async register(req: Request, res: Response) {
    const { username, password } = req.body;
    const user = await AuthService.register(username, password);
    user
      ? res.json(user)
      : res.status(400).json({ error: "Registration failed" });
  }

  static async login(req: Request, res: Response) {
    const { username, password } = req.body;
    const token = await AuthService.login(username, password);
    token
      ? res.json({ token })
      : res.status(401).json({ error: "Invalid credentials" });
  }

  static async logout(req: Request, res: Response) {
    const userId = req.body.userId;
    await AuthService.logout(userId);
    res.json({ message: "Logged out" });
  }
}
