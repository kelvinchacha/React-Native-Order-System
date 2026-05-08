import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OdaProvider } from '../src/context/OdaContext';

export default function RootLayout() {
  const isAndroid = Platform.OS === 'android';

  return (
    <SafeAreaProvider>
      <OdaProvider>
        {/* Force status bar visibility */}
        <StatusBar 
          style={isAndroid ? "light" : "dark"} 
          translucent={true} 
          backgroundColor={isAndroid ? "#000000" : "transparent"} 
        />
        
        <View style={{ flex: 1, backgroundColor: '#F2F2F7' }}>
          {/* Android: Tunatenga kitalu cheusi cha juu kimalidadi */}
          {isAndroid && (
             <View style={{ height: 40, backgroundColor: '#000000' }} />
          )}

          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(tabs)" />
          </Stack>
        </View>
      </OdaProvider>
    </SafeAreaProvider>
  );
}