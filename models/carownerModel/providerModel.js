import pool from "../../config/db.js";

// Insert provider
export const insertProvider = async (data) => {
  const {
    user_id, business_name, provider_type, description,
    service_radius_m, base_callout_fee, location,
    working_hours, kyc_status, kyc_documents
  } = data;

  const [result] = await pool.query(
    `INSERT INTO provider_profiles
    (user_id, business_name, provider_type, description, service_radius_m, base_callout_fee,
      location, working_hours, kyc_status, kyc_documents)
    VALUES (?, ?, ?, ?, ?, ?, POINT(?, ?), ?, ?, ?)`,
    [
      user_id,
      business_name,
      provider_type,
      description || null,
      service_radius_m || null,
      base_callout_fee || null,
      location?.lat || 0,
      location?.lng || 0,
      JSON.stringify(working_hours || {}),
      kyc_status || "NONE",
      JSON.stringify(kyc_documents || [])
    ]
  );

  return { id: result.insertId, ...data };
};

// Update provider by ID
export const updateProviderById = async (id, data) => {
  const setFields = [];
  const values = [];

  if (data.business_name) {
    setFields.push("business_name = ?");
    values.push(data.business_name);
  }
  if (data.provider_type) {
    setFields.push("provider_type = ?");
    values.push(data.provider_type);
  }
  if (data.description) {
    setFields.push("description = ?");
    values.push(data.description);
  }
  if (data.service_radius_m) {
    setFields.push("service_radius_m = ?");
    values.push(data.service_radius_m);
  }
  if (data.base_callout_fee) {
    setFields.push("base_callout_fee = ?");
    values.push(data.base_callout_fee);
  }
  if (data.location) {
    setFields.push("location = POINT(?, ?)");
    values.push(data.location.lat, data.location.lng);
  }
  if (data.working_hours) {
    setFields.push("working_hours = ?");
    values.push(JSON.stringify(data.working_hours));
  }
  if (data.kyc_status) {
    setFields.push("kyc_status = ?");
    values.push(data.kyc_status);
  }
  if (data.kyc_documents) {
    setFields.push("kyc_documents = ?");
    values.push(JSON.stringify(data.kyc_documents));
  }

  if (setFields.length === 0) throw new Error("No fields to update");

  values.push(id);
  await pool.query(
    `UPDATE provider_profiles SET ${setFields.join(", ")}, updated_at = NOW() WHERE id = ?`,
    values
  );

  return { id, ...data };
};

// Fetch all providers
export const fetchProviders = async () => {
  const [rows] = await pool.query(
    `SELECT id, user_id, business_name, provider_type, description,
            service_radius_m, base_callout_fee,
            ST_X(location) AS lat, ST_Y(location) AS lng,
            working_hours, kyc_status, kyc_documents,
            created_at, updated_at
     FROM provider_profiles`
  );
  return rows.map(r => ({
    ...r,
    location: { lat: r.lat, lng: r.lng },
    working_hours: JSON.parse(r.working_hours || "{}"),
    kyc_documents: JSON.parse(r.kyc_documents || "[]")
  }));
};

// Fetch provider by ID
export const fetchProviderById = async (id) => {
  const [rows] = await pool.query(
    `SELECT id, user_id, business_name, provider_type, description,
            service_radius_m, base_callout_fee,
            ST_X(location) AS lat, ST_Y(location) AS lng,
            working_hours, kyc_status, kyc_documents,
            created_at, updated_at
     FROM provider_profiles
     WHERE id = ?`,
    [id]
  );

  if (!rows[0]) return null;

  return {
    ...rows[0],
    location: { lat: rows[0].lat, lng: rows[0].lng },
    working_hours: JSON.parse(rows[0].working_hours || "{}"),
    kyc_documents: JSON.parse(rows[0].kyc_documents || "[]")
  };
};
