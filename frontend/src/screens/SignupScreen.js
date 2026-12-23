
import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../constants/colors";

export default function SignupScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Join FlyMate for a smoother journey.</Text>

      <TextInput style={styles.input} placeholder="Full Name" />
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ScanBoardingPass")}
      >
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Already have an account? Login</Text>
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
    marginBottom: 30,
  },
  input: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 18,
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
    fontWeight: "bold",
    fontSize: 16,
  },
  link: {
    color: colors.secondary,
    textAlign: "center",
    marginTop: 22,
  },
});
