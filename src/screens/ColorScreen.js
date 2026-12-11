import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COLORS = [
  { label: 'Жовтий', value: '#FFF3B0', dot: '#F5C518' },
  { label: 'Блакитний', value: '#B3E5FC', dot: '#29A9E0' },
  { label: 'Рожевий', value: '#F8BBD0', dot: '#EC5C98' },
];
export default function ColorScreen() {
  const [color, setColor] = useState('#FFFFFF');
  useEffect(() => {
    readFromNotebook();
  }, []);

  const readFromNotebook = async () => {
    const colorInPocket = await AsyncStorage.getItem('pet_color');
    if (colorInPocket !== null) {
      setColor(colorInPocket);
    }
  };

  const chooseColor = async (newColor) => {
    setColor(newColor);
    await AsyncStorage.setItem('pet_color', newColor);
  };

  return (
    <SafeAreaView edges={['top']} style={[styles.root, { backgroundColor: color }]}>
      <View style={styles.container}>
        <Text style={styles.house}>🏠</Text>
        <Text style={styles.title}>Колір будиночка</Text>
        <Text style={styles.subtitle}>Обери, яким буде фон</Text>

        {COLORS.map((item) => {
          const selected = color === item.value;
          return (
            <TouchableOpacity
              key={item.value}
              style={[styles.option, selected && styles.optionActive]}
              onPress={() => chooseColor(item.value)}
            >
              <View style={[styles.dot, { backgroundColor: item.dot }]} />
              <Text style={styles.optionText}>{item.label}</Text>
              {selected && <Text style={styles.check}>✓</Text>}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  house: { fontSize: 64, textAlign: 'center' },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', color: '#2B2B3A', marginTop: 6 },
  subtitle: { fontSize: 16, textAlign: 'center', color: '#5B5B6B', marginBottom: 26 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 3,
    borderColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  optionActive: { borderColor: '#2B2B3A' },
  dot: { width: 28, height: 28, borderRadius: 14, marginRight: 14 },
  optionText: { flex: 1, fontSize: 20, fontWeight: '700', color: '#2B2B3A' },
  check: { fontSize: 22, fontWeight: '800', color: '#2B2B3A' },
});
