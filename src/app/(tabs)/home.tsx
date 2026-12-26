
import React, { useState, useEffect } from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  Bell,
  Eye,
  EyeOff,
  Send,
  Smartphone,
  ReceiptText,
  ArrowDownLeft,
  History,
  CreditCard,
  MoreHorizontal,
  Building2,
} from "lucide-react-native";

type UserData = {
  name: string;
  email: string;
  phoneNumber: string;
  registeredAt?: string;
};

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [showBalance, setShowBalance] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<UserData | null>(null);

  // Load registered user information
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("userData");

        if (storedUser) {
          const parsedUser: UserData = JSON.parse(storedUser);
          setUser(parsedUser);
        } else {
          router.replace("/");
        }
      } catch (error) {
        console.log("Error loading user information:", error);
        router.replace("/");
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, []);

  // Quick banking services
  const services = [
    { icon: Send, title: "Send Money" },
    { icon: ArrowDownLeft, title: "Cash Out" },
    { icon: Smartphone, title: "Buy Airtime" },
    { icon: ReceiptText, title: "Pay Bills" },
    { icon: Building2, title: "Bank Transfer" },
    { icon: CreditCard, title: "Card Services" },
    { icon: History, title: "Statements" },
    { icon: MoreHorizontal, title: "More" },
  ];

  // Recent transactions
  const transactions = [
    {
      icon: ArrowDownLeft,
      title: "Money Received",
      date: "Today • 10:30 AM",
      amount: "+ 2,500.00 ETB",
      type: "income",
    },
    {
      icon: Smartphone,
      title: "Mobile Airtime",
      date: "Yesterday • 02:15 PM",
      amount: "- 500.00 ETB",
      type: "expense",
    },
    {
      icon: Send,
      title: "Money Transfer",
      date: "23 Dec • 11:20 AM",
      amount: "- 1,000.00 ETB",
      type: "expense",
    },
  ];

  // Loading screen
  if (isLoading) {
    return (
      <View
        style={[
          styles.loadingContainer,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
          },
        ]}
      >
        <StatusBar
          backgroundColor="#a90016"
          barStyle="light-content"
        />

        <ActivityIndicator size="large" color="#a90016" />

        <Text style={styles.loadingText}>
          Loading your account...
        </Text>
      </View>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#a90016"
        barStyle="light-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: Math.max(insets.bottom, 15) + 15,
          },
        ]}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              paddingTop: insets.top + 15,
            },
          ]}
        >
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.name.charAt(0).toUpperCase()}
              </Text>
            </View>

            <View>
              <Text style={styles.welcome}>
                Welcome back!
              </Text>

              <Text style={styles.username}>
                {user.name}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.notification}
            activeOpacity={0.7}
          >
            <Bell size={22} color="#fff" />

            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>
              Available Balance
            </Text>

            <TouchableOpacity
              onPress={() => setShowBalance(!showBalance)}
              activeOpacity={0.7}
            >
              {showBalance ? (
                <EyeOff size={21} color="#a90016" />
              ) : (
                <Eye size={21} color="#a90016" />
              )}
            </TouchableOpacity>
          </View>

          <Text style={styles.balance}>
            {showBalance
              ? "25,000.00 ETB"
              : "••••••••••"}
          </Text>

          <View style={styles.accountRow}>
            <Text style={styles.accountNumber}>
              Phone: {user.phoneNumber}
            </Text>

            <Text style={styles.accountType}>
              Savings Account
            </Text>
          </View>

          <View style={styles.balanceDivider} />

          <View style={styles.balanceFooter}>
            <Text style={styles.bankName}>
              GADA BANK
            </Text>

            <View style={styles.statusContainer}>
              <View style={styles.statusDot} />

              <Text style={styles.accountStatus}>
                Active
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Services */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Quick Services
          </Text>

          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAll}>
              See all
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.servicesCard}>
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <TouchableOpacity
                key={index}
                style={styles.serviceItem}
                activeOpacity={0.7}
              >
                <View style={styles.serviceIconContainer}>
                  <Icon
                    size={23}
                    color="#a90016"
                    strokeWidth={2}
                  />
                </View>

                <Text style={styles.serviceText}>
                  {service.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Promotion */}
        <View style={styles.promotionCard}>
          <View style={styles.promotionContent}>
            <Text style={styles.promotionTitle}>
              Banking Made Easy!
            </Text>

            <Text style={styles.promotionDescription}>
              Fast, secure and convenient banking with Gada Bank.
            </Text>
          </View>

          <Building2
            size={43}
            color="#ffffff"
            strokeWidth={1.5}
          />
        </View>

        {/* Recent Transactions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Recent Transactions
          </Text>

          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAll}>
              View all
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionsCard}>
          {transactions.map((item, index) => {
            const Icon = item.icon;

            return (
              <View key={index}>
                <View style={styles.transactionItem}>
                  <View style={styles.transactionLeft}>
                    <View style={styles.transactionIcon}>
                      <Icon
                        size={20}
                        color="#a90016"
                        strokeWidth={2}
                      />
                    </View>

                    <View>
                      <Text style={styles.transactionTitle}>
                        {item.title}
                      </Text>

                      <Text style={styles.transactionDate}>
                        {item.date}
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={[
                      styles.transactionAmount,
                      item.type === "income"
                        ? styles.income
                        : styles.expense,
                    ]}
                  >
                    {item.amount}
                  </Text>
                </View>

                {index !== transactions.length - 1 && (
                  <View style={styles.separator} />
                )}
              </View>
            );
          })}
        </View>

        <View style={{ height: 10 }} />
      </ScrollView>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f6fa",
  },

  loadingText: {
    marginTop: 12,
    color: "#777",
    fontSize: 14,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  // Header
  header: {
    backgroundColor: "#a90016",
    paddingHorizontal: 20,
    paddingBottom: 65,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 25,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  avatarText: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#a90016",
  },

  welcome: {
    color: "#f4dadd",
    fontSize: 13,
  },

  username: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 17,
    marginTop: 4,
  },

  notification: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: "#bd293c",
    alignItems: "center",
    justifyContent: "center",
  },

  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#ffd166",
    position: "absolute",
    top: 8,
    right: 9,
  },

  // Balance Card
  balanceCard: {
    backgroundColor: "#fff",
    marginHorizontal: 18,
    marginTop: -43,
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  balanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  balanceLabel: {
    color: "#777",
    fontSize: 14,
  },

  balance: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#222",
    marginVertical: 15,
  },

  accountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  accountNumber: {
    color: "#888",
    fontSize: 12,
  },

  accountType: {
    color: "#888",
    fontSize: 12,
  },

  balanceDivider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 16,
  },

  balanceFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  bankName: {
    color: "#a90016",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: "#16864a",
    marginRight: 5,
  },

  accountStatus: {
    color: "#16864a",
    fontSize: 12,
  },

  // Section Header
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
  },

  seeAll: {
    color: "#a90016",
    fontWeight: "600",
    fontSize: 13,
  },

  // Quick Services
  servicesCard: {
    marginHorizontal: 18,
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 8,
    flexDirection: "row",
    flexWrap: "wrap",
  },

  serviceItem: {
    width: "25%",
    alignItems: "center",
    marginBottom: 18,
  },

  serviceIconContainer: {
    width: 50,
    height: 50,
    backgroundColor: "#fcebed",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  serviceText: {
    fontSize: 11,
    color: "#444",
    fontWeight: "500",
    textAlign: "center",
  },

  // Promotion
  promotionCard: {
    backgroundColor: "#a90016",
    marginHorizontal: 18,
    marginTop: 22,
    padding: 20,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  promotionContent: {
    flex: 1,
  },

  promotionTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  promotionDescription: {
    color: "#f5dadd",
    fontSize: 12,
    marginTop: 7,
    lineHeight: 18,
  },

  // Transactions
  transactionsCard: {
    marginHorizontal: 18,
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 15,
  },

  transactionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 17,
  },

  transactionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  transactionIcon: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: "#fcebed",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  transactionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
  },

  transactionDate: {
    color: "#999",
    fontSize: 11,
    marginTop: 5,
  },

  transactionAmount: {
    fontSize: 12,
    fontWeight: "bold",
  },

  income: {
    color: "#16864a",
  },

  expense: {
    color: "#333",
  },

  separator: {
    height: 1,
    backgroundColor: "#f0f0f0",
  },
});
