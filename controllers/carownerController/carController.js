import { addCar, getCarsByUser, getCarById, updateCar, deleteCar } from "../../models/carownerModel/carModel.js";

//  Add new car
export const createCar = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { make, model, year, plate } = req.body;
    if (!make || !model || !year || !plate) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const carId = await addCar(userId, { make, model, year, plate });

    res.status(201).json({
      success: true,
      message: "Car added successfully",
      car: { id: carId, make, model, year, plate }
    });
  } catch (err) {
    console.error("Add car error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

//  Get cars for logged-in user
export const listCars = async (req, res) => {
  try {
    const userId = req.user?.id;
    const cars = await getCarsByUser(userId);

    res.status(200).json({ success: true, count: cars.length, cars });
  } catch (err) {
    console.error("List cars error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

//  Update car
export const editCar = async (req, res) => {
  try {
    const userId = req.user?.id;
    const carId = req.params.id;
    const { make, model, year, plate } = req.body;

    const car = await getCarById(carId, userId);
    if (!car) return res.status(404).json({ success: false, message: "Car not found" });

    const updated = await updateCar(carId, userId, { make, model, year, plate });
    if (!updated) return res.status(400).json({ success: false, message: "Car not updated" });

    res.status(200).json({ success: true, message: "Car updated successfully" });
  } catch (err) {
    console.error("Update car error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

//  Delete car
export const removeCar = async (req, res) => {
  try {
    const userId = req.user?.id;
    const carId = req.params.id;

    const car = await getCarById(carId, userId);
    if (!car) return res.status(404).json({ success: false, message: "Car not found" });

    const deleted = await deleteCar(carId, userId);
    if (!deleted) return res.status(400).json({ success: false, message: "Car not deleted" });

    res.status(200).json({ success: true, message: "Car deleted successfully" });
  } catch (err) {
    console.error("Delete car error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};
