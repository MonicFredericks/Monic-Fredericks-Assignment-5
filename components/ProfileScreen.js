import React, { useState, useEffect } from "react";
import { 
  SafeAreaView, ScrollView, View, Text, TextInput, Image, 
  TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform 
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; 

export default function ProfileScreen({ userData, onBack, onLogout }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");

  const [snapshot, setSnapshot] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (userData) {
      const next = {
        firstName: userData.firstName || "",
        lastName:  userData.lastName  || "",
        email:     userData.email     || "",
        phone:     userData.phone     || "",
      };
      setFirstName(next.firstName);
      setLastName(next.lastName);
      setEmail(next.email);
      setPhone(next.phone);
      setSnapshot(next); 
    }
  }, [userData]);

  const handleSave = () => {
    const next = { firstName, lastName, email, phone };
    setSnapshot(next);        
    alert("Changes saved");
  };

  const handleDiscard = () => {
  setFirstName("");
  setLastName("");
  setEmail("");
  setPhone("");
  setSnapshot({ firstName: "", lastName: "", email: "", phone: "" });
};
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Image
          source={{ uri: "" }}
          style={styles.logo}
        />
        <Image source={require("../assets/profile.png")}
          style={styles.smallAvatar}
        />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Personal information</Text>
          </View>

          <View style={styles.avatarSection}>
          <Image source={require("../assets/profile.png")}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.changeBtn}>
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.removeBtn}>
              <Text style={styles.removeText}>Remove</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>First name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter first name"
              value={firstName}
              onChangeText={setFirstName}
            />

            <Text style={styles.label}>Last name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter last name"
              value={lastName}
              onChangeText={setLastName}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Phone number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>

          <View style={styles.bottomButtons}>
            <TouchableOpacity style={styles.discardBtn} onPress={handleDiscard}>
              <Text style={styles.discardText}>Discard changes</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Save changes</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topBar: {
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    backgroundColor: "#fff",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
  smallAvatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
  },
  container: {
    padding: 20,
    paddingTop: 70, 
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  changeText: {
    color: "#fff",
    fontWeight: "600",
  },
  removeText: {
    color: "#333",
    fontWeight: "600",
  },
  form: {
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  logoutBtn: {
    backgroundColor: "#F4CE14",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
  },
  bottomButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  discardBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  discardText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
  },
  saveBtn: {
    backgroundColor: "#495E57",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  saveText: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "600",
  },
  avatarSection: {
    flexDirection: "column", 
    alignItems: "center", 
    marginBottom: 25,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15, 
  },
  changeBtn: {
    backgroundColor: "#495E57",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
    marginBottom: 10, 
  },
  removeBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
});
