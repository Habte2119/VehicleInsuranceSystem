import express from "express";
import {
  getDashboardStats,
  getStats,
} from "../controllers/statusControllers.js";
import { verifyToken } from "../midleware/verifyToken.js";

const router = express.Router();

router.get("/dashboard-stats", verifyToken, getDashboardStats);
router.get("/stats", verifyToken, getStats);

export default router;
