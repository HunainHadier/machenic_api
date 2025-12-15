import {
  getAllUsers,
  getAllProviders,
  verifyProviderKYC,
  updateUserStatus,
  getAllRequests,
  reassignRequest,
  getAdminAnalytics,
} from "../../models/adminModel/adminModel.js";

export const listUsers = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json({ success: true, data: users });
  } catch (error) {
    console.error("❌ Error fetching users:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const listProviders = async (req, res) => {
  try {
    const providers = await getAllProviders();
    res.json({ success: true, data: providers });
  } catch (error) {
    console.error("❌ Error fetching providers:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const approveProvider = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await verifyProviderKYC(id);
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error("❌ Error approving provider:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const blockUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "blocked" or "active"
    const updated = await updateUserStatus(id, status);
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error("❌ Error blocking user:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const listRequests = async (req, res) => {
  try {
    const requests = await getAllRequests();
    res.json({ success: true, data: requests });
  } catch (error) {
    console.error("❌ Error fetching requests:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const reassign = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { provider_id } = req.body;
    const updated = await reassignRequest(requestId, provider_id);
    res.json({ success: true, data: updated });
  } catch (error) {
    console.error("❌ Error reassigning request:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const analytics = async (req, res) => {
  try {
    const data = await getAdminAnalytics();
    res.json({ success: true, data });
  } catch (error) {
    console.error("❌ Error fetching analytics:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
