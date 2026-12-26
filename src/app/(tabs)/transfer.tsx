import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "react-native";
import { AlignCenter } from "lucide-react-native";

export default function Transfer() {
  return (
    <SafeAreaView style={{ flex: 1}}>
      <StatusBar style="dark" backgroundColor="#fff" />

      <View style={{ flex: 1, backgroundColor: "#F5F7FA" ,justifyContent:"center" ,alignContent: "center"}}>
        <Text>Transfer screen</Text>
      </View>
    </SafeAreaView>
  );
}
// const styles = StyleSheet.create({

// });