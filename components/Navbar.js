import React from "react";
import { View, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function Navbar({ onProfilePress }) {
  return (
    <View style={styles.navbar}>
      <View style={styles.placeholder} />
      <Image source={require("../assets/logo.png")} style={styles.logo} />
      <TouchableOpacity onPress={onProfilePress}>
      <Image source={require("../assets/profile.png")}style={styles.avatar}/>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    backgroundColor: "#D3D3D3",
    marginTop : 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  placeholder: {
    width: 35,
  },
  logo: {
    height: 70,
    width: 70,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});
