
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/HomeScreen";
import FlightDetailsScreen from "../screens/FlightDetailsScreen";
import TrackBagScreen from "../screens/TrackBagScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import FoodsShopsScreen from "../screens/FoodsShopsScreen";
import NavigationSetupScreen from "../screens/NavigationSetupScreen";
import RouteGuidanceScreen from "../screens/RouteGuidanceScreen";

import colors from "../constants/colors";

const Tab = createBottomTabNavigator();

const HomeStack = createNativeStackNavigator();
const JourneyStack = createNativeStackNavigator();

// HOME NAVIGATOR
function HomeNavigator({ flight }) {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen
        name="HomeScreen"
        component={HomeScreen}
        initialParams={{ flight }}
      />

      <HomeStack.Screen
        name="FlightDetails"
        component={FlightDetailsScreen}
      />

      <HomeStack.Screen
        name="TrackBag"
        component={TrackBagScreen}
      />

      <HomeStack.Screen
        name="Notifications"
        component={NotificationsScreen}
      />

      <HomeStack.Screen
        name="FoodsShops"
        component={FoodsShopsScreen}
      />

      <HomeStack.Screen
        name="NavigationSetup"
        component={NavigationSetupScreen}
      />

      <HomeStack.Screen
        name="RouteGuidance"
        component={RouteGuidanceScreen}
      />
    </HomeStack.Navigator>
  );
}

// MY JOURNEY SCREEN
function MyJourneyScreen({ navigation, route }) {
  const flight = route.params?.flight || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Journey ✈️</Text>

      <Text style={styles.subtitle}>
        Your flight information in one place.
      </Text>

      <View style={styles.flightCard}>
        <Text style={styles.label}>FLIGHT NUMBER</Text>

        <Text style={styles.flightNumber}>
          {flight.flightNumber || "Not added"}
        </Text>

        <Text style={styles.route}>
          {flight.from || "---"} → {flight.to || "---"}
        </Text>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <View>
            <Text style={styles.label}>PASSENGER</Text>
            <Text style={styles.value}>
              {flight.passengerName || "Not available"}
            </Text>
          </View>

          <View>
            <Text style={styles.label}>SEAT</Text>
            <Text style={styles.value}>
              {flight.seat || "Not available"}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("FlightDetails", { flight })
          }
        >
          <Text style={styles.buttonText}>
            View Full Flight Details →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// MY JOURNEY NAVIGATOR
function JourneyNavigator({ flight }) {
  return (
    <JourneyStack.Navigator screenOptions={{ headerShown: false }}>
      <JourneyStack.Screen
        name="MyJourneyScreen"
        component={MyJourneyScreen}
        initialParams={{ flight }}
      />

      <JourneyStack.Screen
        name="FlightDetails"
        component={FlightDetailsScreen}
      />

      <JourneyStack.Screen
        name="RouteGuidance"
        component={RouteGuidanceScreen}
      />
    </JourneyStack.Navigator>
  );
}

// PROFILE SCREEN
function ProfileScreen({ route }) {
  const flight = route.params?.flight || {};

  const passenger = flight.passengerName || "Tejaswi";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      <Text style={styles.subtitle}>
        Your passenger information.
      </Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {passenger.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.profileName}>{passenger}</Text>

        <Text style={styles.description}>
          FlyMate Passenger
        </Text>
      </View>

      <View style={styles.flightCard}>
        <Text style={styles.label}>FLIGHT NUMBER</Text>

        <Text style={styles.value}>
          {flight.flightNumber || "Not added"}
        </Text>

        <Text style={styles.label}>TRAVEL ROUTE</Text>

        <Text style={styles.value}>
          {flight.from || "---"} → {flight.to || "---"}
        </Text>
      </View>
    </View>
  );
}

// MAIN BOTTOM NAVIGATOR
export default function MainTabNavigator({ route }) {
  const flight = route.params?.flight || {};

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: colors.secondary,
        tabBarInactiveTintColor: colors.gray,

        tabBarStyle: {
          height: 65,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: colors.white,
          borderTopColor: "#E5EAF0",
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      {/* HOME TAB */}
      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 21, color }}>
              ⌂
            </Text>
          ),
        }}
      >
        {() => <HomeNavigator flight={flight} />}
      </Tab.Screen>

      {/* MY JOURNEY TAB */}
      <Tab.Screen
        name="My Journey"
        options={{
          tabBarIcon: () => (
            <Text style={{ fontSize: 20 }}>
              ✈️
            </Text>
          ),
        }}
      >
        {() => <JourneyNavigator flight={flight} />}
      </Tab.Screen>

      {/* PROFILE TAB */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        initialParams={{ flight }}
        options={{
          tabBarIcon: () => (
            <Text style={{ fontSize: 20 }}>
              👤
            </Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 40,
  },

  subtitle: {
    color: colors.gray,
    marginTop: 8,
    marginBottom: 25,
  },

  flightCard: {
    backgroundColor: colors.white,
    padding: 22,
    borderRadius: 18,
    marginTop: 10,
  },

  label: {
    color: colors.gray,
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 6,
  },

  flightNumber: {
    color: colors.primary,
    fontSize: 25,
    fontWeight: "bold",
  },

  route: {
    color: colors.secondary,
    fontSize: 19,
    fontWeight: "600",
    marginTop: 8,
  },

  divider: {
    height: 1,
    backgroundColor: "#E5EAF0",
    marginVertical: 18,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  value: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 16,
  },

  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },

  profileCard: {
    backgroundColor: colors.white,
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: colors.secondary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  avatarText: {
    color: colors.white,
    fontSize: 30,
    fontWeight: "bold",
  },

  profileName: {
    fontSize: 21,
    fontWeight: "bold",
    color: colors.primary,
  },

  description: {
    color: colors.gray,
    marginTop: 6,
  },
});
