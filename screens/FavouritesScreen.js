import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

// Hardcoded favourites list for the second tab
const FAVOURITES = [
  { id: '1', title: 'Inception', emoji: '🌀', rating: '8.8' },
  { id: '2', title: 'The Godfather', emoji: '🌹', rating: '9.2' },
  { id: '3', title: 'Interstellar', emoji: '🚀', rating: '8.6' },
];

export default function FavouritesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>❤️ My Favourites</Text>
      <Text style={styles.sub}>Your hand-picked top movies</Text>

      <FlatList
        data={FAVOURITES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12, paddingTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.rating}>⭐ {item.rating}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 24, paddingTop: 60 },
  header: { fontSize: 28, fontWeight: '800', color: '#fff' },
  sub: { fontSize: 14, color: '#888', marginTop: 4 },
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emoji: { fontSize: 36 },
  title: { flex: 1, fontSize: 17, fontWeight: '700', color: '#fff' },
  rating: { fontSize: 14, color: '#e94560', fontWeight: '700' },
});