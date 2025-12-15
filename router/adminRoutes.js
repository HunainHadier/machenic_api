import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  listUsers,
  listProviders,
  approveProvider,
  blockUser,
  listRequests,
  reassign,
  analytics,
} from "../controllers/adminsController/adminController.js";

const router = express.Router();

router.get("/users", authMiddleware, listUsers);
router.get("/providers", authMiddleware, listProviders);
router.put("/verify-provider/:id", authMiddleware, approveProvider);
router.put("/block-user/:id", authMiddleware, blockUser);
router.get("/requests", authMiddleware, listRequests);
router.put("/reassign/:requestId", authMiddleware, reassign);
router.get("/analytics", authMiddleware, analytics);

export default router;
