import {
  insertProvider,
  updateProviderById,
  fetchProviders,
  fetchProviderById
} from "../../models/carownerModel/providerModel.js";

// Create a new provider
export const createProvider = async (req, res) => {
  try {
    const providerData = req.body;

    if (!providerData.user_id || !providerData.business_name || !providerData.provider_type) {
      return res.status(400).json({ success: false, message: "user_id, business_name, and provider_type are required" });
    }

    const newProvider = await insertProvider(providerData);
    res.status(201).json({ success: true, data: newProvider });

  } catch (err) {
    console.error("❌ Error creating provider:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// Update provider
export const updateProvider = async (req, res) => {
  try {
    const { id } = req.params;
    const providerData = req.body;

    const updatedProvider = await updateProviderById(id, providerData);
    res.status(200).json({ success: true, data: updatedProvider });

  } catch (err) {
    console.error("❌ Error updating provider:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// Get all providers
export const getProviders = async (req, res) => {
  try {
    const providers = await fetchProviders();
    res.status(200).json({ success: true, data: providers });
  } catch (err) {
    console.error("❌ Error fetching providers:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get single provider by id
export const getProviderById = async (req, res) => {
  try {
    const { id } = req.params;
    const provider = await fetchProviderById(id);

    if (!provider) return res.status(404).json({ success: false, message: "Provider not found" });

    res.status(200).json({ success: true, data: provider });
  } catch (err) {
    console.error("❌ Error fetching provider:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
