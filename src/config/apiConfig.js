// base url - change this if you swap json-server for a real backend
const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3001";

const ENDPOINTS = {
  users: `${API_BASE}/users`,
};

export { API_BASE, ENDPOINTS };
