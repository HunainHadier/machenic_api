import express from "express";
import { createCar, listCars, editCar, removeCar } from "../controllers/carownerController/carController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Cars CRUD
router.post("/addcars", authMiddleware, createCar);
router.get("/getcars", authMiddleware, listCars);
router.put("/cars/:id", authMiddleware, editCar);
router.delete("/cars/:id", authMiddleware, removeCar);

export default router;
