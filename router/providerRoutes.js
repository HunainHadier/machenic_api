import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  createProvider,
  updateProvider,
  getProviders,
  getProviderById
} from "../controllers/carownerController/providerController.js";

const router = express.Router();

// ----------------- Public / User Routes -----------------
router.get("/get", getProviders);            // list all providers
router.get("/getprovider/:id", getProviderById);      // get single provider by id

// ----------------- Admin / Auth Routes -----------------
router.post("/create", authMiddleware, createProvider);   // create provider
router.put("/update/:id", authMiddleware, updateProvider); // update provider

export default router;
