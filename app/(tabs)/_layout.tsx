import { Tabs } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';
import { Platform } from 'react-native';

/**
 * TAB LAYOUT: Navigation Interface
 * Designed with Apple's Minimalist Aesthetic (Human Interface Guidelines).
 * Features: High legibility, subtle icons, and airy navigation.
 */
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // Apple-style: Pure white background with subtle active tint
        tabBarActiveTintColor: '#007AFF', // Classic iOS Blue for better recognition
        tabBarInactiveTintColor: '#8E8E93', // Muted Grey for inactive states
        headerTitleAlign: 'center',
        
        // Navigation Bar Styling (Clean & Airy)
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0.5,
          borderTopColor: '#D1D1D6', // Subtle hairline border
          height: Platform.OS === 'ios' ? 88 : 65,
          paddingBottom: Platform.OS === 'ios' ? 30 : 10,
          elevation: 0, // Remove Android shadow for a flat, clean look
        },

        // Header Styling (Refined Typography)
        headerStyle: {
          backgroundColor: '#F2F2F7', // Slightly off-white for depth
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 17, // Standard iOS Title size
          color: '#000000',
          letterSpacing: -0.41, // Apple's San Francisco font tight tracking
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Order',
          tabBarLabel: 'Agiza',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="plus" size={size - 2} color={color} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="list"
        options={{
          title: 'History',
          tabBarLabel: 'Oda Zote',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="stream" size={size - 2} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}