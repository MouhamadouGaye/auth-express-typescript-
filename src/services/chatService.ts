// import pool from "../db";
// import { Message } from "../types/message";

// pool ? "database is fine" : "DB no fine";

// export class ChatService {
//   static async sendMessage(
//     senderId: number,
//     receiverId: number,
//     message: string
//   ): Promise<Message> {
//     const result = await pool.query(
//       "INSERT INTO messages (sender_id, receiver_id, message) VALUES ($1, $2, $3) RETURNING *",
//       [senderId, receiverId, message]
//     );
//     return result.rows[0];
//   }

//   static async getMessages(userId: number, peerId: number): Promise<Message[]> {
//     const result = await pool.query(
//       `SELECT * FROM messages WHERE
//        (sender_id = $1 AND receiver_id = $2) OR
//        (sender_id = $2 AND receiver_id = $1)
//        ORDER BY created_at ASC`,
//       [userId, peerId]
//     );
//     return result.rows;
//   }
// }

import pool from "../db"; // Assuming your DB connection is set up correctly
import { Message } from "../types/message"; // Assuming you have defined the Message type

// Log the status of the pool connection on startup
if (pool) {
  console.log("Database connection is fine");
} else {
  console.error("Database connection failed");
}

export class ChatService {
  // Send a message
  static async sendMessage(
    senderId: number,
    receiverId: number,
    message: string
  ): Promise<Message> {
    try {
      const result = await pool.query(
        "INSERT INTO messages (sender_id, receiver_id, message) VALUES ($1, $2, $3) RETURNING *",
        [senderId, receiverId, message]
      );
      // Log the inserted message to verify successful insertion
      console.log("Message sent:", result.rows[0]);
      return result.rows[0];
    } catch (error) {
      console.error("Error sending message:", error);
      throw new Error("Failed to send message");
    }
  }

  // Get messages between two users
  static async getMessages(userId: number, peerId: number): Promise<Message[]> {
    try {
      const result = await pool.query(
        `SELECT * FROM messages WHERE 
         (sender_id = $1 AND receiver_id = $2) OR 
         (sender_id = $2 AND receiver_id = $1) 
         ORDER BY created_at ASC`,
        [userId, peerId]
      );
      // Return the list of messages
      return result.rows;
    } catch (error) {
      console.error("Error fetching messages:", error);
      throw new Error("Failed to fetch messages");
    }
  }

  public static async getChatRooms() {
    // Implement your logic for retrieving chat rooms here
    return [];
  }
}
