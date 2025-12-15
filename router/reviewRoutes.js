import express from "express";
import {authMiddleware} from "../middleware/auth.js";
import {
  addReview,
  listProviderReviews,
  listMyReviews,
} from "../controllers/reviewController.js";

const router = express.Router();

router.post("/reviews/:requestId", authMiddleware, addReview);
router.get("/reviews/provider/:providerId", authMiddleware, listProviderReviews);
router.get("/reviews/my", authMiddleware, listMyReviews);

export default router;
