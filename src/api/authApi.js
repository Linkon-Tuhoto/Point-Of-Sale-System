import api from "./axios";

export async function registerRequest(values) {
  const response = await api.post("/auth/register", values);
  return response.data;
}

export async function loginRequest(credentials) {
  const response = await api.post("/auth/login", {
    identifier: credentials.identifier || credentials.email || credentials.phone,
    password: credentials.password
  });
  const payload = response.data;
  if (!payload.token) throw new Error("The backend login response did not include a token.");
  localStorage.setItem("accessToken", payload.token);
  return payload.user || null;
}

export async function getCurrentUser() {
  const response = await api.get("/auth/me");
  return response.data.user;
}

export function logoutRequest() { localStorage.removeItem("accessToken"); }
