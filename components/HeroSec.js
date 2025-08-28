import React from "react";
import { View, Text, Image, StyleSheet, TextInput, TouchableOpacity } from "react-native";

export default function HeroSec() {
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.textContainer}>
          <Text style={styles.heading}>MON's Chill and Grill</Text>
          <Text style={styles.heading2}>Discover Your Dream Place</Text>
          <Text style={styles.subHeading}>Find the best spots just for you</Text>
          <Text style={styles.about}>
            We help you find the most amazing destinations, curated based on your interests.
          </Text>
        </View>

        <Image
          source={require("../assets/hero-image.jpg")}
          style={styles.heroImage}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 0,
  },
  topSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  heading: {
    textAlign: "center",
    fontStyle: "italic",
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },
  heading2: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
  },
  subHeading: {
    fontSize: 18,
    color: "#555",
    marginTop: 4,
  },
  about: {
    fontSize: 14,
    color: "#777",
    marginTop: 8,
    lineHeight: 20,
  },
  heroImage: {
    width: 150,
    height: 150,
    borderRadius: 12,
    resizeMode: "cover",
  },
});
