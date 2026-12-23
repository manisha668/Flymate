
import React from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet
} from "react-native";
import colors from "../constants/colors";

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Login to continue your journey.</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        secureTextEntry
        autoComplete="current-password"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ScanBoardingPass")}
      >
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>Don't have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    padding: 25,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.primary,
  },
  subtitle: {
    color: colors.gray,
    marginTop: 8,
    marginBottom: 35,
  },
  label: {
    color: colors.text,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  link: {
    color: colors.secondary,
    textAlign: "center",
    marginTop: 20,
  },
});
