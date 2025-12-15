import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
// ✅ Routes


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

(async () => {
  try {
    await pool.query("SELECT 1"); // test query
    console.log("✅ MySQL Connected");
  } catch (err) {
    console.error("❌ MySQL Connection Failed:", err);
    process.exit(1); // stop server if db fails
  }
})();

import userRoutes from "./router/user-routes.js";
import carsRoutes from "./router/car-routes.js";
import adminRoutes from "./router/adminRoutes.js";
import categoryRoutes from "./router/categoryRoutes.js";
import provider_profiles from "./router/providerRoutes.js";


app.use("/api/admin", adminRoutes);

app.use("/api/users", userRoutes);
app.use("/api/cars", carsRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/provider", provider_profiles);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
