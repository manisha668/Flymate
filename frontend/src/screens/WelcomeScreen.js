import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../constants/colors";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.plane}>✈</Text>
      </View>

      <Text style={styles.title}>FlyMate</Text>
      <Text style={styles.tagline}>Your journey, made effortless.</Text>

      <Text style={styles.description}>
        Your smart airport companion for a smooth and stress-free journey.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Instructions")}
      >
        <Text style={styles.buttonText}>Get Started →</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>SMART AIRPORT COMPANION</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  logo: {
    backgroundColor: colors.primary,
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
  },
  plane: { fontSize: 45, color: colors.white },
  title: {
    fontSize: 38,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 20,
  },
  tagline: {
    fontSize: 17,
    color: colors.secondary,
    marginTop: 8,
  },
  description: {
    fontSize: 15,
    color: colors.gray,
    textAlign: "center",
    lineHeight: 24,
    marginVertical: 35,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 45,
    borderRadius: 30,
  },
  buttonText: {
    color: colors.white,
    fontSize: 17,
    fontWeight: "bold",
  },
  footer: {
    position: "absolute",
    bottom: 35,
    color: colors.gray,
    fontSize: 11,
    letterSpacing: 2,
  },
});