
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import colors from "../constants/colors";

export default function NavigationSetupScreen({ navigation, route }) {
  const passedDestination = route.params?.destination || "";

  const [destination, setDestination] = useState(passedDestination);

  useEffect(() => {
    setDestination(passedDestination);
  }, [passedDestination]);

  const defaultPlaces = [
    "Security Check",
    "Immigration",
    "Restrooms",
    "Shopping Area",
    "Food Court",
    "Baggage Claim",
    "Gate 24",
  ];

  const places =
    passedDestination && !defaultPlaces.includes(passedDestination)
      ? [...defaultPlaces, passedDestination]
      : defaultPlaces;

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Airport Navigation</Text>

      <Text style={styles.subtitle}>
        {passedDestination
          ? "Your assigned boarding gate is selected."
          : "Where would you like to go?"}
      </Text>

      <Text style={styles.label}>Select Destination</Text>

      {places.map((place) => (
        <TouchableOpacity
          key={place}
          style={[
            styles.option,
            destination === place && styles.selected,
          ]}
          onPress={() => setDestination(place)}
        >
          <Text style={styles.optionText}>📍 {place}</Text>

          <Text style={styles.radio}>
            {destination === place ? "●" : "○"}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={[
          styles.button,
          !destination && { opacity: 0.5 },
        ]}
        disabled={!destination}
        onPress={() =>
          navigation.navigate("RouteGuidance", {
            destination,
          })
        }
      >
        <Text style={styles.buttonText}>
          Start Navigation →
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
    marginTop: 8,
    marginBottom: 30,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 15,
  },

  option: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 14,
    marginBottom: 13,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  selected: {
    borderWidth: 2,
    borderColor: colors.secondary,
  },

  optionText: {
    color: colors.primary,
    fontWeight: "600",
  },

  radio: {
    color: colors.secondary,
    fontSize: 18,
  },

  button: {
    backgroundColor: colors.primary,
    padding: 17,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});
