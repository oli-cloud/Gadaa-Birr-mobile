
import { Stack } from "expo-router";
import "./global.css";
    

export default function RootLayout() {
  return (

    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    > 
      <Stack.Screen name="index" />
      <Stack.Screen name="signUp" />
      <Stack.Screen name="home" />
      <Stack.Screen name="transfer" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="payments" />
      
    </Stack>
  );
}
