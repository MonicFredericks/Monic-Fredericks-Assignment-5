import React from "react";
import { SafeAreaView, ScrollView, StyleSheet } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import Navbar from "./Navbar";
import HeroSec from "./HeroSec";
import OrderDeliverySection from "./OrderDeliverySection";
import MenuScreen from "./searchBar"

const Stack = createStackNavigator();

export default function MainPage({ onProfilePress }) {
  return (
    <SafeAreaView style={styles.container}>
      <Navbar onProfilePress={onProfilePress} />
        <HeroSec />
        <OrderDeliverySection />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <MenuScreen />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    paddingBottom: 20,
  },
});
