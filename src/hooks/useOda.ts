import { useContext } from 'react';
import { OdaContext } from '../context/OdaContext';

/**
 * CUSTOM HOOK: useOda
 * Role: Acts as an "Interpreter" between the UI (Page) and the Global State (Context).
 * Part of the 5-Layer Communication Chain.
 * 
 * @returns {OdaContextType} The state and actions for order management.
 * @throws {Error} If used outside of an OdaProvider.
 */
export const useOda = () => {
  const context = useContext(OdaContext);
  
  // Validation to ensure the hook is used within the correct architectural scope
  if (!context) {
    throw new Error("useOda must be used within an OdaProvider. Check your Root Layout.");
  }
  
  return context;
};