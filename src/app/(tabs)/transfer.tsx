
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  ArrowRight,
  User,
  Phone,
  CreditCard,
  Wallet,
  Users,
  Building2,
  Send,
  Clock,
  Contact,
} from "lucide-react-native";

const PRIMARY = "#a90016";

const transferTypes = [
  { title: "To Gada Bank", subtitle: "Bank account", icon: Building2 },
  { title: "To Phone", subtitle: "Phone number", icon: Phone },
  { title: "To Other Bank", subtitle: "Other banks", icon: CreditCard },
  { title: "To Wallet", subtitle: "Mobile wallet", icon: Wallet },
];

const recentContacts = [
  { name: "Abebe Kebede", phone: "0912345678" },
  { name: "Hana Bekele", phone: "0923456789" },
  { name: "Mohammed Ali", phone: "0934567890" },
];

export default function Transfer() {
  const [selectedType, setSelectedType] = useState("To Gada Bank");
  const [account, setAccount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [remark, setRemark] = useState("");

  const isPhoneTransfer = selectedType === "To Phone";
  const isWalletTransfer = selectedType === "To Wallet";

  const handleContinue = () => {
    if (!account.trim() || !amount.trim()) {
      Alert.alert("Required", "Enter recipient details and amount.");
      return;
    }

    if (isPhoneTransfer && !/^\d{10}$/.test(account.trim())) {
      Alert.alert("Invalid Phone", "Enter a valid 10-digit phone number.");
      return;
    }

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      Alert.alert("Invalid Amount", "Enter a valid amount.");
      return;
    }

    Alert.alert(
      "Transfer Confirmation",
      `Transfer Type: ${selectedType}\nRecipient: ${recipient || account}\nAmount: ${value.toLocaleString()} ETB\nRemark: ${remark || "N/A"}\n\nDemo only. No money will be transferred.`,
      [{ text: "OK" }]
    );
  };

  const selectContact = (contact: (typeof recentContacts)[number]) => {
    setAccount(contact.phone);
    setRecipient(contact.name);
    setSelectedType("To Phone");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar style="dark" backgroundColor="#fff" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Transfer</Text>
            <Text style={styles.subtitle}>
              Send money easily and securely
            </Text>
          </View>
          <TouchableOpacity style={styles.historyButton}>
            <Clock size={21} color={PRIMARY} />
          </TouchableOpacity>
        </View>

        {/* Account Balance */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceTop}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Wallet size={22} color="#fff" />
          </View>
          <Text style={styles.balanceAmount}>25,000.00 ETB</Text>
          <Text style={styles.accountNumber}>Savings Account •••• 1234</Text>
        </View>

        {/* Transfer Types */}
        <Text style={styles.sectionTitle}>Select Transfer Type</Text>

        <View style={styles.typeGrid}>
          {transferTypes.map((item) => {
            const Icon = item.icon;
            const active = selectedType === item.title;

            return (
              <TouchableOpacity
                key={item.title}
                style={[
                  styles.typeCard,
                  active && styles.activeTypeCard,
                ]}
                onPress={() => {
                  setSelectedType(item.title);
                  setAccount("");
                  setRecipient("");
                }}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.typeIcon,
                    active && styles.activeTypeIcon,
                  ]}
                >
                  <Icon
                    size={23}
                    color={active ? "#fff" : PRIMARY}
                  />
                </View>
                <Text style={styles.typeTitle}>{item.title}</Text>
                <Text style={styles.typeSubtitle}>{item.subtitle}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Recipient Form */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Transfer Details</Text>

          <Text style={styles.label}>
            {isPhoneTransfer
              ? "Phone Number"
              : isWalletTransfer
              ? "Wallet Number"
              : "Account Number"}
          </Text>

          <View style={styles.inputBox}>
            {isPhoneTransfer || isWalletTransfer ? (
              <Phone size={20} color={PRIMARY} />
            ) : (
              <CreditCard size={20} color={PRIMARY} />
            )}
            <TextInput
              style={styles.input}
              placeholder={
                isPhoneTransfer
                  ? "Enter phone number"
                  : isWalletTransfer
                  ? "Enter wallet number"
                  : "Enter account number"
              }
              keyboardType="number-pad"
              value={account}
              onChangeText={setAccount}
            />
            <Contact size={20} color="#888" />
          </View>

          {!isPhoneTransfer && (
            <>
              <Text style={styles.label}>Recipient Name</Text>
              <View style={styles.inputBox}>
                <User size={20} color={PRIMARY} />
                <TextInput
                  style={styles.input}
                  placeholder="Enter recipient name"
                  value={recipient}
                  onChangeText={setRecipient}
                />
              </View>
            </>
          )}

          <Text style={styles.label}>Amount (ETB)</Text>
          <View style={styles.amountBox}>
            <Text style={styles.currency}>ETB</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0.00"
              placeholderTextColor="#aaa"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
          </View>

          <Text style={styles.label}>Remark (Optional)</Text>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              placeholder="Enter transfer description"
              value={remark}
              onChangeText={setRemark}
            />
          </View>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
            activeOpacity={0.8}
          >
            <Text style={styles.continueText}>CONTINUE</Text>
            <ArrowRight size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Recent Contacts */}
        <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Recent Contacts</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contactsCard}>
          {recentContacts.map((contact, index) => (
            <TouchableOpacity
              key={contact.phone}
              style={styles.contactRow}
              onPress={() => selectContact(contact)}
            >
              <View style={styles.contactAvatar}>
                <Text style={styles.avatarText}>
                  {contact.name.charAt(0)}
                </Text>
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactPhone}>{contact.phone}</Text>
              </View>
              <ArrowRight size={18} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.footer}>Gada Bank • Digital Banking</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F8",
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#222",
  },
  subtitle: {
    fontSize: 13,
    color: "#888",
    marginTop: 5,
  },
  historyButton: {
    width: 43,
    height: 43,
    backgroundColor: "#F0E8F5",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  balanceCard: {
    backgroundColor: PRIMARY,
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
  },
  balanceTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  balanceLabel: {
    fontSize: 13,
    color: "#E9DDF0",
  },
  balanceAmount: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 10,
  },
  accountNumber: {
    fontSize: 12,
    color: "#E9DDF0",
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#292929",
    marginBottom: 13,
  },
  typeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  typeCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 13,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  activeTypeCard: {
    borderColor: PRIMARY,
    backgroundColor: "#F8F2FB",
  },
  typeIcon: {
    width: 43,
    height: 43,
    backgroundColor: "#F0E8F5",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  activeTypeIcon: {
    backgroundColor: PRIMARY,
  },
  typeTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#333",
  },
  typeSubtitle: {
    fontSize: 11,
    color: "#888",
    marginTop: 4,
  },
  formCard: {
    backgroundColor: "#fff",
    padding: 17,
    borderRadius: 15,
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#444",
    marginBottom: 8,
    marginTop: 15,
  },
  inputBox: {
    height: 50,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#222",
  },
  amountBox: {
    height: 58,
    borderWidth: 1,
    borderColor: PRIMARY,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  currency: {
    color: PRIMARY,
    fontSize: 15,
    fontWeight: "bold",
  },
  amountInput: {
    flex: 1,
    textAlign: "right",
    fontSize: 23,
    fontWeight: "bold",
    color: "#222",
    marginLeft: 10,
  },
  continueButton: {
    backgroundColor: PRIMARY,
    height: 52,
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 25,
  },
  continueText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },
  recentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  viewAll: {
    color: PRIMARY,
    fontSize: 12,
    fontWeight: "600",
  },
  contactsCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
  },
  contactAvatar: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: "#F0E8F5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    color: PRIMARY,
    fontSize: 17,
    fontWeight: "bold",
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
  },
  contactPhone: {
    fontSize: 11,
    color: "#999",
    marginTop: 4,
  },
  footer: {
    textAlign: "center",
    color: "#aaa",
    fontSize: 11,
    marginTop: 20,
  },
});
