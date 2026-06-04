import axios from "axios";

// Base axios instance using .env variables
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor — log outgoing requests
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — normalise errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with a non-2xx status
      const message =
        error.response.data?.message ||
        `Server error: ${error.response.status}`;
      return Promise.reject(new Error(message));
    } else if (error.request) {
      // Request was made but no response received
      return Promise.reject(
        new Error("No response from server. Please check your connection.")
      );
    } else {
      return Promise.reject(new Error(error.message || "Unknown error occurred."));
    }
  }
);

/**
 * POST a new user to the dummy API.
 * JSONPlaceholder echoes the body back with id=101.
 * @param {Object} userData
 * @returns {Promise<Object>} created user object
 */
export const createUser = async (userData) => {
  const endpoint = process.env.REACT_APP_API_USERS_ENDPOINT;
  const response = await apiClient.post(endpoint, userData);
  return response.data;
};

/**
 * GET all users from the dummy API.
 * @returns {Promise<Array>}
 */
export const fetchUsers = async () => {
  const endpoint = process.env.REACT_APP_API_USERS_ENDPOINT;
  const response = await apiClient.get(endpoint);
  return response.data;
};

export default apiClient;
