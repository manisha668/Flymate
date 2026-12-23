
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "../screens/WelcomeScreen";
import InstructionsScreen from "../screens/InstructionsScreen";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import ScanBoardingPassScreen from "../screens/ScanBoardingPassScreen";
import FlightConfirmationScreen from "../screens/FlightConfirmationScreen";

import MainTabNavigator from "./MainTabNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Instructions" component={InstructionsScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />

      <Stack.Screen
        name="ScanBoardingPass"
        component={ScanBoardingPassScreen}
      />

      <Stack.Screen
        name="FlightConfirmation"
        component={FlightConfirmationScreen}
      />

      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    </Stack.Navigator>
  );
}
