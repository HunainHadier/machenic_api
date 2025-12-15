import {
  createService,
  getServicesByProvider,
  updateService,
  deleteService,
} from "../../models/mechainceModel/serviceRequestModel.js";

// GET /api/services
export const listServices = async (req, res) => {
  try {
    const providerId = req.user.id; // mechanic id from token
    const services = await getServicesByProvider(providerId);
    res.json({ success: true, data: services });
  } catch (err) {
    console.error("❌ listServices error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/services
export const addService = async (req, res) => {
  try {
    const providerId = req.user.id;
    const newService = await createService({ ...req.body, provider_id: providerId });
    res.status(201).json({ success: true, data: newService });
  } catch (err) {
    console.error("❌ addService error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// PUT /api/services/:id
export const editService = async (req, res) => {
  try {
    const providerId = req.user.id;
    const { id } = req.params;
    const updated = await updateService(id, providerId, req.body);
    res.json({ success: true, data: updated });
  } catch (err) {
    console.error("❌ editService error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// DELETE /api/services/:id
export const removeService = async (req, res) => {
  try {
    const providerId = req.user.id;
    const { id } = req.params;
    await deleteService(id, providerId);
    res.json({ success: true, message: "Service deleted" });
  } catch (err) {
    console.error("❌ removeService error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
