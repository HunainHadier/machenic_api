import { createQuote, getQuotesByRequest, updateQuoteStatus } from "../models/quoteModel.js";

export const listQuotes = async (req, res) => {
  try {
    const { requestId } = req.params;
    const quotes = await getQuotesByRequest(requestId);
    res.status(200).json({ success: true, data: quotes });
  } catch (error) {
    console.error("❌ Error fetching quotes:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const sendQuote = async (req, res) => {
  try {
    const { requestId } = req.params;
    const providerId = req.user.id; // provider ka auth id
    const newQuote = await createQuote({ ...req.body, request_id: requestId, provider_id: providerId });
    res.status(201).json({ success: true, data: newQuote });
  } catch (error) {
    console.error("❌ Error creating quote:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const acceptQuote = async (req, res) => {
  try {
    const { quoteId } = req.params;
    const updated = await updateQuoteStatus(quoteId, "accepted");
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const rejectQuote = async (req, res) => {
  try {
    const { quoteId } = req.params;
    const updated = await updateQuoteStatus(quoteId, "rejected");
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
