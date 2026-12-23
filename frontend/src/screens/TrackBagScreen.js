
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import colors from "../constants/colors";

export default function TrackBagScreen({ navigation }) {
  const [bagTag, setBagTag] = useState("");
  const [tracked, setTracked] = useState(false);
  const [mode, setMode] = useState("");
  const [scanned, setScanned] = useState(false);

  const [permission, requestPermission] = useCameraPermissions();

  const trackBag = () => {
    if (!bagTag.trim()) {
      Alert.alert("Missing Bag Tag", "Please enter your baggage tag number.");
      return;
    }

    setTracked(true);
    setMode("");
  };

  const handleScan = ({ data }) => {
    if (scanned) return;

    setScanned(true);
    setBagTag(data.trim());
    setTracked(true);
    setMode("");
  };

  const openScanner = async () => {
    setTracked(false);
    setScanned(false);

    if (!permission?.granted) {
      const result = await requestPermission();

      if (!result.granted) {
        Alert.alert(
          "Camera Permission",
          "Please allow camera access to scan your baggage QR code."
        );
        return;
      }
    }

    setMode("scan");
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹  Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Track Your Bag</Text>
      <Text style={styles.subtitle}>
        Know where your luggage is.
      </Text>

      {!mode && !tracked && (
        <View style={styles.card}>
          <Text style={styles.bagIcon}>🧳</Text>

          <Text style={styles.heading}>Add Your Baggage</Text>
          <Text style={styles.description}>
            Choose how you want to enter your baggage tag number.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={openScanner}
          >
            <Text style={styles.buttonText}>
              ▣  Scan QR Code
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.manualButton}
            onPress={() => setMode("manual")}
          >
            <Text style={styles.manualButtonText}>
              ✎  Enter Manually
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {mode === "scan" && (
        <View style={styles.card}>
          <Text style={styles.heading}>Scan Baggage QR Code</Text>
          <Text style={styles.description}>
            Place the QR code on your baggage tag inside the camera frame.
          </Text>

          <View style={styles.cameraContainer}>
            <CameraView
              style={styles.camera}
              facing="back"
              barcodeScannerSettings={{
                barcodeTypes: ["qr"],
              }}
              onBarcodeScanned={scanned ? undefined : handleScan}
            />
          </View>

          <TouchableOpacity
            style={styles.manualButton}
            onPress={() => {
              setMode("manual");
              setScanned(false);
            }}
          >
            <Text style={styles.manualButtonText}>
              Enter Tag Number Manually
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setMode("");
              setScanned(false);
            }}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}

      {mode === "manual" && (
        <View style={styles.card}>
          <Text style={styles.bagIcon}>🧳</Text>
          <Text style={styles.heading}>Enter Bag Tag Number</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter baggage tag number"
            value={bagTag}
            onChangeText={setBagTag}
            autoCapitalize="characters"
          />

          <TouchableOpacity
            style={styles.button}
            onPress={trackBag}
          >
            <Text style={styles.buttonText}>🔍  Track Bag</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setMode("")}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}

      {tracked && (
        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>Bag Status</Text>
          <Text style={styles.tag}>Bag Tag: {bagTag}</Text>

          <Text style={styles.demoNote}>
            Sample tracking information – live airline updates are not connected.
          </Text>

          {[
            ["Checked In", "Sample update: 10:20 AM"],
            ["Screened", "Sample update: 10:32 AM"],
            ["Loaded", "Sample update: 11:00 AM"],
            ["On Belt", "Sample update: 11:20 AM"],
          ].map((item, index) => (
            <View style={styles.statusRow} key={item[0]}>
              <Text style={styles.check}>
                {index === 3 ? "🔵" : "🟢"}
              </Text>

              <View>
                <Text style={styles.statusName}>{item[0]}</Text>
                <Text style={styles.time}>{item[1]}</Text>
              </View>
            </View>
          ))}

          <TouchableOpacity
            style={styles.manualButton}
            onPress={() => {
              setTracked(false);
              setBagTag("");
              setMode("");
              setScanned(false);
            }}
          >
            <Text style={styles.manualButtonText}>Track Another Bag</Text>
          </TouchableOpacity>
        </View>
      )}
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
    marginBottom: 22,
  },

  card: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 18,
    alignItems: "center",
  },

  bagIcon: {
    fontSize: 45,
    marginBottom: 15,
  },

  heading: {
    color: colors.primary,
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 10,
  },

  description: {
    color: colors.gray,
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },

  button: {
    width: "100%",
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 16,
  },

  manualButton: {
    width: "100%",
    backgroundColor: colors.background,
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#D5E0EA",
  },

  manualButtonText: {
    color: colors.primary,
    fontWeight: "bold",
  },

  input: {
    width: "100%",
    backgroundColor: colors.background,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D5E0EA",
  },

  cameraContainer: {
    width: "100%",
    height: 300,
    overflow: "hidden",
    borderRadius: 15,
    marginBottom: 15,
  },

  camera: {
    flex: 1,
  },

  cancelText: {
    color: colors.secondary,
    fontWeight: "bold",
    marginTop: 18,
  },

  statusCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 18,
    marginTop: 22,
    marginBottom: 30,
  },

  statusTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.primary,
  },

  tag: {
    color: colors.gray,
    marginTop: 8,
    marginBottom: 15,
  },

  demoNote: {
    color: colors.gray,
    fontSize: 12,
    marginBottom: 20,
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  check: {
    fontSize: 20,
    marginRight: 15,
  },

  statusName: {
    color: colors.primary,
    fontWeight: "bold",
  },

  time: {
    color: colors.gray,
    fontSize: 12,
    marginTop: 4,
  },
});
