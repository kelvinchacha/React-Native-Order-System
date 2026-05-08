import React, { createContext, useState, useCallback } from 'react';
import { Oda } from '../types';
import { odaService } from '../api/services/odaService';

/**
 * Interface for the Oda Context State
 * Defines the structure for managing food orders across the application.
 */
interface OdaContextType {
  odaList: Oda[];
  loading: boolean;
  fetchOda: () => Promise<void>;
  addOda: (data: Partial<Oda>) => Promise<void>;
}

/**
 * CONTEXT DEFINITION:
 * Part of Layer 3 (Context) in the 5-Layer Communication Chain.
 * Manages the global state for the Restaurant Management System.
 */
export const OdaContext = createContext<OdaContextType | undefined>(undefined);

/**
 * ODA PROVIDER:
 * The core engine of the data management layer.
 * Implements the "Server-First Integrity Rule": Local state updates 
 * only occur after a successful server (Django) response.
 */
export const OdaProvider = ({ children }: { children: React.ReactNode }) => {
  const [odaList, setOdaList] = useState<Oda[]>([]);
  const [loading, setLoading] = useState(false);

  /**
   * Action: fetchOda
   * Retrieves all orders from the backend service.
   * Updates the global state upon successful retrieval.
   */
  const fetchOda = useCallback(async () => {
    setLoading(true);
    try {
      const data = await odaService.getOda();
      setOdaList(data);
    } catch (error) {
      // Standard logging for production monitoring
      console.error("[Context Error] Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Action: addOda
   * Sends a new order to the server using the Service Layer (Layer 4).
   * Strict adherence to Server-First Integrity: Only updates UI state 
   * after the server confirms creation (e.g., HTTP 201).
   */
  const addOda = async (data: Partial<Oda>) => {
    try {
      // Execution moves to Layer 4 (Service) then Layer 5 (Client)
      const newOrder = await odaService.createOda(data);
      
      // Update UI State locally once server confirmation is received
      setOdaList((prevList) => [newOrder, ...prevList]);
    } catch (error) {
      console.error("[Context Error] Failed to create order:", error);
      throw error; // Re-throw to allow Page layer to handle UI notifications
    }
  };

  return (
    <OdaContext.Provider value={{ odaList, loading, fetchOda, addOda }}>
      {children}
    </OdaContext.Provider>
  );
};