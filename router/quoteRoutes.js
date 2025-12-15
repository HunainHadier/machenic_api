import express from "express";
import {authMiddleware} from "../middleware/auth.js";
import { listQuotes, sendQuote, acceptQuote, rejectQuote } from "../controllers/quoteController.js";

const router = express.Router();

router.get("/quotes/:requestId", authMiddleware, listQuotes);
router.post("/quotes/:requestId", authMiddleware, sendQuote);
router.put("/quotes/:quoteId/accept", authMiddleware, acceptQuote);
router.put("/quotes/:quoteId/reject", authMiddleware, rejectQuote);

export default router;
