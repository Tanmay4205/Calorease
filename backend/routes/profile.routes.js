import express from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { setupProfileWithAI } from "../controllers/profile.conroller.js";

const router = express.Router();

router.post("/setup", authMiddleware, setupProfileWithAI);

router.get("/", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Authenticated",
    userId: req.user.id,
  });
});

export default router;