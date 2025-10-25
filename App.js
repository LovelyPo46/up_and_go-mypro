import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import all screens from their correct folder
import SplashScreen from './Screen/SplashScreen';
import HomeScreen from './Screen/HomeScreen';
import LoginScreen from './Screen/LoginScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* This is the main navigator for the app.
        IMPORTANT: Only <Stack.Screen> or <Stack.Group> can be direct children.
      */}
      <Stack.Navigator 
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false 
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
