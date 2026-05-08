import { Redirect } from 'expo-router';

/**
 * INITIAL ROUTE: Entry Point
 * 
 * This component acts as the application's "Traffic Controller."
 * Its primary responsibility is to determine the authentication state
 * and redirect the user to either the Login screen or the Main Application.
 */
export default function Index() {
  /**
   * TODO: Authentication Logic Implementation
   * Integrate with AuthContext (Layer 3) to check for valid JWT tokens.
   * 
   * IF (authenticated) -> Redirect to "/(tabs)"
   * ELSE -> Redirect to "/login"
   */
  
  // CURRENT STATUS: Direct bypass to main application tabs.
  // This will be updated once the High Security Login system is implemented.
  return <Redirect href="/(tabs)" />;
}