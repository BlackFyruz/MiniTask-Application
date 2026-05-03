import { useLocalSearchParams, router } from "expo-router";
import { StyleSheet, Text, View, StatusBar, Pressable } from 'react-native';
// FIX: Use SafeAreaView from safe-area-context, NOT react-native
// SafeAreaView is used to prevent content from being hidden behind the status bar or device notches
import { SafeAreaView } from "react-native-safe-area-context";
import React from 'react';

export default function TaskDetail() {

  const { id, title, description, status } = useLocalSearchParams<{
    id: string;
    title: string;
    description: string;
    status: string;
  }>();

  const getStatusColor = (s: string) => {
    switch (s?.toLowerCase()) {
      case "completed":   return "#4CAF50";
      case "in progress": return "#A376A2";
      default:            return "#9E8A9E";
    }
  };

  const getStatusBg = (s: string) => {
    switch (s?.toLowerCase()) {
      case "completed":   return "#E8F5E9";
      case "in progress": return "#F3EAF4";
      default:            return "#F0EAF0";
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor="#6B3F69" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.push("/tasks")}>
          <Text style={styles.backButton}>‹ Back to Tasks</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Task Detail</Text>
      </View>

      {/* Content */}
      <View style={styles.container}>

        {/* Task ID */}
        <View style={styles.card}>
          <Text style={styles.label}>Task ID</Text>
          <Text style={styles.value}>#{id}</Text>
        </View>

        {/* Task Title */}
        <View style={styles.card}>
          <Text style={styles.label}>Title</Text>
          <Text style={styles.value}>{title}</Text>
        </View>

        {/* Task Description */}
        <View style={styles.card}>
          <Text style={styles.label}>Description</Text>
          {description
            ? <Text style={styles.value}>{description}</Text>
            : <Text style={styles.empty}>No description provided.</Text>
          }
        </View>

        {/* Task Status */}
        <View style={styles.card}>
          <Text style={styles.label}>Status</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusBg(status) }]}>
            <Text style={[styles.statusText, { color: getStatusColor(status) }]}>
              {status}
            </Text>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#6B3F69",
  },
  header: {
    backgroundColor: "#6B3F69",
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  backButton: {
    color: "#DDC3C3",
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },
  container: {
    flex: 1,
    backgroundColor: "#F9F4F9",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#6B3F69",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#6B3F69",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },
  value: {
    fontSize: 17,
    color: "#3A2040",
    lineHeight: 24,
  },
  empty: {
    fontSize: 15,
    color: "#C4A8C4",
    fontStyle: "italic",
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "capitalize",
    letterSpacing: 0.3,
  },
});