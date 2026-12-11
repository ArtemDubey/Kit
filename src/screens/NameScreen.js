import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function NameScreen() {
  const [text, setText] = useState('');
  const [savedName, setSavedName] = useState('');
  useEffect(() => {
    readFromNotebook();
  }, []);

  const readFromNotebook = async () => {
    const nameInPocket = await AsyncStorage.getItem('pet_name');
    if (nameInPocket !== null) {
      setSavedName(nameInPocket);
    }
  };

  const writeToNotebook = async () => {
    if (text.trim() === '') return;
    await AsyncStorage.setItem('pet_name', text.trim());
    setSavedName(text.trim());
    setText('');
  };

  const eraseFromNotebook = async () => {
    await AsyncStorage.removeItem('pet_name');
    setSavedName('');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.root}>
      <View style={styles.container}>
        <View style={styles.sign}>
          <Text style={styles.house}>🏠</Text>
          <Text style={styles.signLabel}>Табличка на будиночку</Text>
          <Text style={styles.signText}>
            {savedName
              ? `Мого улюбленця звати ${savedName}`
              : 'У мене ще немає імені 😿'}
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Як назвемо кота?"
          placeholderTextColor="#9A9AA5"
          value={text}
          onChangeText={setText}
        />

        <TouchableOpacity style={[styles.button, styles.primary]} onPress={writeToNotebook}>
          <Text style={styles.buttonText}>🐾 Дати ім'я</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.danger]} onPress={eraseFromNotebook}>
          <Text style={styles.buttonText}>🧽 Витерти гумкою</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F6F4FF' },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  sign: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  house: { fontSize: 72, marginBottom: 6 },
  signLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9A9AA5',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  signText: { fontSize: 24, fontWeight: '800', textAlign: 'center', color: '#2B2B3A' },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E3DFFB',
    color: '#2B2B3A',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    fontSize: 18,
    marginBottom: 14,
  },
  button: { paddingVertical: 15, borderRadius: 14, marginBottom: 12 },
  primary: { backgroundColor: '#6C4CF1' },
  danger: { backgroundColor: '#F0506E' },
  buttonText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', textAlign: 'center' },
});
