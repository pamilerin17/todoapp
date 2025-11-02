import React, { useState, useEffect } from 'react';
import { _View, FlatList, StyleSheet, View, TextInput } from 'react-native';
import {  Button, Appbar, List, Switch } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TodoItem from '../components/TodoItem';


export type Todo = {
 id: string;
 text: string;
 done: boolean;
 createdAt: number;
};

interface Props {
  onToggleTheme: () => void;
  isDark: boolean;
}



export default function TodoScreen({ onToggleTheme, isDark }: Props) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newText, setNewText] = useState('');

  useEffect(() => {
    AsyncStorage.getItem('todos').then(val => {
      if (val) setTodos(JSON.parse(val));
    });
  }, []);

  const saveTodos = async (list: Todo[]) => {
    setTodos(list);
    await AsyncStorage.setItem('todos', JSON.stringify(list));
  };

  const addTodo = () => {
    if (!newText.trim()) return;
    const newTodo: Todo = {
     id: Date.now().toString(), text: newText.trim(), done: false,
     createdAt: 0
    };
    saveTodos([newTodo, ...todos]);
    setNewText('');
  };

  const toggleDone = (id: string) => {
    const updated = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
    saveTodos(updated);
  };

  const removeTodo = (id: string) => {
    const updated = todos.filter(t => t.id !== id);
    saveTodos(updated);
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Todo App" />
        <Switch value={isDark} onValueChange={onToggleTheme} />
      </Appbar.Header>
      <View style={styles.inputContainer}>
        
      <TextInput
        placeholder="New Todo"
        value={newText}
        onChangeText={setNewText}
        style={styles.input}
      />
        <Button mode="contained" onPress={addTodo}>Add</Button>
      </View>
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TodoItem todo={item} onToggle={() => toggleDone(item.id)} onRemove={() => removeTodo(item.id)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inputContainer: { flexDirection: 'row', padding: 16, alignItems: 'center' },
  input: { flex: 1, marginRight: 8 },
});
