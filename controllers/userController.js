import twilio from "twilio";
import {
  insertUser,
  getUserByPhone,
  insertAddress,
  insertOtp,
  getOtp,
  deleteOtp,
  updateUser,
  getUserById,
  getAllUsers,
  updateLastLogin
} from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

const generateOtpCode = () => Math.floor(100000 + Math.random() * 900000).toString();

// -------------------
// Register User
// -------------------
export const registerUser = async (req, res) => {
  try {
    const { name, phone, address, user_type, avatar_url } = req.body;
    if (!name || !phone) return res.status(400).json({ success: false, message: "Name & phone required" });

    const roleMap = { car_owner: "OWNER", mechanic: "PROVIDER" };
    const role = roleMap[user_type];
    if (!role) return res.status(400).json({ success: false, message: "Valid user_type required" });

    let user = await getUserByPhone(phone);

    if (user) {
      // Delete previous OTP if exists
      await deleteOtp(user.id);
    } else {
      const userId = await insertUser(name, phone, role, avatar_url || null);
      user = await getUserById(userId);
    }

    // Insert OTP
    const otp = generateOtpCode();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
    await insertOtp(user.id, otp, otpExpiry);

    // Insert address if provided
    if (address) await insertAddress(user.id, address);

    try {
      await client.messages.create({
        body: `Your OTP is: ${otp}`,
        from: process.env.TWILIO_PHONE,
        to: phone.startsWith("+") ? phone : `+92${phone.slice(1)}`
      });
    } catch (twilioErr) {
      console.error("Twilio Error:", twilioErr.message);
    }

    res.status(201).json({ success: true, message: "OTP sent successfully", data: user });

  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// -------------------
// Verify OTP
// -------------------
export const verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    if (!phone || !otp) return res.status(400).json({ success: false, message: "Phone & OTP required" });

    const user = await getUserByPhone(phone);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const userOtp = await getOtp(user.id);
    if (!userOtp) return res.status(401).json({ success: false, message: "OTP not found or expired" });
    if (userOtp.otp !== otp) return res.status(401).json({ success: false, message: "Invalid OTP" });
    if (new Date() > new Date(userOtp.expires_at)) return res.status(401).json({ success: false, message: "OTP expired" });

    await deleteOtp(user.id);

    const token = await generateToken({ id: user.id, phone: user.phone, name: user.name, role: user.role });

    const updatedUser = await getUserById(user.id);

    res.status(200).json({ success: true, message: "OTP verified", token, data: updatedUser });

  } catch (err) {
    console.error("Verify OTP Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// -------------------
// Resend OTP
// -------------------
export const resendOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ success: false, message: "Phone required" });

    const user = await getUserByPhone(phone);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    await deleteOtp(user.id);

    const otp = generateOtpCode();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
    await insertOtp(user.id, otp, otpExpiry);

    try {
      await client.messages.create({
        body: `Your new OTP is: ${otp}`,
        from: process.env.TWILIO_PHONE,
        to: phone.startsWith("+") ? phone : `+92${phone.slice(1)}`
      });
    } catch (twilioErr) {
      console.error("Twilio Error:", twilioErr.message);
    }

    res.status(200).json({ success: true, message: "OTP resent successfully" });

  } catch (err) {
    console.error("Resend OTP Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// -------------------
// Login (send OTP)
// -------------------
export const loginUser = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ success: false, message: "Phone required" });

    const user = await getUserByPhone(phone);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    await deleteOtp(user.id);

    const otp = generateOtpCode();
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
    await insertOtp(user.id, otp, otpExpiry);

    await updateLastLogin(user.id);

    try {
      await client.messages.create({
        body: `Your login OTP is: ${otp}`,
        from: process.env.TWILIO_PHONE,
        to: phone.startsWith("+") ? phone : `+92${phone.slice(1)}`
      });
    } catch (twilioErr) {
      console.error("Twilio Error:", twilioErr.message);
    }

    res.status(200).json({ success: true, message: "OTP sent successfully" });

  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// -------------------
// Get all users
// -------------------
export const getUsers = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json({ success: true, data: users });
  } catch (err) {
    console.error("Get Users Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// -------------------
// Get single user
// -------------------
export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ success: false, message: "User ID required" });

    const user = await getUserById(id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.json({ success: true, data: user });

  } catch (err) {
    console.error("Get User Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// -------------------
// Update user
// -------------------
export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, avatar_url, address } = req.body;

    if (!id) return res.status(400).json({ success: false, message: "User ID required" });
    if (!name && !phone && !avatar_url && !address) return res.status(400).json({ success: false, message: "Nothing to update" });

    const updatedFields = {};
    if (name) updatedFields.name = name;
    if (phone) updatedFields.phone = phone;
    if (avatar_url) updatedFields.avatar_url = avatar_url;

    const affectedRows = await updateUser(id, updatedFields);

    // Update address separately
    if (address) await insertAddress(id, address);

    if (!affectedRows) return res.status(404).json({ success: false, message: "User not found or no change" });

    const updatedUser = await getUserById(id);
    res.json({ success: true, message: "User updated", data: updatedUser });

  } catch (err) {
    console.error("Update User Error:", err);
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};
