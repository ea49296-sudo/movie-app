import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const { movie } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.emoji}>{movie.emoji}</Text>
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.year}>{movie.year} · {movie.genre}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>⭐ {movie.rating}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>🎬</Text>
          <Text style={styles.statLabel}>{movie.genre}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>📅</Text>
          <Text style={styles.statLabel}>{movie.year}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>
          {movie.title} is a critically acclaimed {movie.genre.toLowerCase()} film
          released in {movie.year} with an IMDb rating of {movie.rating}.
          A must-watch for any film enthusiast.
        </Text>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backBtnText}>← Back to Movies</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a', padding: 24 },
  hero: { alignItems: 'center', marginTop: 20, marginBottom: 32 },
  emoji: { fontSize: 80, marginBottom: 16 },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', textAlign: 'center' },
  year: { fontSize: 15, color: '#888', marginTop: 6 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 16,
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  stat: { alignItems: 'center', gap: 4 },
  statValue: { fontSize: 20 },
  statLabel: { fontSize: 12, color: '#888' },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#e94560', marginBottom: 10 },
  description: { fontSize: 15, color: '#ccc', lineHeight: 24 },
  backBtn: {
    borderWidth: 1.5,
    borderColor: '#e94560',
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  backBtnText: { color: '#e94560', fontWeight: '600', fontSize: 15 },
});