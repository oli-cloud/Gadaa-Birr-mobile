import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "react-native";
import { push } from "expo-router/build/global-state/router.js";
import { useRouter } from "expo-router";

export default function Profile() {
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar style="dark" backgroundColor="#fff" />

      <View
        style={{
          flex: 1,
          backgroundColor: "#F5F7FA",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Profile screen</Text>
        <Text
          style={{
            backgroundColor: "red",
            color: "white",
            paddingLeft: 10,
            paddingRight: 10,
            paddingVertical: 4,
            borderRadius: 5,
            margin: 4,
            fontSize: 22,
          }}
          onPress={() => router.replace("/")}
        >
          logout
        </Text>
      </View>
    </SafeAreaView>
  );
}
