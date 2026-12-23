
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import colors from "../constants/colors";

export default function FlightConfirmationScreen({ navigation, route }) {
  const flight = route.params?.flight || {};

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>✈️</Text>

      <Text style={styles.title}>Review Your Flight</Text>
      <Text style={styles.subtitle}>
        Check your flight details before continuing.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>PASSENGER NAME</Text>
        <Text style={styles.value}>
          {flight.passengerName || "Not available"}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>FLIGHT NUMBER</Text>
        <Text style={styles.value}>
          {flight.flightNumber || "Not available"}
        </Text>

        <View style={styles.route}>
          <View>
            <Text style={styles.airport}>{flight.from || "---"}</Text>
            <Text style={styles.label}>Departure</Text>
          </View>

          <Text style={styles.arrow}>→</Text>

          <View>
            <Text style={styles.airport}>{flight.to || "---"}</Text>
            <Text style={styles.label}>Arrival</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.label}>SEAT</Text>
            <Text style={styles.value}>{flight.seat || "Not available"}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>GATE</Text>
            <Text style={styles.value}>{flight.gate || "Not available"}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.label}>BOARDING TIME</Text>
            <Text style={styles.value}>
              {flight.boardingTime || "Not available"}
            </Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>DEPARTURE TIME</Text>
            <Text style={styles.value}>
              {flight.departureTime || "Not available"}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.label}>TERMINAL</Text>
        <Text style={styles.value}>
          {flight.terminal || "Not available"}
        </Text>
      </View>

      <Text style={styles.note}>
        Please check these details against your original boarding pass.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("MainTabs", { flight })}
      >
        <Text style={styles.buttonText}>Confirm & Continue</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("ScanBoardingPass")}
      >
        <Text style={styles.rescan}>Scan / Enter Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    justifyContent: "center"
  },

  icon: {
    fontSize: 38,
    textAlign: "center",
    marginBottom: 8
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: colors.primary,
    textAlign: "center"
  },

  subtitle: {
    color: colors.gray,
    textAlign: "center",
    marginVertical: 12
  },

  card: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 18
  },

  label: {
    color: colors.gray,
    fontSize: 11,
    marginBottom: 6
  },

  value: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "bold"
  },

  route: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 22
  },

  airport: {
    color: colors.primary,
    fontSize: 23,
    fontWeight: "bold"
  },

  arrow: {
    color: colors.secondary,
    fontSize: 25
  },

  divider: {
    height: 1,
    backgroundColor: "#E5EAF0",
    marginVertical: 15
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  infoItem: {
    flex: 1
  },

  note: {
    color: colors.gray,
    textAlign: "center",
    fontSize: 12,
    marginVertical: 15
  },

  button: {
    backgroundColor: colors.secondary,
    padding: 16,
    borderRadius: 25,
    alignItems: "center"
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 16
  },

  rescan: {
    color: colors.secondary,
    textAlign: "center",
    marginTop: 15,
    fontWeight: "bold"
  }
});
