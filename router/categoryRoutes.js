import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  listCategories,
  listSubServices,
  createCategory,
  editCategory,
  createService,
  editService,
  countServicesByCategoryId
} from "../controllers/mechainceController/categoryController.js";

const router = express.Router();

// ----------------- Public / User Routes -----------------
router.get("/categories", listCategories); // list all main categories
router.get("/categories/:categoryId/services", listSubServices); // get sub-services for category
router.get("/categories/:categoryId/service-count", countServicesByCategoryId); // service count

// ----------------- Admin Routes (protected) -----------------
router.post("/categories", authMiddleware, createCategory); // create category
router.put("/categories/:id", authMiddleware, editCategory); // edit category

router.post("/services", authMiddleware, createService); // create service
router.put("/services/:id", authMiddleware, editService); // edit service

export default router;
