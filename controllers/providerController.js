import {
  registerProvider,
  getProviderByUserId,
  updateProvider,
  getProviderJobs,
  updateJobStatus,
} from "../models/providerModel.js";

export const register = async (req, res) => {
  try {
    const userId = req.user.id;
    const providerExists = await getProviderByUserId(userId);
    if (providerExists) {
      return res.status(400).json({ success: false, message: "Provider already registered" });
    }

    const newProvider = await registerProvider({ ...req.body, user_id: userId });
    res.status(201).json({ success: true, data: newProvider });
  } catch (error) {
    console.error("❌ Error registering provider:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const provider = await getProviderByUserId(userId);
    if (!provider) return res.status(404).json({ success: false, message: "Provider not found" });
    res.status(200).json({ success: true, data: provider });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const updated = await updateProvider(userId, req.body);
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error("❌ Error updating provider:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const listJobs = async (req, res) => {
  try {
    const provider = await getProviderByUserId(req.user.id);
    if (!provider) return res.status(404).json({ success: false, message: "Provider not found" });

    const jobs = await getProviderJobs(provider.id);
    res.status(200).json({ success: true, data: jobs });
  } catch (error) {
    console.error("❌ Error fetching jobs:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const startJob = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateJobStatus(id, "in_progress");
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const completeJob = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateJobStatus(id, "completed");
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
