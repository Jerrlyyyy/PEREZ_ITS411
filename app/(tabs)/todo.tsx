import React, { useEffect, useState } from "react"
import {
    Animated,
    FlatList,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native"

export default function ToDoScreen() {
  const [userInput, setUserInput] = useState("")
  const [isFocused, setIsFocused] = useState(false)
  const [todos, setTodos] = useState<{ text: string; done: boolean }[]>([])

  // Log when userInput changes
  useEffect(() => {
    console.log("User input updated:", userInput)
  }, [userInput])

  // Add a todo
  const addTodo = () => {
    if (userInput.trim()) {
      setTodos((prev) => [...prev, { text: userInput.trim(), done: false }])
      setUserInput("")
    }
  }

  // Toggle done status
  const toggleDone = (index: number) => {
    const updatedTodos = [...todos]
    updatedTodos[index].done = !updatedTodos[index].done
    setTodos(updatedTodos)
  }

  // NEW: Clear all done todos
  const clearDone = () => {
    setTodos((prev) => prev.filter((t) => !t.done))
  }

  const hasDone = todos.some((t) => t.done)

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Todo List</Text>
      </View>

      {/* Input Section */}
      <Animated.View style={[styles.inputContainer, isFocused && styles.focusedInput]}>
        <TextInput
          style={[
            styles.textInput,
            Platform.OS === "android" && styles.androidTextInput,
            isFocused && styles.focusedTextInput,
          ]}
          placeholder="Enter todo item..."
          placeholderTextColor="#999999"
          value={userInput}
          onChangeText={(text) => setUserInput(text)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={addTodo}
          autoCapitalize="sentences"
          autoCorrect={true}
          returnKeyType="done"
          selectionColor="#428AF8"
          underlineColorAndroid={isFocused ? "#428AF8" : "#D3D3D3"}
        />
      </Animated.View>

      {/* Actions */}
      {hasDone && (
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={clearDone}
            accessibilityRole="button"
            accessibilityLabel="Clear completed todos"
          >
            <Text style={styles.clearButtonText}>Clear Done</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Todo List */}
      <FlatList
        data={todos}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.todoItem}>
            <TouchableOpacity
              style={[styles.statusButton, item.done && styles.doneButton]}
              onPress={() => toggleDone(index)}
            >
              <Text style={styles.statusButtonText}>{item.done ? "Done" : "Not Done"}</Text>
            </TouchableOpacity>
            <Text style={[styles.todoText, item.done && styles.todoDone]}>{item.text}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 10 }}
      />
    </SafeAreaView>
  )
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333333",
  },
  inputContainer: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: "#333333",
    backgroundColor: "#FAFAFA",
  },
  androidTextInput: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  focusedTextInput: {
    borderColor: "#428AF8",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  focusedInput: {
    transform: [{ translateY: -4 }],
  },
  actionsRow: {
    marginHorizontal: 16,
    marginTop: 8,
    alignItems: "flex-end",
  },
  clearButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#ef4444",
    borderRadius: 6,
  },
  clearButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  statusButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#e50000ff",
    borderRadius: 6,
    marginRight: 10,
  },
  doneButton: {
    backgroundColor: "#4CAF50",
  },
  statusButtonText: {
    color: "#fff",
    fontWeight: "500",
  },
  todoText: {
    fontSize: 16,
    color: "#333",
  },
  todoDone: {
    textDecorationLine: "line-through",
    color: "#999",
  },
})