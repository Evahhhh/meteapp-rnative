import React, { useState, useEffect } from "react";
import { View, TextInput, StyleSheet } from "react-native";

interface Props {
  initialValue?: string;
  value?: string; // ← nouvelle prop pour contrôle externe
  onChangeText?: (text: string) => void; // ← nouvelle prop
  onSubmit: (text: string) => void;
}

export default function SearchBar({ initialValue = "", value, onChangeText, onSubmit }: Props) {
  const [text, setText] = useState(initialValue);

  // 🔹 si `value` est passé, on le synchronise
  useEffect(() => {
    if (value !== undefined) setText(value);
  }, [value]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Ville..."
        value={text}
        onChangeText={(t) => {
          setText(t);
          onChangeText?.(t); // informe le parent à chaque frappe
        }}
        onSubmitEditing={() => onSubmit(text)}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  input: {
    backgroundColor: "white",
    padding: 8,
    borderRadius: 8,
    fontSize: 16,
  },
});
