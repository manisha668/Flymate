
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

const sections = [
  {
    icon: "📄",
    title: "1. Travel Documents",
    color: "#EEF0FF",
    points: [
      "Domestic flights: Carry your flight ticket and a valid photo ID such as Aadhaar, Passport, Voter ID, Driving Licence or another accepted ID.",
      "International flights: Carry your valid passport and required visa.",
      "Keep your return or onward ticket if required.",
      "Keep hotel bookings, travel permits and other entry documents if required by your destination.",
      "Children and infants must have the documents required by the airline and destination.",
      "Keep original documents easily accessible.",
      "Check passport validity and visa requirements before international travel.",
    ],
  },
  {
    icon: "🎒",
    title: "2. Packing Your Baggage",
    color: "#F3EEFF",
    points: [
      "Pack clothes, footwear and personal items in your check-in bag.",
      "Keep your passport, ID, ticket, money and valuables in your cabin bag.",
      "Keep essential medicines in your cabin bag and carry prescriptions when needed.",
      "Do not carry prohibited items such as weapons or dangerous materials.",
      "Follow airline restrictions for liquids, sharp objects and electronic devices.",
      "Check cabin and check-in baggage weight and size limits with your airline.",
      "Do not pack power banks or spare lithium batteries in checked baggage. Follow airline rules for carrying them in the cabin.",
      "Attach your name and contact details to your luggage.",
    ],
  },
  {
    icon: "✈️",
    title: "3. Before Leaving Home",
    color: "#FFF6DF",
    points: [
      "Check your flight number, departure date and departure time.",
      "Complete online check-in through your airline's website or app, if available.",
      "Download or save your boarding pass.",
      "Check your departure terminal and flight status.",
      "Weigh your luggage and confirm it is within the airline allowance.",
      "Charge your mobile phone and keep your charger ready.",
      "Arrange transport to reach the airport on time.",
      "Keep your travel documents and baggage tag details accessible.",
      "Enable FlyMate notifications to receive available journey updates.",
    ],
  },
  {
    icon: "🏢",
    title: "4. After Reaching the Airport",
    color: "#EEF4FF",
    points: [
      "Go to the correct departure terminal.",
      "Show your ticket or booking confirmation and valid ID at the airport entrance when requested.",
      "Check the airport display screens for your airline and flight number.",
      "Find your airline's check-in counter.",
      "If you have not checked in online, complete check-in at the counter.",
      "Hand over your check-in baggage at the bag-drop counter.",
      "Collect your boarding pass if it has not already been issued.",
      "Keep your baggage receipt safely.",
    ],
  },
  {
    icon: "🛡️",
    title: "5. Security Check",
    color: "#F3EEFF",
    points: [
      "Follow the signs to the security screening area.",
      "Keep your boarding pass and ID ready.",
      "Place your cabin baggage and belongings in the screening trays as instructed.",
      "Remove laptops, belts or other items when security staff ask you to.",
      "Follow the instructions of airport security personnel.",
      "Walk through the screening area when instructed.",
      "Collect all your belongings after screening.",
      "Do not leave your baggage unattended.",
    ],
  },
  {
    icon: "🚪",
    title: "6. Immigration and Boarding",
    color: "#EEF0FF",
    points: [
      "International passengers must complete departure immigration formalities.",
      "Keep your passport, visa and boarding pass ready for immigration.",
      "Follow the signs to your boarding gate.",
      "Check airport display screens regularly because gate numbers may change.",
      "Use FlyMate navigation to find your gate when airport map support is available.",
      "Stay near your boarding gate and listen for announcements.",
      "Board when your group or row is called.",
      "Show your boarding pass and required documents at the gate.",
      "Find your seat, store your cabin baggage and fasten your seat belt.",
      "Listen carefully to the aircraft safety instructions.",
    ],
  },
  {
    icon: "🧳",
    title: "7. After Landing",
    color: "#FFF6DF",
    points: [
      "Remain seated until the aircraft reaches its parking position and the seat-belt sign is switched off.",
      "Collect all your cabin belongings before leaving the aircraft.",
      "Follow the signs to Arrivals and Baggage Claim.",
      "Check the airport screens for your baggage belt number.",
      "Collect your checked baggage and compare its tag with your baggage receipt.",
      "If your baggage is missing or damaged, report it to the airline baggage service desk before leaving the airport.",
      "International passengers must complete arrival immigration and customs formalities as applicable.",
    ],
  },
];

export default function InstructionsScreen({ navigation }) {
  const [expanded, setExpanded] = useState(0);

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.heading}>Before You Fly ✈️</Text>

        <Text style={styles.subtitle}>
          First time travelling by air? Follow this guide for a smooth journey.
        </Text>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Welcome, Traveller!</Text>
          <Text style={styles.noticeText}>
            Read these instructions carefully before your journey.
            They will help you prepare for every stage of your flight.
          </Text>
        </View>

        <Text style={styles.sectionHeading}>Your Travel Guide</Text>

        {sections.map((section, index) => (
          <View style={styles.card} key={index}>
            <TouchableOpacity
              style={[
                styles.cardHeader,
                { backgroundColor: section.color },
              ]}
              onPress={() =>
                setExpanded(expanded === index ? -1 : index)
              }
            >
              <Text style={styles.icon}>{section.icon}</Text>

              <Text style={styles.cardTitle}>{section.title}</Text>

              <Text style={styles.arrow}>
                {expanded === index ? "−" : "+"}
              </Text>
            </TouchableOpacity>

            {expanded === index && (
              <View style={styles.details}>
                {section.points.map((point, i) => (
                  <View style={styles.point} key={i}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.pointText}>{point}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}

        <View style={styles.reminder}>
          <Text style={styles.reminderTitle}>Important Reminder</Text>
          <Text style={styles.reminderText}>
            Travel rules, baggage allowances and document requirements
            may vary by airline, airport and destination. Always verify
            the latest requirements with your airline and official
            authorities before travelling.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.buttonText}>Continue →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    padding: 22,
    paddingTop: 60,
    paddingBottom: 25,
  },
  heading: {
    fontSize: 29,
    fontWeight: "bold",
    color: "#17152B",
  },
  subtitle: {
    fontSize: 15,
    color: "#777783",
    lineHeight: 23,
    marginTop: 10,
  },
  notice: {
    backgroundColor: "#F2EEFF",
    padding: 17,
    borderRadius: 14,
    marginTop: 25,
  },
  noticeTitle: {
    color: "#613BC5",
    fontSize: 17,
    fontWeight: "bold",
  },
  noticeText: {
    color: "#55516A",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#17152B",
    marginTop: 28,
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#EEEEF3",
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  icon: {
    fontSize: 23,
    marginRight: 12,
  },
  cardTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: "bold",
    color: "#292638",
  },
  arrow: {
    fontSize: 24,
    color: "#613BC5",
    fontWeight: "bold",
  },
  details: {
    padding: 16,
    gap: 13,
  },
  point: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  bullet: {
    color: "#613BC5",
    fontSize: 18,
    marginRight: 10,
    lineHeight: 22,
  },
  pointText: {
    flex: 1,
    color: "#555563",
    fontSize: 14,
    lineHeight: 22,
  },
  reminder: {
    backgroundColor: "#FFF6DF",
    padding: 17,
    borderRadius: 14,
    marginTop: 15,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6A5422",
  },
  reminderText: {
    fontSize: 13,
    lineHeight: 21,
    color: "#74694E",
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 15,
    backgroundColor: "#FFFFFF",
  },
  button: {
    backgroundColor: "#613BC5",
    padding: 17,
    borderRadius: 30,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
});
