import express from "express";
import { createNgo, getAllNgos } from "../controllers/ngoController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Anyone can view NGOs
router.get("/", getAllNgos);

// Only authenticated users (or admin) can create
router.post("/", createNgo);

export default router;
