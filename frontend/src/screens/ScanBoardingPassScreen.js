
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  ScrollView,
  Alert
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

// Basic parser for supported IATA-style boarding pass data
const parseBoardingPass = (data) => {
  if (!data || data[0] !== "M" || data.length < 58) {
    return null;
  }

  const passengerName = data.slice(2, 22).trim();
  const from = data.slice(30, 33).trim();
  const to = data.slice(33, 36).trim();
  const airline = data.slice(36, 39).trim();
  const flight = data.slice(39, 44).trim();
  const flightDate = data.slice(44, 47).trim();
  const seat = data.slice(48, 52).trim();

  return {
    passengerName: passengerName.replace("/", " "),
    from,
    to,
    flightNumber: airline + flight,
    flightDate,
    seat
  };
};

export default function ScanBoardingPassScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [manual, setManual] = useState(false);

  const [passengerName, setPassengerName] = useState("");
  const [flightNumber, setFlightNumber] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [seat, setSeat] = useState("");
  const [boardingTime, setBoardingTime] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [gate, setGate] = useState("");
  const [terminal, setTerminal] = useState("");

  const handleScan = ({ data }) => {
    const details = parseBoardingPass(data);

    if (details) {
      setScanned(true);

      navigation.navigate("FlightConfirmation", {
        flight: details
      });
    } else {
      Alert.alert(
        "Invalid Boarding Pass",
        "Please scan again or enter your flight details manually."
      );
    }
  };

  const continueManually = () => {
    if (
      !passengerName.trim() ||
      !flightNumber.trim() ||
      !from.trim() ||
      !to.trim() ||
      !seat.trim()
    ) {
      Alert.alert("Missing Details", "Please fill in all the fields.");
      return;
    }

    if (from.trim().toUpperCase() === to.trim().toUpperCase()) {
      Alert.alert("Invalid Airports", "Departure and arrival airports must be different.");
      return;
    }

    const flight = {
      passengerName: passengerName.trim(),
      flightNumber: flightNumber.trim().toUpperCase(),
      from: from.trim().toUpperCase(),
      to: to.trim().toUpperCase(),
      seat: seat.trim().toUpperCase(),
      boardingTime: boardingTime.trim(),
      departureTime: departureTime.trim(),
      gate: gate.trim(),
      terminal: terminal.trim()

    };

    navigation.navigate("FlightConfirmation", { flight });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#17152D" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Scan Boarding Pass</Text>
        <View style={{ width: 25 }} />
      </View>

      {manual ? (
        /* Manual Entry */
        <ScrollView
          style={styles.manualScroll}
          contentContainerStyle={styles.manualContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.manualHeading}>Enter Flight Details</Text>

          <Text style={styles.subtitle}>
            Enter the information shown on your boarding pass.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Passenger Name"
            placeholderTextColor="#888"
            value={passengerName}
            onChangeText={setPassengerName}
            autoCapitalize="words"
          />

          <TextInput
            style={styles.input}
            placeholder="Flight Number (e.g. AI302)"
            placeholderTextColor="#888"
            value={flightNumber}
            onChangeText={setFlightNumber}
            autoCapitalize="characters"
          />

          <TextInput
            style={styles.input}
            placeholder="Departure Airport (e.g. HYD)"
            placeholderTextColor="#888"
            value={from}
            onChangeText={setFrom}
            autoCapitalize="characters"
            maxLength={3}
          />

          <TextInput
            style={styles.input}
            placeholder="Arrival Airport (e.g. BLR)"
            placeholderTextColor="#888"
            value={to}
            onChangeText={setTo}
            autoCapitalize="characters"
            maxLength={3}
          />

          <TextInput
            style={styles.input}
            placeholder="Seat Number (e.g. 12A)"
            placeholderTextColor="#888"
            value={seat}
            onChangeText={setSeat}
            autoCapitalize="characters"
          />
          <TextInput
            style={styles.input}
            placeholder="Boarding Time (e.g. 06:30 PM)"
            placeholderTextColor="#888"
            value={boardingTime}
            onChangeText={setBoardingTime}
          />

          <TextInput
            style={styles.input}
            placeholder="Departure Time (e.g. 07:00 PM)"
            placeholderTextColor="#888"
            value={departureTime}
            onChangeText={setDepartureTime}
          />

<TextInput
  style={styles.input}
  placeholder="Gate Number (e.g. 24)"
  placeholderTextColor="#888"
  value={gate}
  onChangeText={setGate}
/>

<TextInput
  style={styles.input}
  placeholder="Terminal (e.g. T1)"
  placeholderTextColor="#888"
  value={terminal}
  onChangeText={setTerminal}
/> 

          <TouchableOpacity
            style={styles.manualButton}
            onPress={continueManually}
          >
            <Text style={styles.manualText}>Continue</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setManual(false)}>
            <Text style={styles.rescan}>Back to Scanner</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <>
          <Text style={styles.subtitle}>
            Align the boarding pass QR code within the frame.
          </Text>

          {/* Camera Section */}
          <View style={styles.scannerArea}>
            {!permission ? (
              <Text style={styles.permissionText}>
                Checking camera permission...
              </Text>
            ) : permission.granted ? (
              <>
                <CameraView
                  style={styles.camera}
                  facing="back"
                  barcodeScannerSettings={{
                    barcodeTypes: ["qr", "pdf417", "aztec"]
                  }}
                  onBarcodeScanned={scanned ? undefined : handleScan}
                />

                <View style={styles.scanFrame}>
                  <View style={[styles.corner, styles.topLeft]} />
                  <View style={[styles.corner, styles.topRight]} />
                  <View style={[styles.corner, styles.bottomLeft]} />
                  <View style={[styles.corner, styles.bottomRight]} />
                </View>
              </>
            ) : (
              <View style={styles.permissionBox}>
                <Text style={styles.permissionText}>
                  Camera access is required to scan your boarding pass.
                </Text>

                <TouchableOpacity
                  style={styles.allowButton}
                  onPress={requestPermission}
                >
                  <Text style={styles.allowText}>Allow Camera</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Bottom Section */}
          <View style={styles.bottomSection}>
            <TouchableOpacity
              style={styles.manualButton}
              onPress={() => setManual(true)}
            >
              <Text style={styles.manualText}>
                ▣  Enter Flight Manually
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#17152D"
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 25,
    paddingTop: 50
  },

  back: {
    color: "white",
    fontSize: 30
  },

  title: {
    color: "white",
    fontSize: 21,
    fontWeight: "bold"
  },

  subtitle: {
    color: "#D0CDE0",
    fontSize: 14,
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20
  },

  scannerArea: {
    flex: 1,
    minHeight: 280,
    backgroundColor: "#37344F",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden"
  },

  camera: {
    width: "100%",
    height: "100%"
  },

  scanFrame: {
    position: "absolute",
    width: 270,
    height: 270
  },

  corner: {
    position: "absolute",
    width: 60,
    height: 60,
    borderColor: "white",
    borderWidth: 5
  },

  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0
  },

  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0
  },

  permissionBox: {
    padding: 25,
    alignItems: "center"
  },

  permissionText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    marginBottom: 20
  },

  allowButton: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 30
  },

  allowText: {
    color: "#292044",
    fontWeight: "bold"
  },

  bottomSection: {
    minHeight: 130,
    backgroundColor: "#201D3B",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  manualScroll: {
    flex: 1
  },

  manualContent: {
    padding: 22,
    paddingBottom: 35
  },

  manualHeading: {
    color: "white",
    fontSize: 23,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 15
  },

  input: {
    backgroundColor: "white",
    width: "100%",
    padding: 15,
    borderRadius: 12,
    color: "#17152D",
    marginBottom: 15,
    fontSize: 15
  },

  manualButton: {
    backgroundColor: "white",
    paddingVertical: 17,
    paddingHorizontal: 28,
    borderRadius: 40,
    alignItems: "center",
    marginTop: 10
  },

  manualText: {
    color: "#292044",
    fontSize: 17,
    fontWeight: "bold"
  },

  rescan: {
    color: "#B9A5FF",
    marginTop: 18,
    fontWeight: "bold",
    textAlign: "center"
  }
});
