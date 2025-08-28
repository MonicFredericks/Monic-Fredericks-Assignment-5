import React from 'react';
import { View, Text, StyleSheet, ImageBackground, Image, TouchableOpacity } from 'react-native';

export default function OnboardingScreen({ onFinish }) {
  return (
    <ImageBackground
      source={{ uri: 'https://plus.unsplash.com/premium_photo-1737756896954-f05e873497f6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}}
      style={styles.background}
      blurRadius={5}
    >
      <View style={styles.container}>
        <Image
        source={require("../assets/logo.png")}
          style={styles.logo}
        />
        <Text style={styles.title}>MON's Chill & Grill</Text>
        <Text style={styles.subtitle}>Where Flavor Meets Aesthetic</Text>
        <Text style={styles.description}>
          Browers our menu, discover your favourites, and enjoy our amazing Scenery.
        </Text>

        <TouchableOpacity style={styles.button} onPress={onFinish}>
          <Text style={styles.buttonText}>Let's Get Started</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        Remember to tell your friends about us! 
      </Text>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: {
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: 20,
  },
  logo: { 
  width: 200, 
  height: 200,      
  marginBottom: 20 
  },
  title: { 
  fontSize: 26, 
  fontWeight: 'bold', 
  color: '#ffffffff' 
  },
  subtitle: { 
  fontSize: 18, 
  color: '#fff', 
  marginTop: 8 
  },
  description: {
  color: '#fff',
  fontSize: 15,
  marginTop: 15,
  textAlign: 'center',
  lineHeight: 22,
  },
  button: {
  backgroundColor: '#cc6600',
  paddingVertical: 14,
  paddingHorizontal: 40,
  borderRadius: 8,
  marginTop: 30,
  },
  buttonText: { 
  color: '#fff', 
  fontWeight: 'bold', 
  fontSize: 16 
  },
  footer: { 
  fontSize: 10, 
  color: '#fff', 
  textAlign: 'center', 
  marginBottom: 15 
  },
});
