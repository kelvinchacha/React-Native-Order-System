import apiClient from '../client';
import { Oda } from '../../types';

/**
 * SERVICE LAYER: odaService
 * Layer 4 of the 5-Layer Communication Chain.
 * Handles the business logic for Order-related API calls.
 * 
 * This layer abstracts the API calls from the Context layer, 
 * ensuring a clean separation of concerns.
 */
export const odaService = {
  
  /**
   * GET: fetchAllOrders
   * Fetches the complete list of orders from the Django backend.
   * @returns {Promise<Oda[]>} A promise that resolves to an array of Oda objects.
   */
  getOda: async (): Promise<Oda[]> => {
    try {
      const response = await apiClient.get<Oda[]>('/oda/');
      return response.data;
    } catch (error) {
      // Logic for handling service-level errors before they hit the context
      console.error("[Service Error] getOda failed:", error);
      throw error;
    }
  },

  /**
   * POST: createNewOrder
   * Sends a partial Order object to the server for creation.
   * Adheres to the Server-First Integrity Rule.
   * 
   * @param {Partial<Oda>} data - The order details from the UI Form.
   * @returns {Promise<Oda>} The newly created Order object returned by the server.
   */
  createOda: async (data: Partial<Oda>): Promise<Oda> => {
    try {
      const response = await apiClient.post<Oda>('/oda/', data);
      
      /**
       * SERVER-FIRST INTEGRITY CHECK:
       * The response must contain the created object (usually HTTP 201)
       * to validate that the record exists in the Django database.
       */
      return response.data;
    } catch (error) {
      console.error("[Service Error] createOda failed:", error);
      throw error;
    }
  }
};
