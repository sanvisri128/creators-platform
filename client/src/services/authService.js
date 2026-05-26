const API_URL = "/api/auth";

// =========================================
// REGISTER
// =========================================

export const registerUser = async (userData) => {

  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  return res.json();

};

// =========================================
// LOGIN
// =========================================

export const loginUser = async (userData) => {

  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  return res.json();

};