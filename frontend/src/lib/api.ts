/**
 * API Configuration & Utility Functions
 * 
 * This file provides a centralized way to make API calls to the backend.
 * All backend calls are currently COMMENTED OUT to allow using mock data.
 * 
 * To enable backend integration:
 * 1. Uncomment the API functions you need
 * 2. Update the endpoint URLs to match your backend routes
 * 3. Replace mock data usage in components with API calls
 */

import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';

// Get backend URL from environment variables
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8001';

/**
 * Axios instance with pre-configured settings
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * Add authentication tokens or other headers before requests
 */
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    // const token = localStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handle common errors globally
 */
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    // Handle common errors
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // Unauthorized - redirect to login
          console.error('Unauthorized access');
          // window.location.href = '/login';
          break;
        case 403:
          // Forbidden
          console.error('Access forbidden');
          break;
        case 404:
          // Not found
          console.error('Resource not found');
          break;
        case 500:
          // Server error
          console.error('Internal server error');
          break;
        default:
          console.error('API Error:', error.response.data);
      }
    } else if (error.request) {
      // Request made but no response
      console.error('No response from server');
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Generic API request function
 */
const makeRequest = async <T>(config: AxiosRequestConfig): Promise<T> => {
  try {
    const response = await apiClient.request<T>(config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ============================================================================
// API FUNCTIONS - CURRENTLY COMMENTED OUT FOR MOCK DATA USAGE
// Uncomment and customize these when ready to connect to your backend
// ============================================================================

// ----------------------------------------------------------------------------
// VENDOR API CALLS
// ----------------------------------------------------------------------------

/**
 * Get all vendors
 * @returns Promise<Vendor[]>
 */
/*
export const fetchVendors = async () => {
  return makeRequest({
    method: 'GET',
    url: '/vendors',
  });
};
*/

/**
 * Get a single vendor by ID
 * @param vendorId - The vendor's unique identifier
 * @returns Promise<Vendor>
 */
/*
export const fetchVendorById = async (vendorId: string) => {
  return makeRequest({
    method: 'GET',
    url: `/vendors/${vendorId}`,
  });
};
*/

/**
 * Create a new vendor
 * @param vendorData - The vendor data to create
 * @returns Promise<Vendor>
 */
/*
export const createVendor = async (vendorData: any) => {
  return makeRequest({
    method: 'POST',
    url: '/vendors',
    data: vendorData,
  });
};
*/

/**
 * Update an existing vendor
 * @param vendorId - The vendor's unique identifier
 * @param vendorData - The updated vendor data
 * @returns Promise<Vendor>
 */
/*
export const updateVendor = async (vendorId: string, vendorData: any) => {
  return makeRequest({
    method: 'PUT',
    url: `/vendors/${vendorId}`,
    data: vendorData,
  });
};
*/

/**
 * Suspend a vendor
 * @param vendorId - The vendor's unique identifier
 * @param reason - Reason for suspension
 * @param days - Number of days for suspension
 * @returns Promise<any>
 */
/*
export const suspendVendor = async (vendorId: string, reason: string, days: number) => {
  return makeRequest({
    method: 'POST',
    url: `/vendors/${vendorId}/suspend`,
    data: { reason, days },
  });
};
*/

/**
 * Ban a vendor
 * @param vendorId - The vendor's unique identifier
 * @returns Promise<any>
 */
/*
export const banVendor = async (vendorId: string) => {
  return makeRequest({
    method: 'POST',
    url: `/vendors/${vendorId}/ban`,
  });
};
*/

/**
 * Activate/Reactivate a vendor
 * @param vendorId - The vendor's unique identifier
 * @returns Promise<any>
 */
/*
export const activateVendor = async (vendorId: string) => {
  return makeRequest({
    method: 'POST',
    url: `/vendors/${vendorId}/activate`,
  });
};
*/

/**
 * Delete a vendor
 * @param vendorId - The vendor's unique identifier
 * @returns Promise<any>
 */
/*
export const deleteVendor = async (vendorId: string) => {
  return makeRequest({
    method: 'DELETE',
    url: `/vendors/${vendorId}`,
  });
};
*/

// ----------------------------------------------------------------------------
// AUTHENTICATION API CALLS (if needed)
// ----------------------------------------------------------------------------

/**
 * Login user
 * @param email - User email
 * @param password - User password
 * @returns Promise<{ token: string, user: any }>
 */
/*
export const login = async (email: string, password: string) => {
  return makeRequest({
    method: 'POST',
    url: '/auth/login',
    data: { email, password },
  });
};
*/

/**
 * Logout user
 * @returns Promise<any>
 */
/*
export const logout = async () => {
  return makeRequest({
    method: 'POST',
    url: '/auth/logout',
  });
};
*/

/**
 * Get current user
 * @returns Promise<User>
 */
/*
export const getCurrentUser = async () => {
  return makeRequest({
    method: 'GET',
    url: '/auth/me',
  });
};
*/

// ----------------------------------------------------------------------------
// EXAMPLE: Generic GET request
// ----------------------------------------------------------------------------
/*
export const fetchData = async (endpoint: string) => {
  return makeRequest({
    method: 'GET',
    url: endpoint,
  });
};
*/

// ----------------------------------------------------------------------------
// EXAMPLE: Generic POST request
// ----------------------------------------------------------------------------
/*
export const postData = async (endpoint: string, data: any) => {
  return makeRequest({
    method: 'POST',
    url: endpoint,
    data,
  });
};
*/

// Export the axios instance for custom requests if needed
export default apiClient;
export { BACKEND_URL };
