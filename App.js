import React, { useState } from "react";
import OnboardingScreen from "./components/OnboardingScreen";
import LoginScreen from "./components/LoginScreen";
import MainPage from "./components/MainPage";
import ProfileScreen from "./components/ProfileScreen";

export default function App() {
  const [step, setStep] = useState("onboarding");
  const [userData, setUserData] = useState(null); 

  if (step === "onboarding") {
    return <OnboardingScreen onFinish={() => setStep("login")} />;
  }

  if (step === "login") {
    return (
      <LoginScreen
        onLogin={(data) => {
          setUserData(data);      
          setStep("home");       
        }}
      />
    );
  }

  if (step === "home") {
    return (
      <MainPage
        onProfilePress={() => setStep("profile")}
      />
    );
  }

  if (step === "profile") {
    return (
      <ProfileScreen
        userData={userData}    
        onBack={() => setStep("home")}
        onLogout={() => {
          setUserData(null);      
          setStep("login");
        }}
      />
    );
  }

  return null;
}
