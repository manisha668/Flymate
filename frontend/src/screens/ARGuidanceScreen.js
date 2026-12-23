
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../constants/colors";

export default function ARGuidanceScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹  Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>AR Guidance</Text>
      <Text style={styles.subtitle}>Find your way around the airport.</Text>

      <View style={styles.camera}>
        <Text style={styles.cameraIcon}>📷</Text>
        <Text style={styles.cameraText}>AR Camera Preview</Text>
        <Text style={styles.cameraSubtext}>
          Camera guidance will appear here.
        </Text>

        <Text style={styles.arrow}>⬆</Text>
        <Text style={styles.direction}>Continue Straight</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.destination}>📍 Destination: Gate 24</Text>
        <Text style={styles.distance}>Walk straight for 50 metres</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Finish Guidance</Text>
      </TouchableOpacity>
    </View>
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
    marginBottom: 20,
  },
  camera: {
    flex: 1,
    backgroundColor: "#183247",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  cameraIcon: {
    fontSize: 45,
  },
  cameraText: {
    color: colors.white,
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 15,
  },
  cameraSubtext: {
    color: "#D5E0EA",
    marginTop: 8,
  },
  arrow: {
    color: "#65E6B4",
    fontSize: 65,
    marginTop: 35,
  },
  direction: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  info: {
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 15,
    marginTop: 18,
  },
  destination: {
    color: colors.primary,
    fontWeight: "bold",
    fontSize: 16,
  },
  distance: {
    color: colors.gray,
    marginTop: 8,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 18,
    marginBottom: 15,
  },
  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },
});
