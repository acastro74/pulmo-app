import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Colors } from '../../constants/colors';
import { techniques } from '../../constants/techniques';
import TechniqueCard from '../../components/TechniqueCard';
import { Technique } from '../../types';

export default function TechniquesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const renderItem = ({ item }: { item: Technique }) => (
    <TechniqueCard
      technique={item}
      onPress={() => router.push(`/technique/${item.id}`)}
    />
  );

  const renderSeparator = () => <View style={styles.separator} />;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>T{'\u00E9'}cnicas</Text>
        <Text style={styles.subtitle}>
          Explora nuestras t{'\u00E9'}cnicas de respiraci{'\u00F3'}n basadas en ciencia
        </Text>
      </View>

      {/* Technique list */}
      <FlatList
        data={techniques}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={renderSeparator}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 6,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100,
  },
  separator: {
    height: 12,
  },
});
