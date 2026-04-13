import express from "express";
import { getStores } from "../controllers/storeController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getStores);

export default router;