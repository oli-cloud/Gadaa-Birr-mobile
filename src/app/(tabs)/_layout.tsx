
import { Tabs } from "expo-router";
import {
  Home,
  ArrowLeftRight,
  ReceiptText,
  UserRound,
} from "lucide-react-native";

const PRIMARY = "#a90016";
const INACTIVE = "#999999";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        
        tabBarActiveTintColor: PRIMARY,
        tabBarInactiveTintColor: INACTIVE,

        tabBarStyle: {
          height: 68,
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderTopColor: "#eee",
          paddingBottom: 5,
          paddingTop: 7,
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
        },
        
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Home size={23} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="transfer"
        options={{
          title: "Transfer",
          tabBarIcon: ({ color }) => (
            <ArrowLeftRight size={23} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="payments"
        options={{
          title: "Payments",
          tabBarIcon: ({ color }) => (
            <ReceiptText size={23} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <UserRound size={23} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
