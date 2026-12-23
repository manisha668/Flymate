
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

import colors from "../constants/colors";

export default function FlightDetailsScreen({ navigation, route }) {
  const flight = route.params?.flight || {};

  const handleNavigateToGate = () => {
    const gate = String(flight.gate || "").trim();

    if (!gate || gate.toLowerCase() === "not assigned") {
      Alert.alert(
        "Gate Not Available",
        "Please check your latest flight information for the assigned gate."
      );
      return;
    }

    const destination = /^gate\b/i.test(gate)
      ? gate
      : `Gate ${gate}`;

    navigation.navigate("RouteGuidance", {
      destination,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Flight Details</Text>

      <View style={styles.card}>
        <Text style={styles.status}>
          ✈️ Your Flight Information
        </Text>

        <Text style={styles.route}>
          {flight.from || "---"} → {flight.to || "---"}
        </Text>

        <Text style={styles.flightNumber}>
          Flight: {flight.flightNumber || "Not available"}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Passenger Information
        </Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Passenger</Text>
          <Text style={styles.value}>
            {flight.passengerName || "Not available"}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Seat</Text>
          <Text style={styles.value}>
            {flight.seat || "Not assigned"}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Flight Schedule
        </Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Boarding Time</Text>
          <Text style={styles.value}>
            {flight.boardingTime || "Not available"}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Departure Time</Text>
          <Text style={styles.value}>
            {flight.departureTime || "Not available"}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Airport Information
        </Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Terminal</Text>
          <Text style={styles.value}>
            {flight.terminal || "Not assigned"}
          </Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Gate</Text>
          <Text style={styles.value}>
            {flight.gate || "Not assigned"}
          </Text>
        </View>

        <View style={styles.nextStep}>
          <Text style={styles.label}>
            📍 Next Action
          </Text>

          <Text style={styles.action}>
            Check the latest airport announcements and reach
            your boarding gate before boarding closes.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleNavigateToGate}
        >
          <Text style={styles.buttonText}>
            ➤ Navigate to Gate
          </Text>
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

  back: {
    color: colors.primary,
    fontSize: 17,
    marginTop: 25,
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: colors.primary,
    marginVertical: 22,
  },

  card: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 18,
    marginBottom: 25,
  },

  status: {
    color: colors.secondary,
    fontWeight: "bold",
    marginBottom: 25,
  },

  route: {
    fontSize: 23,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 12,
  },

  flightNumber: {
    color: colors.gray,
    fontSize: 15,
    marginBottom: 15,
  },

  divider: {
    height: 1,
    backgroundColor: "#E5EAF0",
    marginVertical: 18,
  },

  sectionTitle: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 15,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
  },

  label: {
    color: colors.gray,
    fontSize: 13,
  },

  value: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: "bold",
    maxWidth: "55%",
    textAlign: "right",
  },

  nextStep: {
    backgroundColor: "#DDF1FA",
    padding: 16,
    borderRadius: 12,
    marginVertical: 20,
  },

  action: {
    color: colors.primary,
    fontWeight: "bold",
    marginTop: 8,
    lineHeight: 21,
  },

  button: {
    backgroundColor: colors.secondary,
    padding: 16,
    borderRadius: 25,
    alignItems: "center",
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },
});
