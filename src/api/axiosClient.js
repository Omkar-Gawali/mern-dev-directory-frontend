// src/api/axiosClient.js
import axios from "axios";

import { API_BASE_URL } from "../api/apiConfig";

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add token automatically
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
