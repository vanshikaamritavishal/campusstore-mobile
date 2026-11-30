import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { Product, products } from '../../data/products';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon. Nothing has been added yet.');
  };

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
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.count}>
            {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
          </Text>

          {categoryProducts.length === 0 && (
            <Text style={styles.emptyText}>No products in this category yet.</Text>
          )}

          <View style={styles.grid}>
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.emoji}>🔍</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>{`We couldn't find a category with the ID "${id}".`}</Text>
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
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0B3D4F',
  },
  count: {
    fontSize: 14,
    color: '#5B6B75',
    marginTop: 2,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 15,
    color: '#5B6B75',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  notFoundTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0B3D4F',
    textAlign: 'center',
  },
  notFoundText: {
    fontSize: 16,
    color: '#3A4B55',
    textAlign: 'center',
    marginTop: 8,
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