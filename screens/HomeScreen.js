import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

// List of movies to display
const MOVIES = [
  { id: '1', title: 'Inception', year: '2010', genre: 'Sci-Fi', rating: '8.8', emoji: '🌀' },
  { id: '2', title: 'The Dark Knight', year: '2008', genre: 'Action', rating: '9.0', emoji: '🦇' },
  { id: '3', title: 'Interstellar', year: '2014', genre: 'Sci-Fi', rating: '8.6', emoji: '🚀' },
  { id: '4', title: 'Pulp Fiction', year: '1994', genre: 'Crime', rating: '8.9', emoji: '💼' },
  { id: '5', title: 'The Matrix', year: '1999', genre: 'Sci-Fi', rating: '8.7', emoji: '💊' },
  { id: '6', title: 'Goodfellas', year: '1990', genre: 'Crime', rating: '8.7', emoji: '🔫' },
  { id: '7', title: 'The Godfather', year: '1972', genre: 'Crime', rating: '9.2', emoji: '🌹' },
  { id: '8', title: 'Fight Club', year: '1999', genre: 'Drama', rating: '8.8', emoji: '🥊' },
];

export default function HomeScreen({ navigation }) {
  const handlePress = (movie) => {
    // Navigate to Detail screen and pass the movie object as a param
    navigation.navigate('Detail', { movie });
  };

  const renderMovie = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => handlePress(item)}>
      <Text style={styles.emoji}>{item.emoji}</Text>
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.sub}>{item.year} · {item.genre}</Text>
      </View>
      <Text style={styles.rating}>⭐ {item.rating}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={MOVIES}
        keyExtractor={(item) => item.id}
        renderItem={renderMovie}
        contentContainerStyle={{ padding: 16, gap: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emoji: { fontSize: 36 },
  info: { flex: 1 },
  title: { fontSize: 17, fontWeight: '700', color: '#fff' },
  sub: { fontSize: 13, color: '#888', marginTop: 3 },
  rating: { fontSize: 14, color: '#e94560', fontWeight: '700' },
});