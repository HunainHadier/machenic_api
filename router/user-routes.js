import express from "express";
import { 
  loginUser, 
  registerUser, 
  verifyOtp, 
  resendOtp, 
  getUsers, 
  getUser, 
  updateCustomer 
} from "../controllers/userController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Auth / OTP
router.post("/register", registerUser);          // Register a user and send OTP
router.post("/verify-otp", verifyOtp);          // Verify OTP
router.post("/resend-otp", resendOtp);          // Resend OTP
router.post("/login", loginUser);               // Login (send OTP)

// Users
router.get("/users", authMiddleware, getUsers); // Get all users (auth required)
router.get("/users/:id", authMiddleware, getUser); // Get single user
router.put("/users/:id", authMiddleware, updateCustomer); // Update user

export default router;
