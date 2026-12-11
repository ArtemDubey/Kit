import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';


const getCat = (food) => {
  if (food <= 2) return { emoji: '😿', text: 'Голодний' };
  if (food <= 5) return { emoji: '😺', text: 'Задоволений' };
  return { emoji: '😻', text: 'Щасливий' };
};
export default function FeedScreen() {
  const [food, setFood] = useState(0);


  useEffect(() => {
    readFromNotebook();
  }, []);

  const readFromNotebook = async () => {
    const foodInPocket = await AsyncStorage.getItem('pet_food');
    if (foodInPocket !== null) {
      setFood(Number(foodInPocket)); 
    }
  };

  const feed = async () => {
    const newFood = food + 1;
    setFood(newFood);
    await AsyncStorage.setItem('pet_food', String(newFood));
  };

  const reset = async () => {
    await AsyncStorage.removeItem('pet_food');
    setFood(0);
  };

  const cat = getCat(food);

  return (
    <SafeAreaView edges={['top']} style={styles.root}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.cat}>{cat.emoji}</Text>
          <Text style={styles.mood}>{cat.text}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeLabel}>Ситість</Text>
            <Text style={styles.badgeNumber}>{food}</Text>
          </View>
        </View>

        <TouchableOpacity style={[styles.button, styles.primary]} onPress={feed}>
          <Text style={styles.buttonText}>🍖 Погодувати</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.danger]} onPress={reset}>
          <Text style={styles.buttonText}>🔄 Почати з нуля</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFF6EC' },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 28,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cat: { fontSize: 110 },
  mood: { fontSize: 20, fontWeight: '700', color: '#9A9AA5', marginBottom: 14 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE9D2',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  badgeLabel: { fontSize: 20, fontWeight: '700', color: '#7A4A1D', marginRight: 10 },
  badgeNumber: { fontSize: 36, fontWeight: '800', color: '#E8700F' },
  button: { paddingVertical: 16, borderRadius: 14, marginBottom: 12 },
  primary: { backgroundColor: '#F28C28' },
  danger: { backgroundColor: '#F0506E' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', textAlign: 'center' },
});
