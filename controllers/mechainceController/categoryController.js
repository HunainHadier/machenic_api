import { 
  getCategories, 
  getSubServicesByCategoryId, 
  addCategory, 
  updateCategory, 
  addService, 
  updateService, 
  getServiceCountByCategoryId 
} from "../../models/mechainceModel/categoryModel.js";

// Get all categories
export const listCategories = async (req, res) => {
  try {
    const categories = await getCategories();
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    console.error("❌ Error fetching categories:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get sub-services (service_items) by category
export const listSubServices = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!categoryId) return res.status(400).json({ success: false, message: "Category ID is required" });

    const services = await getSubServicesByCategoryId(categoryId);
    res.status(200).json({ success: true, data: services });
  } catch (error) {
    console.error("❌ Error fetching sub-services:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get service count by categoryId
export const countServicesByCategoryId = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!categoryId) return res.status(400).json({ success: false, message: "Category ID is required" });

    const result = await getServiceCountByCategoryId(categoryId);
    res.status(200).json({ success: true, categoryId, service_count: result.service_count });
  } catch (error) {
    console.error("❌ Error counting services:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Admin - create category
export const createCategory = async (req, res) => {
  try {
    const newCat = await addCategory(req.body);
    res.status(201).json({ success: true, data: newCat });
  } catch (err) {
    console.error("❌ Error adding category:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Admin - edit category
export const editCategory = async (req, res) => {
  try {
    const updatedCat = await updateCategory(req.params.id, req.body);
    res.status(200).json({ success: true, data: updatedCat });
  } catch (err) {
    console.error("❌ Error updating category:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Admin - create service
export const createService = async (req, res) => {
  try {
    const newService = await addService(req.body);
    res.status(201).json({ success: true, data: newService });
  } catch (err) {
    console.error("❌ Error adding service:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Admin - edit service
export const editService = async (req, res) => {
  try {
    const updatedService = await updateService(req.params.id, req.body);
    res.status(200).json({ success: true, data: updatedService });
  } catch (err) {
    console.error("❌ Error updating service:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
