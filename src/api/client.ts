import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import * as SecureStore from 'expo-secure-store';

/**
 * SERVER CONFIGURATION:
 * Ubuntu Server IP and Base API Endpoint.
 * Ensure Django is running on 0.0.0.0:8000 for network accessibility.
 */
const UBUNTU_IP = '172.20.10.13'; 
const BASE_URL = `http://${UBUNTU_IP}:8000/api`;

/**
 * AXIOS CLIENT INSTANCE:
 * Layer 5 (Client) of the 5-Layer Chain Architecture.
 * Responsible for managing low-level HTTP requests and server connections.
 */
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // Increased timeout for mobile network stability
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

/**
 * REQUEST INTERCEPTOR:
 * Automatically injects the JWT (JSON Web Token) into the Authorization header.
 * Uses SecureStore for high-security token retrieval.
 */
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await SecureStore.getItemAsync('userToken');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("[Client Error] SecureStore access failed:", error);
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * RESPONSE INTERCEPTOR:
 * Handles global API responses and error states before they reach the Service Layer.
 * Implements security protocols for token expiration and server downtime.
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Standard successful response handling
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config;

    // SCENARIO A: Unauthorized Access (401)
    // Occurs when the JWT token is expired or invalid.
    if (error.response?.status === 401) {
      console.warn("[Security] Token expired. Clearing session...");
      await SecureStore.deleteItemAsync('userToken');
      // Logic for navigation redirect to Login screen should be triggered here
    }

    // SCENARIO B: Network or Server Connectivity Issues
    // Checks if the Django server is reachable on the local network.
    if (!error.response) {
      console.error(
        "[Network Error] Backend server unreachable. Check Django status on:", 
        `${UBUNTU_IP}:8000`
      );
    }

    return Promise.reject(error);
  }
);

export default apiClient;