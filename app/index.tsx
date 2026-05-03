import { Pressable, Text, View, StyleSheet, Alert, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useEffect } from "react";
import { initDatabase } from "@/lib/database";

export default function Index() {

  useEffect(() => {
    try {
      initDatabase();
    } catch (error) {
      Alert.alert("Error", "There was an error initializing the database. Please try again.");
    }
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor="#6B3F69" />
      <View style={styles.container}>

        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoIcon}>✓</Text>
          </View>
        </View>

        <View style={styles.textBlock}>
          <Text style={styles.title}>MiniTask</Text>
          <Text style={styles.subtitle}>Stay organized{"\n"}Stay productive</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => router.push("/tasks")}
        >
          <Text style={styles.buttonText}>Get Started →</Text>
        </Pressable>

        <Text style={styles.version}>v1.0.0  •  MiniTask</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#6B3F69",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
    backgroundColor: "#6B3F69",
  },
  logoContainer: {
    marginBottom: 32,
  },
  logoCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#8D5F8C",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  logoIcon: {
    fontSize: 40,
    color: "#DDC3C3",
    fontWeight: "300",
  },
  textBlock: {
    alignItems: "center",
    marginBottom: 48,
  },
  title: {
    fontSize: 48,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 1,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    color: "#DDC3C3",
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "400",
  },
  button: {
    backgroundColor: "#DDC3C3",
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 50,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonPressed: {
    backgroundColor: "#ceb0b0",
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: "#6B3F69",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  version: {
    position: "absolute",
    bottom: 32,
    fontSize: 12,
    color: "#A376A2",
    letterSpacing: 0.5,
  },
});