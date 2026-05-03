import { StyleSheet, Text, View, Alert, Pressable, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useCallback, useState } from 'react';
import { deleteTask, getTasks, Task } from '@/lib/database';
import { router, useFocusEffect } from "expo-router";

export default function TaskScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = () => {
    try {
      // Call the getTasks function from the database to retrieve all tasks and update the state
      const data = getTasks();
      setTasks(data);
    } catch (error) {
      Alert.alert("Error", "There was an error loading the tasks. Please try again.");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const handleDelete = (id: number) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete", style: "destructive", onPress: () => {
          try {
            deleteTask(id);
            loadTasks();
          } catch (error) {
            Alert.alert("Error", "There was an error deleting the task. Please try again.");
          }
        }
      }
    ]);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed": return "#4CAF50";
      case "in progress": return "#A376A2";
      case "pending": return "#DDC3C3";
      default: return "#DDC3C3";
    }
  };

  const getStatusBg = (status: string) => {
    switch (status?.toLowerCase()) {
      case "completed": return "#E8F5E9";
      case "in progress": return "#F3EAF4";
      case "pending": return "#FDF6F6";
      default: return "#FDF6F6";
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#6B3F69" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Tasks</Text>
        <Text style={styles.headerSubtitle}>{tasks.length} task{tasks.length !== 1 ? "s" : ""} </Text>
      </View>

      <View style={styles.container}>
        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
          onPress={() => router.push("/add-tasks")}
        >
          <Text style={styles.addButtonIcon}>＋</Text>
          <Text style={styles.addButtonText}>Add New Task</Text>
        </Pressable>

        {tasks.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyTitle}>No Tasks Yet</Text>
            <Text style={styles.emptyText}>Tap "Add New Task" to get started!</Text>
          </View>
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.taskTitle} numberOfLines={1}>{item.title}</Text>
                  {/* status badge shows actual status color */}
                  <View style={[styles.statusBadge, { backgroundColor: getStatusBg(item.status) }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                      {item.status || "pending"}
                    </Text>
                  </View>
                </View>

  
                {item.description ? (
                  <Text style={styles.taskDescription} numberOfLines={2}>{item.description}</Text>
                ) : (
                  <Text style={styles.taskDescriptionEmpty}>No description</Text>
                )}

                <View style={styles.divider} />

                <View style={styles.actions}>
                  <Pressable
                    style={({ pressed }) => [styles.detailButton, pressed && { opacity: 0.75 }]}
                    // routing to /task-detail
                    onPress={() => router.push({
                      pathname: "/task-detail",
                      params: {
                        id: item.id,
                        title: item.title,
                        description: item.description,
                        status: item.status
                      }
                    })}
                  >
                    <Text style={styles.detailButtonText}>View Detail</Text>
                  </Pressable>

                  <Pressable
                    style={({ pressed }) => [styles.deleteButton, pressed && { opacity: 0.75 }]}
                    onPress={() => handleDelete(item.id)}
                  >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </Pressable>
                </View>
              </View>
            )}
          />
        )}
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
  container: {
    flex: 1,
    backgroundColor: "#F9F4F9",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#8D5F8C",
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 20,
    shadowColor: "#6B3F69",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    gap: 8,
  },
  addButtonPressed: {
    backgroundColor: "#6B3F69",
    transform: [{ scale: 0.98 }],
  },
  addButtonIcon: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "300",
    lineHeight: 22,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 60,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#6B3F69",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#A376A2",
    textAlign: "center",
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
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
    gap: 8,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#3A2040",
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    flexShrink: 0,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  taskDescription: {
    fontSize: 14,
    color: "#7A6080",
    lineHeight: 20,
    marginBottom: 12,
  },
  taskDescriptionEmpty: {
    fontSize: 14,
    color: "#C9B8C9",
    fontStyle: "italic",
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#F0E8F0",
    marginBottom: 12,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },
  detailButton: {
    backgroundColor: "#F3EAF4",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  detailButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6B3F69",
  },
  deleteButton: {
    backgroundColor: "#FDE8E8",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  deleteButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#C0392B",
  },
});