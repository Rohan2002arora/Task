import { ENDPOINTS } from "../config/apiConfig";

// all api calls return { data, error } so we can handle both in the component

const hdrs = { "Content-Type": "application/json" };

// get all users
export async function fetchUsers() {
  try {
    const resp = await fetch(ENDPOINTS.users);
    if (!resp.ok) throw new Error(`Failed to fetch users (${resp.status})`);
    const result = await resp.json();
    return { data: result, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}

// create new user
export async function createUser(userData) {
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
    return { data: null, error: err.message };
  }
}

// update existing user by id
export async function updateUser(id, userData) {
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
    return { data: null, error: err.message };
  }
}

// delete user by id
export async function deleteUser(id) {
  try {
    const resp = await fetch(`${ENDPOINTS.users}/${id}`, {
      method: "DELETE",
      headers: hdrs,
    });
    if (!resp.ok) throw new Error(`Failed to delete user (${resp.status})`);
    return { data: true, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}
