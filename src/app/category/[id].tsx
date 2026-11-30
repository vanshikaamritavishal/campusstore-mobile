import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '../../data/categories';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  const goBackHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.body}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.note}>Products coming next.</Text>
          <Text style={styles.idText}>Category ID: {category.id}</Text>
        </View>
      ) : (
        <View style={styles.body}>
          <Text style={styles.emoji}>🔍</Text>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.note}>{`We couldn't find a category with the ID "${id}".`}</Text>
          <Pressable style={styles.button} onPress={goBackHome}>
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F7F6',
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0B3D4F',
    textAlign: 'center',
  },
  note: {
    fontSize: 16,
    color: '#3A4B55',
    textAlign: 'center',
    marginTop: 8,
  },
  idText: {
    fontSize: 13,
    color: '#7A8794',
    marginTop: 16,
  },
  button: {
    backgroundColor: '#0B3D4F',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 24,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});