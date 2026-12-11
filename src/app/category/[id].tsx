import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { supabase, supabaseConfigMessage } from '../../../utils/supabase';
import ProductCard from '../../components/ProductCard';
import { Category } from '../../types/category';
import { Product } from '../../types/product';

type CategoryRow = {
  id: number | string;
  name: string;
  image: string;
};

type ProductRow = {
  id: number | string;
  name: string;
  image: string;
  quantity: string;
  price: number | string;
  category_id: number | string;
};

type GridItem = Product | { id: string; spacer: true };

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    setCategory(null);
    setProducts([]);
    setErrorMessage(null);
    setLoading(true);

    async function loadCategory() {
      if (!supabase) {
        setErrorMessage(supabaseConfigMessage);
        setLoading(false);
        return;
      }

      if (!id || !/^\d+$/.test(id)) {
        setLoading(false);
        return;
      }

      try {
        const [categoryResult, productsResult] = await Promise.all([
          supabase
            .from('category')
            .select('id, name, image')
            .eq('id', id)
            .maybeSingle(),
          supabase
            .from('products')
            .select('id, name, image, quantity, price, category_id')
            .eq('category_id', id)
            .order('id'),
        ]);

        if (ignore) return;

        const failure = categoryResult.error ?? productsResult.error;
        if (failure) {
          setErrorMessage(failure.message);
          return;
        }

        const categoryRow = categoryResult.data as CategoryRow | null;
        setCategory(
          categoryRow
            ? {
                id: String(categoryRow.id),
                name: categoryRow.name,
                image: categoryRow.image,
              }
            : null
        );

        const productRows = (productsResult.data ?? []) as ProductRow[];
        setProducts(
          productRows.map((row) => ({
            id: String(row.id),
            name: row.name,
            image: row.image,
            category_id: String(row.category_id),
            quantity: row.quantity,
            price: Number(row.price),
          }))
        );
      } catch {
        if (!ignore) {
          setErrorMessage('Could not reach the server. Check your connection and try again.');
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadCategory();

    return () => {
      ignore = true;
    };
  }, [id]);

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

  const gridData: GridItem[] =
    products.length % 2 === 1 ? [...products, { id: 'spacer', spacer: true }] : products;

  const renderBody = () => {
    if (loading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#0B3D4F" />
          <Text style={styles.centeredText}>Loading products...</Text>
        </View>
      );
    }

    if (errorMessage) {
      return (
        <View style={styles.centered}>
          <Text style={styles.emoji}>⚠️</Text>
          <Text style={styles.centeredTitle}>Could not load this category</Text>
          <Text style={styles.centeredText}>{errorMessage}</Text>
          <Pressable style={styles.button} onPress={goBackHome}>
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      );
    }

    if (!category) {
      return (
        <View style={styles.centered}>
          <Text style={styles.emoji}>🔍</Text>
          <Text style={styles.centeredTitle}>Category not found</Text>
          <Text style={styles.centeredText}>
            {`We could not find a category with the ID "${id}".`}
          </Text>
          <Pressable style={styles.button} onPress={goBackHome}>
            <Text style={styles.buttonText}>Back to Home</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <FlatList
        data={gridData}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) =>
          'spacer' in item ? (
            <View style={styles.spacer} />
          ) : (
            <ProductCard product={item} onAdd={handleAdd} />
          )
        }
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {products.length} {products.length === 1 ? 'item' : 'items'}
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
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {renderBody()}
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
  spacer: {
    width: '48%',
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
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  centeredTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0B3D4F',
    textAlign: 'center',
  },
  centeredText: {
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