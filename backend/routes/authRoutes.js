import express from "express";
import {
  Signup,
  verifyEmail,
  Login,
  Logout,
  resendCode,
  resetPassword,
  forgetPassword,
  validateToken,
} from "../controllers/authController.js";

const router = express.Router();

// Public routes
router.get("/verifyemail", verifyEmail);
router.post("/signup", Signup);

router.post("/resend-code", resendCode);
router.post("/login", Login);
router.post("/forget-password", forgetPassword);
router.post("/reset-password", resetPassword);

// Protected routes
router.post("/logout", Logout);
router.get("/validate", validateToken);

export default router;
