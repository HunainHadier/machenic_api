import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  listServices,
  addService,
  editService,
  removeService,
} from "../controllers/mechainceController/serviceRequestController.js";

const router = express.Router();

router.get("/listservices", authMiddleware, listServices);
router.post("/addservices", authMiddleware, addService);
router.put("/services/:id", authMiddleware, editService);
router.delete("/services/:id", authMiddleware, removeService);

export default router;
