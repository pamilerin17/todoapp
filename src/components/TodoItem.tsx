// src/components/TodoItem.tsx
import React from "react";
import { StyleSheet, TextStyle, View } from "react-native";
import { List, IconButton, Checkbox, useTheme, Text } from "react-native-paper";
import type { Todo } from "../screens/TodoScreen";

interface Props {
  todo: Todo;
  onToggle: () => void;
  onRemove: () => void;
}

export default function TodoItem({ todo, onToggle, onRemove }: Props) {
  const theme = useTheme();

  // dynamic styles using theme values
  const containerStyle = {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.outline ?? theme.colors.backdrop,
  };

  const titleStyle: TextStyle = {
   color: theme.colors.onSurface,
   textDecorationLine: (todo.done ? "line-through" : "none") as
     | "line-through"
     | "none"
     | "underline"
     | "underline line-through",
   opacity: todo.done ? 0.5 : 1,
 };
 

  const descriptionStyle = {
    color: theme.colors.onSurfaceVariant ??  theme.colors.onSurfaceVariant
    ,
  };

  const checkboxColor = todo.done ? theme.colors.primary : theme.colors.onSurfaceVariant;

  return (
    <View style={[styles.row, containerStyle]}>
      <Checkbox
        status={todo.done ? "checked" : "unchecked"}
        onPress={onToggle}
        color={checkboxColor}
        uncheckedColor={theme.colors.onSurfaceVariant}
      />

      <View style={styles.itemWrapper}>
        {/* List.Item is used to get consistent spacing — we render custom title/desc to control styles */}
        <List.Item
          title={() => <Text style={[titleStyle, styles.title]} numberOfLines={2}>{todo.text}</Text>}
          description={() => <Text style={[descriptionStyle, styles.desc]}>{new Date(todo.createdAt).toLocaleString()}</Text>}
          style={styles.listItem}
        />
      </View>

      <IconButton
        icon="delete"
        onPress={onRemove}
        accessibilityLabel="Delete todo"
        size={22}
        style={styles.icon}
        iconColor={theme.colors.error ?? "#b00020"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
  },
  itemWrapper: {
    flex: 1,
  },
  listItem: {
    backgroundColor: "transparent",
    paddingHorizontal: 0,
    marginVertical: 0,
  },
  title: {
    fontSize: 16,
    lineHeight: 20,
  },
  desc: {
    fontSize: 12,
    marginTop: 2,
  },
  icon: {
    marginLeft: 6,
  },
});
