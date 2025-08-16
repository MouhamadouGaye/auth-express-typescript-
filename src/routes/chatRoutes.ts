import express from "express";
import { ChatController } from "../controllers/chatController";

const router = express.Router();

router.get("/", ChatController.getMessages);
router.post("/", ChatController.sendMessage);

export default router;
