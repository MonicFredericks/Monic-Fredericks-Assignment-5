import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, 
  ImageBackground, Image, ScrollView, KeyboardAvoidingView, Platform 
} from 'react-native';

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }
    onLogin({ email, password }); 
  }

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1576473330911-c41aec45b972?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
      style={styles.background}
      blurRadius={5}
    >
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.container}>
          <Image source={require("../assets/logo.png")} style={styles.logo} />
          <Text style={styles.subtitle}>Welcome Back!</Text>
          <Text style={styles.description}>Log in to order your favorite dishes with ease</Text>

          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#999"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginText}>Log In</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.googleButton}>
              <Text style={styles.googleText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.fbButton}>
              <Text style={styles.fbText}>Continue with Facebook</Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={styles.link}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={styles.link}>Don't have an account? Sign up</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>Remember to tell your friends about us!</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { 
  flexGrow: 1, 
  alignItems: 'center', 
  justifyContent: 'center',
  paddingHorizontal: 20 
  },
  logo: { 
  width: 170, 
  height: 170, 
  marginTop: 30, 
  marginBottom: 5 
  },
  subtitle: { 
  fontSize: 22, 
  fontWeight: 'bold', 
  color: '#fff', 
  marginTop: 10 
  },
  description: { 
  color: '#fff', 
  fontSize: 14, 
  marginBottom: 20, 
  textAlign: 'center' 
  },
  form: { 
  backgroundColor: 'rgba(255,255,255,0.95)', 
  borderRadius: 12, 
  padding: 20, 
  width: '100%', 
  maxWidth: 350 
  },
  input: { 
  height: 45, 
  borderColor: '#ddd', 
  borderWidth: 1, 
  borderRadius: 8, 
  marginBottom: 15, 
  paddingHorizontal: 10, 
  backgroundColor: '#fff' 
  },
  loginButton: { 
  backgroundColor: '#cc6600', 
  paddingVertical: 12, 
  borderRadius: 8, 
  marginBottom: 10 
  },
  loginText: { 
  color: '#fff', 
  textAlign: 'center', 
  fontWeight: 'bold' 
  },
  googleButton: { 
  backgroundColor: '#fff', 
  borderColor: '#ddd', 
  borderWidth: 1, 
  paddingVertical: 12, 
  borderRadius: 8, 
  marginBottom: 10 
  },
  googleText: { 
  textAlign: 'center', 
  fontWeight: '500' 
  },
  fbButton: { 
  backgroundColor: '#4267B2', 
  paddingVertical: 12, 
  borderRadius: 8, 
  marginBottom: 10 
  },
  fbText: { 
  color: '#fff', 
  textAlign: 'center', 
  fontWeight: '500' 
  },
  link: { 
  textAlign: 'center', 
  color: '#007bff', 
  marginTop: 10 
  },
  footer: { 
  fontSize: 10, 
  color: '#fff', 
  marginTop: 20, 
  textAlign: 'center' 
  },
});
