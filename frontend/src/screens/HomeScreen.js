
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import colors from "../constants/colors";

export default function HomeScreen({ navigation, route }) {
  const flight = route.params?.flight || {};

  const passenger = flight.passengerName || "Tejaswi";

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Hello, {passenger} 👋
          </Text>

          <Text style={styles.subtitle}>
            Your journey starts here.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.avatar}
          onPress={() =>
            navigation.getParent()?.navigate("Profile")
          }
        >
          <Text style={styles.avatarText}>T</Text>
        </TouchableOpacity>
      </View>

      {/* Flight Card */}
      <View style={styles.flightCard}>
        <Text style={styles.status}>✈️ Your Flight</Text>

        <Text style={styles.flightNumber}>
          {flight.flightNumber || "Not added"}
        </Text>

        <Text style={styles.route}>
          {flight.from || "---"} → {flight.to || "---"}
        </Text>

        <View style={styles.divider} />

        <View style={styles.flightInfo}>
          <View>
            <Text style={styles.infoLabel}>Passenger</Text>
            <Text style={styles.infoValue}>{passenger}</Text>
          </View>

          <View>
            <Text style={styles.infoLabel}>Seat</Text>
            <Text style={styles.infoValue}>
              {flight.seat || "Not available"}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Flight Timings */}
        <View style={styles.flightInfo}>
          <View>
            <Text style={styles.infoLabel}>Boarding Time</Text>
            <Text style={styles.infoValue}>
              {flight.boardingTime || "Not available"}
            </Text>
          </View>

          <View>
            <Text style={styles.infoLabel}>Departure Time</Text>
            <Text style={styles.infoValue}>
              {flight.departureTime || "Not available"}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <TouchableOpacity
          onPress={() =>
            navigation.navigate("FlightDetails", { flight })
          }
          style={styles.moreButton}
        >
          <Text style={styles.moreText}>More Details →</Text>
        </TouchableOpacity>
      </View>

      {/* Next Step */}
      <Text style={styles.sectionTitle}>Your Next Step</Text>

      <View style={styles.nextStep}>
        <Text style={styles.stepText}>
          🛡️ Check your airport journey
        </Text>
      </View>

      {/* Explore */}
      <Text style={styles.sectionTitle}>Explore FlyMate</Text>

      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.feature}
          onPress={() => navigation.navigate("TrackBag")}
        >
          <Text style={styles.emoji}>🧳</Text>
          <Text style={styles.featureText}>Track Bag</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.feature}
          onPress={() => navigation.navigate("NavigationSetup")}
        >
          <Text style={styles.emoji}>🧭</Text>
          <Text style={styles.featureText}>Navigate</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.feature}
          onPress={() => navigation.navigate("FoodsShops")}
        >
          <Text style={styles.emoji}>🍔</Text>
          <Text style={styles.featureText}>Foods & Shops</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.feature}
          onPress={() => navigation.navigate("Notifications")}
        >
          <Text style={styles.emoji}>🔔</Text>
          <Text style={styles.featureText}>Notifications</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 35,
    marginBottom: 25,
  },

  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
  },

  subtitle: {
    color: colors.gray,
    marginTop: 5,
  },

  avatar: {
    backgroundColor: colors.secondary,
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "bold",
  },

  flightCard: {
    backgroundColor: colors.primary,
    padding: 22,
    borderRadius: 20,
    marginBottom: 25,
  },

  status: {
    color: "#B9D8E8",
    fontSize: 14,
  },

  flightNumber: {
    color: colors.white,
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 15,
  },

  route: {
    color: colors.white,
    fontSize: 20,
    marginTop: 8,
  },

  divider: {
    height: 1,
    backgroundColor: "#52677D",
    marginVertical: 18,
  },

  flightInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },

  infoLabel: {
    color: "#B9D8E8",
    fontSize: 12,
  },

  infoValue: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 5,
    maxWidth: 145,
  },

  moreButton: {
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 22,
  },

  moreText: {
    color: colors.primary,
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 12,
  },

  nextStep: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 14,
    marginBottom: 25,
  },

  stepText: {
    color: colors.text,
    fontWeight: "600",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  feature: {
    backgroundColor: colors.white,
    width: "48%",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 14,
  },

  emoji: {
    fontSize: 28,
    marginBottom: 10,
  },

  featureText: {
    color: colors.text,
    fontWeight: "600",
  },
});
