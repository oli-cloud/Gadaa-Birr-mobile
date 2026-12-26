
import React, { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  Alert,
  Keyboard,
} from "react-native";
import { useRouter } from "expo-router";

export default function SignUp() {
  const router = useRouter();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSignUp = () => {
    Keyboard.dismiss();

    if (
      name.trim() === "" ||
      email.trim() === "" ||
      phoneNumber.trim() === ""
    ) {
      setError("All fields are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address");
      return;
    }

    if (!/^\d{10}$/.test(phoneNumber)) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    setError("");

    Alert.alert(
      "Success",
      "Your registration was successful!",
      [
        {
          text: "OK",
          onPress: () => router.replace("/"),
        },
      ]
    );
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <Image
          source={require("./assets/logo.jpg")}
          style={styles.logo}
        />

        <Text style={styles.text}>Gada Bank</Text>
        <Text style={styles.title}>Welcome to Gada Birr</Text>
        <Text style={styles.loginTitle}>Sign Up</Text>
      </View>

      <View style={styles.loginContainer}>
        {/* Name */}
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          value={name}
          onChangeText={(value) => {
            setName(value);
            setError("");
          }}
          autoCapitalize="words"
        />

        {/* Email */}
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            setError("");
          }}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Phone Number */}
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your phone number"
          value={phoneNumber}
          onChangeText={(value) => {
            setPhoneNumber(value.replace(/\D/g, ""));
            setError("");
          }}
          keyboardType="phone-pad"
          maxLength={10}
        />

        {error !== "" && (
          <Text style={styles.errorText}>{error}</Text>
        )}

        {/* Sign Up Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleSignUp}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Create Account</Text>
        </TouchableOpacity>

        {/* Login Navigation */}
        <Text style={styles.signupText}>
          Already have an account?{" "}
          <Text
            style={styles.signupLink}
            onPress={() => router.replace("/")}
          >
            Login
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
  },

  container: {
    justifyContent: "center",
    alignItems: "center",
  },

  loginContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },

  label: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },

  input: {
    height: 45,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginTop: 8,
    marginBottom: 15,
    fontSize: 16,
  },

  errorText: {
    color: "red",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#c1121f",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  text: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#c1121f",
  },

  title: {
    fontSize: 18,
    color: "#c9184a",
    marginTop: 5,
  },

  loginTitle: {
    fontSize: 24,
    color: "#c1121f",
    marginTop: 25,
    fontWeight: "600",
  },

  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },

  signupText: {
    textAlign: "center",
    color: "black",
    margin: 20,
  },

  signupLink: {
    color: "#c1121f",
    fontWeight: "bold",
  },
});
