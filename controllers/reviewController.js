import {
  createReview,
  getProviderReviews,
  getUserReviews,
} from "../models/reviewModel.js";
import { getRequestById } from "../models/serviceRequestModel.js";

export const addReview = async (req, res) => {
  try {
    const userId = req.user.id;
    const { requestId } = req.params;
    const { rating, review } = req.body;

    // ✅ Validate request
    const request = await getRequestById(requestId);
    if (!request) {
      return res.status(404).json({ success: false, message: "Service request not found" });
    }

    // ✅ Prevent provider from rating themselves
    if (request.user_id !== userId) {
      return res.status(403).json({ success: false, message: "You cannot review this request" });
    }

    const newReview = await createReview({
      request_id: requestId,
      user_id: userId,
      provider_id: request.provider_id, // provider_id must be stored in service_requests table
      rating,
      review,
    });

    res.status(201).json({ success: true, data: newReview });
  } catch (error) {
    console.error("❌ Error creating review:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const listProviderReviews = async (req, res) => {
  try {
    const { providerId } = req.params;
    const reviews = await getProviderReviews(providerId);
    res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    console.error("❌ Error fetching provider reviews:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const listMyReviews = async (req, res) => {
  try {
    const userId = req.user.id;
    const reviews = await getUserReviews(userId);
    res.status(200).json({ success: true, data: reviews });
  } catch (error) {
    console.error("❌ Error fetching user reviews:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
