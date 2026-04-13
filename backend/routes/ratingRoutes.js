import express from "express";
import { submitRating } from "../controllers/ratingController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ Submit or update rating
router.post("/", protect, submitRating);

export default router;