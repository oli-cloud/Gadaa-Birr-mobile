
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Smartphone,
  Zap,
  Wifi,
  Droplets,
  Tv,
  ReceiptText,
  ChevronRight,
  History,
} from "lucide-react-native";

const PRIMARY = "#a90016";

const paymentServices = [
  { title: "Mobile Airtime", subtitle: "Recharge your phone", icon: Smartphone },
  { title: "Electricity", subtitle: "Pay electricity bills", icon: Zap },
  { title: "Internet", subtitle: "Internet subscription", icon: Wifi },
  { title: "Water Bill", subtitle: "Pay water bills", icon: Droplets },
  { title: "TV Subscription", subtitle: "Pay TV packages", icon: Tv },
  { title: "Other Payments", subtitle: "Other services", icon: ReceiptText },
];

const recentPayments = [
  {
    title: "Mobile Airtime",
    date: "Today, 10:30 AM",
    amount: "-500.00 ETB",
  },
  {
    title: "Electricity Bill",
    date: "Yesterday, 2:15 PM",
    amount: "-1,200.00 ETB",
  },
  {
    title: "Internet Payment",
    date: "22 Dec 2026",
    amount: "-850.00 ETB",
  },
];

export default function Payments() {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar style="dark" backgroundColor="#fff" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Payments</Text>
          <Text style={styles.headerSubtitle}>
            Pay bills and manage your payments
          </Text>
        </View>

        {/* Featured Card */}
        <View style={styles.featuredCard}>
          <View style={styles.featuredIcon}>
            <ReceiptText size={26} color="#fff" />
          </View>

          <View style={styles.featuredContent}>
            <Text style={styles.featuredTitle}>Easy Payments</Text>
            <Text style={styles.featuredSubtitle}>
              Pay your bills quickly and securely with Gada Bank.
            </Text>
          </View>
        </View>

        {/* Payment Services */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Payment Services</Text>
          <Text style={styles.sectionCount}>6 Services</Text>
        </View>

        <View style={styles.servicesGrid}>
          {paymentServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <TouchableOpacity
                key={index}
                style={styles.serviceCard}
                activeOpacity={0.7}
                onPress={() => console.log(`${service.title} selected`)}
              >
                <View style={styles.serviceIcon}>
                  <Icon size={24} color={PRIMARY} />
                </View>

                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceSubtitle}>
                  {service.subtitle}
                </Text>

                <ChevronRight
                  size={17}
                  color="#aaa"
                  style={styles.serviceArrow}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Recent Payments */}
        <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Recent Payments</Text>
          <History size={19} color={PRIMARY} />
        </View>

        <View style={styles.recentCard}>
          {recentPayments.map((payment, index) => (
            <View key={index}>
              <View style={styles.transactionRow}>
                <View style={styles.transactionIcon}>
                  <ReceiptText size={20} color={PRIMARY} />
                </View>

                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionTitle}>
                    {payment.title}
                  </Text>
                  <Text style={styles.transactionDate}>
                    {payment.date}
                  </Text>
                </View>

                <Text style={styles.transactionAmount}>
                  {payment.amount}
                </Text>
              </View>

              {index !== recentPayments.length - 1 && (
                <View style={styles.separator} />
              )}
            </View>
          ))}
        </View>

        <Text style={styles.footer}>Gada Bank • Secure Digital Banking</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 22,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#222",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#777",
    marginTop: 5,
  },
  featuredCard: {
    backgroundColor: PRIMARY,
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  featuredIcon: {
    width: 55,
    height: 55,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  featuredContent: {
    flex: 1,
  },
  featuredTitle: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 5,
  },
  featuredSubtitle: {
    fontSize: 12,
    color: "#fff",
    lineHeight: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
  },
  sectionCount: {
    fontSize: 12,
    color: PRIMARY,
    fontWeight: "600",
  },
  servicesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  serviceCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    minHeight: 145,
    elevation: 1,
  },
  serviceIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: "#FFF0F1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#222",
  },
  serviceSubtitle: {
    fontSize: 11,
    color: "#888",
    marginTop: 5,
  },
  serviceArrow: {
    position: "absolute",
    right: 12,
    top: 15,
  },
  recentHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  recentCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 15,
  },
  transactionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
  },
  transactionIcon: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: "#FFF0F1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#222",
  },
  transactionDate: {
    fontSize: 11,
    color: "#999",
    marginTop: 5,
  },
  transactionAmount: {
    fontSize: 12,
    fontWeight: "bold",
    color: PRIMARY,
  },
  separator: {
    height: 1,
    backgroundColor: "#F0F0F0",
  },
  footer: {
    textAlign: "center",
    color: "#999",
    fontSize: 11,
    marginTop: 22,
  },
});
