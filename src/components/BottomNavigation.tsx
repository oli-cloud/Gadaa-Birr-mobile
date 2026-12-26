import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { usePathname, useRouter } from "expo-router";

import {
  Home,
  ArrowLeftRight,
  ReceiptText,
  UserRound,
} from "lucide-react-native";

const tabs = [
  {
    title: "Home",
    route: "/home",
    icon: Home,
  },
  {
    title: "Transfer",
    route: "/transfer",
    icon: ArrowLeftRight,
  },
  {
    title: "Payments",
    route: "/payments",
    icon: ReceiptText,
  },
  {
    title: "Profile",
    route: "/profile",
    icon: UserRound,
  },
];

export default function BottomNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.bottomNav}>
      {tabs.map((item) => {
        const Icon = item.icon;
        const isActive = pathname.toLowerCase() === item.route.toLowerCase();

        return (
          <TouchableOpacity
            key={item.title}
            style={styles.navItem}
            activeOpacity={0.7}
            onPress={() => {
              if (!isActive) {
                router.navigate(item.route as any);
              }
            }}
          >
            <Icon
              size={23}
              color={isActive ? "#a90016" : "#999"}
              strokeWidth={isActive ? 2.5 : 1.8}
            />

            <Text
              style={[
                styles.navText,
                isActive && styles.activeNav,
              ]}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
    height: 68,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingBottom: 5,
  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  navText: {
    fontSize: 10,
    color: "#999",
    marginTop: 4,
  },

  activeNav: {
    color: "#a90016",
    fontWeight: "bold",
  },
});