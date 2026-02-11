import { ENDPOINTS } from "../config/apiConfig";

// tries json-server first, falls back to localStorage if the api isnt running
// (which is the case on vercel/netlify where theres no backend)

const hdrs = { "Content-Type": "application/json" };
const STORAGE_KEY = "crud_app_users";

// seed data for first time visitors on the deployed version
const seedUsers = [
  {
    id: "1",
    firstName: "Rohan",
    lastName: "Arora",
    phone: "9876543210",
    email: "rohan@example.com",
    dob: "",
  },
  {
    id: "2",
    firstName: "Jane",
    lastName: "Smith",
    phone: "9123456789",
    email: "jane.smith@example.com",
    dob: "",
  },
];

// localStorage helpers
function getStoredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveToStorage(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function initStorage() {
  if (!getStoredUsers()) {
    saveToStorage(seedUsers);
  }
  return getStoredUsers();
}

// check if json-server is reachable (cache the result so we dont ping every time)
let apiAvailable = null;

async function isApiUp() {
  if (apiAvailable !== null) return apiAvailable;
  try {
    const resp = await fetch(ENDPOINTS.users, { method: "HEAD" });
    apiAvailable = resp.ok;
  } catch {
    apiAvailable = false;
  }
  return apiAvailable;
}

// get all users
export async function fetchUsers() {
  if (await isApiUp()) {
    try {
      const resp = await fetch(ENDPOINTS.users);
      if (!resp.ok) throw new Error(`Failed to fetch users (${resp.status})`);
      const result = await resp.json();
      return { data: result, error: null };
    } catch (err) {
      // api went down mid-session, switch to local
      apiAvailable = false;
    }
  }
  // localStorage fallback
  const users = initStorage();
  return { data: users, error: null };
}

// create new user
export async function createUser(userData) {
  if (await isApiUp()) {
    try {
      const resp = await fetch(ENDPOINTS.users, {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify(userData),
      });
      if (!resp.ok) throw new Error(`Failed to create user (${resp.status})`);
      const result = await resp.json();
      return { data: result, error: null };
    } catch (err) {
      apiAvailable = false;
    }
  }
  // localStorage fallback
  const users = initStorage();
  users.push(userData);
  saveToStorage(users);
  return { data: userData, error: null };
}

// update existing user by id
export async function updateUser(id, userData) {
  if (await isApiUp()) {
    try {
      const resp = await fetch(`${ENDPOINTS.users}/${id}`, {
        method: "PUT",
        headers: hdrs,
        body: JSON.stringify(userData),
      });
      if (!resp.ok) throw new Error(`Failed to update user (${resp.status})`);
      const result = await resp.json();
      return { data: result, error: null };
    } catch (err) {
      apiAvailable = false;
    }
  }
  // localStorage fallback
  const users = initStorage();
  const idx = users.findIndex((u) => u.id === id);
  if (idx !== -1) users[idx] = { ...userData, id };
  saveToStorage(users);
  return { data: { ...userData, id }, error: null };
}

// delete user by id
export async function deleteUser(id) {
  if (await isApiUp()) {
    try {
      const resp = await fetch(`${ENDPOINTS.users}/${id}`, {
        method: "DELETE",
        headers: hdrs,
      });
      if (!resp.ok) throw new Error(`Failed to delete user (${resp.status})`);
      return { data: true, error: null };
    } catch (err) {
      apiAvailable = false;
    }
  }
  // localStorage fallback
  const users = initStorage();
  const filtered = users.filter((u) => u.id !== id);
  saveToStorage(filtered);
  return { data: true, error: null };
}
