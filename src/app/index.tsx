
import React, { useState, useEffect } from "react";
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function App() {
  const router = useRouter();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // Load saved phone number
  useEffect(() => {
    const loadPhoneNumber = async () => {
      try {
        const savedPhone = await AsyncStorage.getItem("phoneNumber");

        if (savedPhone) {
          setPhoneNumber(savedPhone);
        }
      } catch (error) {
        console.log("Error loading phone number:", error);
      }
    };

    loadPhoneNumber();
  }, []);

// Handle Login
const handleLogin = async () => {
  Keyboard.dismiss();
  setError("");

  if (phoneNumber.trim() === "") {
    setError("Phone number is required");
    return;
  }

  if (!/^\d{10}$/.test(phoneNumber)) {
    setError("Enter a valid 10-digit phone number");
    return;
  }

  setLoading(true);

  try {
    // Retrieve registered user information
    const storedUser = await AsyncStorage.getItem("userData");

    if (!storedUser) {
      setError("No registered account found. Please sign up.");
      return;
    }

    const user = JSON.parse(storedUser);

    // Verify registered phone number
    if (phoneNumber.trim() === user.phoneNumber) {

      // Save logged-in phone number
      await AsyncStorage.setItem("phoneNumber", user.phoneNumber);

      setError("");

      router.replace("/home");

    } else {
      setError("Invalid phone number");
    }

  } catch (error) {
    console.log("Login error:", error);
    setError("Unable to login. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <View style={styles.mainContainer}>
      <StatusBar style="dark" backgroundColor="#fff" />

      <View style={styles.container}>
        <Image
          source={require("../../assets/images/logo.jpg")}
          style={styles.logo}
        />

        <Text style={styles.text}>Gada Bank</Text>
        <Text style={styles.title}>Welcome to Gada Birr</Text>
        <Text style={styles.loginTitle}>Login</Text>
      </View>

      <View style={styles.loginContainer}>
        <Text style={styles.label}>Phone Number</Text>

        <TextInput
          style={[
            styles.input,
            error ? styles.inputError : null,
            isFocused ? styles.inputFocused : null,
          ]}
          placeholder="Enter your phone number"
          keyboardType="phone-pad"
          maxLength={10}
          value={phoneNumber}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChangeText={(value) => {
            setPhoneNumber(value.replace(/\D/g, ""));
            setError("");
          }}
        />

        {error !== "" && (
          <Text style={styles.errorText}>{error}</Text>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          activeOpacity={0.8}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Loading..." : "Next"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.signupText}>
          Don't have an account?{" "}
          <Text
            style={styles.signupLink}
            onPress={() => router.push("/signUp")}
          >
            Sign up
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
    marginTop: 25,
  },
  label: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  input: {
    height: 48,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginTop: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  inputFocused: {
    borderColor: "#007AFF",
    backgroundColor: "#F4F9FF",
  },
  inputError: {
    borderColor: "red",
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
    color: "white",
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
    marginTop: 30,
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
