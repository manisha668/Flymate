
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import colors from "../constants/colors";

export default function RouteGuidanceScreen({ navigation, route }) {
  const destination = route.params?.destination || "Gate 24";

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Route Guidance</Text>
      <Text style={styles.subtitle}>Your airport journey</Text>

      <View style={styles.destinationCard}>
        <Text style={styles.label}>YOUR DESTINATION</Text>

        <Text style={styles.destination}>
          📍 {destination}
        </Text>

        <Text style={styles.time}>
          🚶 Demo estimated walk: 6 minutes
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Your Route</Text>

      <View style={styles.map}>
        <View style={styles.routeLine} />

        <View style={styles.point}>
          <Text style={styles.pointIcon}>🟢</Text>
          <Text style={styles.pointText}>Your Location</Text>
        </View>

        <View style={styles.point}>
          <Text style={styles.pointIcon}>🔵</Text>
          <Text style={styles.pointText}>Main Corridor</Text>
        </View>

        <View style={styles.point}>
          <Text style={styles.pointIcon}>📍</Text>
          <Text style={styles.pointText}>{destination}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        Walking Instructions
      </Text>

      <View style={styles.instruction}>
        <Text style={styles.number}>1</Text>
        <Text style={styles.instructionText}>
          Start from your current location.
        </Text>
      </View>

      <View style={styles.instruction}>
        <Text style={styles.number}>2</Text>
        <Text style={styles.instructionText}>
          Walk straight through the main corridor.
        </Text>
      </View>

      <View style={styles.instruction}>
        <Text style={styles.number}>3</Text>
        <Text style={styles.instructionText}>
          Follow the airport signs to {destination}.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.buttonText}>
          Finish Navigation
        </Text>
      </TouchableOpacity>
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
    marginTop: 20,
  },

  subtitle: {
    color: colors.gray,
    marginTop: 6,
  },

  destinationCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 16,
    marginTop: 22,
  },

  label: {
    color: colors.gray,
    fontSize: 12,
  },

  destination: {
    fontSize: 21,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 10,
  },

  time: {
    color: colors.secondary,
    marginTop: 12,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 25,
    marginBottom: 15,
  },

  map: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 16,
  },

  routeLine: {
    position: "absolute",
    left: 32,
    top: 45,
    bottom: 45,
    width: 3,
    backgroundColor: colors.secondary,
  },

  point: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },

  pointIcon: {
    fontSize: 20,
    marginRight: 15,
  },

  pointText: {
    color: colors.primary,
    fontWeight: "600",
  },

  instruction: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  number: {
    backgroundColor: colors.secondary,
    color: colors.white,
    padding: 9,
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 13,
    fontWeight: "bold",
  },

  instructionText: {
    color: colors.text,
    flex: 1,
  },

  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 15,
    marginBottom: 30,
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },
});
