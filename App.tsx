import React, { useState, useEffect } from "react";
import { SafeAreaView, FlatList, View, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Provider as PaperProvider, Appbar, TextInput, Button, List, Switch } from "react-native-paper";
import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";
import { IconButton } from "react-native-paper";


export default function App() {
  const [todos, setTodos] = useState([]);
  const [newText, setNewText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // ✅ Load saved todos on start
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    const saved = await AsyncStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  };

  const saveTodos = async (updated) => {
    setTodos(updated);
    await AsyncStorage.setItem("todos", JSON.stringify(updated));
  };

  // ✅ Add todo
  const addTodo = () => {
    if (!newText.trim()) return;
    const newTodo = { id: Date.now(), text: newText };
    saveTodos([...todos, newTodo]);
    setNewText("");
  };

  // ✅ Delete todo
  const deleteTodo = (id) => {
    const updated = todos.filter((item) => item.id !== id);
    saveTodos(updated);
  };

  // ✅ Start editing
  const startEdit = (item) => {
    setEditingId(item.id);
    setNewText(item.text);
  };

  // ✅ Finish editing
  const updateTodo = () => {
    const updated = todos.map((item) =>
      item.id === editingId ? { ...item, text: newText } : item
    );
    saveTodos(updated);
    setEditingId(null);
    setNewText("");
  };

  return (
    <PaperProvider theme={darkMode ? MD3DarkTheme : MD3LightTheme}>
      <SafeAreaView style={styles.container}>
        <Appbar.Header>
          <Appbar.Content title="Todo App" />
          <Switch value={darkMode} onValueChange={() => setDarkMode(!darkMode)} />
        </Appbar.Header>

        <View style={styles.inputRow}>
          <TextInput
            mode="outlined"
            placeholder="Enter todo..."
            value={newText}
            onChangeText={setNewText}
            style={styles.input}
          />
          <Button mode="contained" onPress={editingId ? updateTodo : addTodo}>
            {editingId ? "Update" : "Add"}
          </Button>
        </View>

        <FlatList
  data={todos}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    <List.Item
      title={item.text}
      right={() => (
        <View style={{ flexDirection: "row" }}>
          <IconButton icon="pencil" onPress={() => startEdit(item)} />
          <IconButton icon="delete" onPress={() => deleteTodo(item.id)} />
        </View>
      )}
    />
  )}
/>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputRow: {
    flexDirection: "row",
    padding: 10,
    gap: 10,
  },
  input: {
    flex: 1,
  },
});
