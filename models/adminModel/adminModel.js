import pool from "../../config/db.js";

// List all users
export const getAllUsers = async () => {
  const [rows] = await pool.query(
    "SELECT id, phone, name, role, status, otp_verified, created_at, last_login_at FROM users ORDER BY created_at DESC"
  );
  return rows;
};

// List all providers
export const getAllProviders = async () => {
  const [rows] = await pool.query(
    `SELECT p.*, u.name, u.phone, u.status, u.otp_verified 
     FROM providers p 
     JOIN users u ON p.user_id = u.id
     ORDER BY p.created_at DESC`
  );
  return rows;
};

// Approve Provider KYC
export const verifyProviderKYC = async (providerId) => {
  await pool.query("UPDATE providers SET kyc_verified = 1 WHERE id = ?", [providerId]);
  return { id: providerId, kyc_verified: true };
};

// Block / Unblock user
export const updateUserStatus = async (userId, status) => {
  await pool.query("UPDATE users SET status = ? WHERE id = ?", [status, userId]);
  return { id: userId, status };
};

// Get all service requests
export const getAllRequests = async () => {
  const [rows] = await pool.query(
    `SELECT sr.*, u.name as user_name, p.name as provider_name
     FROM service_requests sr
     JOIN users u ON sr.user_id = u.id
     LEFT JOIN providers p ON sr.provider_id = p.id
     ORDER BY sr.created_at DESC`
  );
  return rows;
};

// Reassign Request to Another Provider
export const reassignRequest = async (requestId, providerId) => {
  await pool.query("UPDATE service_requests SET provider_id = ? WHERE id = ?", [
    providerId,
    requestId,
  ]);
  return { request_id: requestId, provider_id: providerId };
};

// Analytics / Metrics
export const getAdminAnalytics = async () => {
  const [[usersCount]] = await pool.query("SELECT COUNT(*) as total_users FROM users");
  const [[providersCount]] = await pool.query("SELECT COUNT(*) as total_providers FROM providers");
  const [[requestsCount]] = await pool.query("SELECT COUNT(*) as total_requests FROM service_requests");
  const [[completedJobs]] = await pool.query(
    "SELECT COUNT(*) as completed_requests FROM service_requests WHERE status = 'completed'"
  );

  return {
    users: usersCount.total_users,
    providers: providersCount.total_providers,
    requests: requestsCount.total_requests,
    completed_requests: completedJobs.completed_requests,
  };
};
