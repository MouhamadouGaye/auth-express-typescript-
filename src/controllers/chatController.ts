import { Request, Response } from "express";
import { ChatService } from "../services/chatService";

export class ChatController {
  // Send a message
  static async sendMessage(req: Request, res: Response) {
    const { userId, receiverId, message } = req.body;

    try {
      const sentMessage = await ChatService.sendMessage(
        userId,
        receiverId,
        message
      );
      res.status(200).json(sentMessage);
    } catch (error) {
      res.status(500).json({ error: "Failed to send message" });
    }
  }

  // Get chat messages (could be by room, user, etc.)
  static async getMessages(req: Request, res: Response) {
    const { userId, peerId } = req.params; // or another way to identify chat
    const senderId = Number(userId);
    const receiverId = Number(peerId);

    try {
      const messages = await ChatService.getMessages(senderId, receiverId);
      res.status(200).json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  }

  // Fetch active chat rooms (optional, if your app supports rooms)
  static async getChatRooms(req: Request, res: Response) {
    try {
      const chatRooms = await ChatService.getChatRooms();
      res.status(200).json(chatRooms);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chat rooms" });
    }
  }
}
