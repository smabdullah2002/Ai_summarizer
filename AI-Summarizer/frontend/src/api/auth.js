import axios from "axios";

const API_URL = "http://localhost:8000/auth";

export async function registerUser(userData) {
  return axios.post(`${API_URL}/register`, userData);
}

export async function loginUser(credentials) {
  const res = await axios.post(`${API_URL}/login`, credentials);
  if (res.data.access_token) {
    localStorage.setItem("token", res.data.access_token);
  }
  return res.data;
}

export function getToken() {
  return localStorage.getItem("token");
}

export function logoutUser() {
  localStorage.removeItem("token");
}
