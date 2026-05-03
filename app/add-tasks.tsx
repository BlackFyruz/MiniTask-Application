import { router } from "expo-router";
import { useState } from "react";
import {
  StyleSheet, Text, View, Alert, Pressable,
  TextInput, StatusBar, ScrollView, KeyboardAvoidingView, Platform
} from 'react-native';
// Use SafeAreaView from safe-area-context, NOT react-native
// The react-native version causes double padding issues with Expo's Tab navigator on Android
import { SafeAreaView } from "react-native-safe-area-context";
import { addTask } from "@/lib/database";

const statusOptions = ["pending", "in progress", "completed"];

export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");

  // clearForm function here
  const clearForm = () => {
    setTitle("");
    setDescription("");
    setStatus("pending");
  };

  const handleSave = () => {
    try {
      if (!title.trim()) {
        throw new Error("Please enter a task title.");
      }
      addTask(title.trim(), description.trim(), status);

      // Clear the form fields right after saving
      clearForm();

      Alert.alert("✓ Saved", "Your task has been added!", [
        {
          text: "OK",
          //router.back() was sending users to Home — push to /tasks instead
          onPress: () => router.push("/tasks"),
        },
      ]);
    } catch (error) {
      Alert.alert("Oops!", error instanceof Error ? error.message : "There was an error adding the task.");
    }
  };

  const getStatusEmoji = (option: string) => {
    switch (option) {
      case "pending":     return "🕐";
      case "in progress": return "⚡";
      case "completed":   return "✓";
      default:            return "";
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor="#6B3F69" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>New Task</Text>
        <Text style={styles.headerSubtitle}>Fill in the details below</Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>
              Task Title <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="What needs to be done?"
              placeholderTextColor="#C4A8C4"
              value={title}
              onChangeText={setTitle}
              maxLength={100}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Add more details about this task..."
              placeholderTextColor="#C4A8C4"
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
              maxLength={500}
            />
            <Text style={styles.charCount}>{description.length}/500</Text>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>
              Status <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.statusContainer}>
              {statusOptions.map((option) => (
                <Pressable
                  key={option}
                  style={[
                    styles.statusButton,
                    status === option && styles.statusButtonActive,
                  ]}
                  onPress={() => setStatus(option)}
                >
                  <Text style={styles.statusEmoji}>{getStatusEmoji(option)}</Text>
                  <Text style={[
                    styles.statusButtonText,
                    status === option && styles.statusButtonTextActive,
                  ]}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [styles.saveButton, pressed && styles.saveButtonPressed]}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>Save Task</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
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
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#DDC3C3",
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#F9F4F9",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  fieldGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#6B3F69",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  required: {
    color: "#C0392B",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#E8D8E8",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: "#3A2040",
    shadowColor: "#6B3F69",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },
  charCount: {
    fontSize: 11,
    color: "#B0A0B0",
    textAlign: "right",
    marginTop: 4,
  },
  statusContainer: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  statusButton: {
    flex: 1,
    minWidth: 90,
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 1.5,
    borderColor: "#E8D8E8",
    borderRadius: 12,
    backgroundColor: "#fff",
    gap: 4,
  },
  statusButtonActive: {
    backgroundColor: "#6B3F69",
    borderColor: "#6B3F69",
  },
  statusEmoji: {
    fontSize: 18,
  },
  statusButtonText: {
    color: "#7A6080",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  statusButtonTextActive: {
    color: "#fff",
  },
  saveButton: {
    backgroundColor: "#8D5F8C",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#6B3F69",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  saveButtonPressed: {
    backgroundColor: "#6B3F69",
    transform: [{ scale: 0.98 }],
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});