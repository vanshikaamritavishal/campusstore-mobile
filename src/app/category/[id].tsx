import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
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
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.count}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>Nothing here yet</Text>
              <Text style={styles.emptyText}>
                {category.name} has no products right now. Check back soon or
                browse another category.
              </Text>
            </View>
          }
        />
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
  listContent: {
    padding: 16,
  },
  row: {
    justifyContent: 'space-between',
  },
  listHeader: {
    marginBottom: 16,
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
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1E8EC',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0B3D4F',
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#3A4B55',
    textAlign: 'center',
    marginTop: 6,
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