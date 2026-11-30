import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      {imageFailed ? (
        <View style={[styles.image, styles.fallback]}>
          <Text style={styles.fallbackText}>{product.name.charAt(0)}</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>

        <View style={styles.footer}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={({ pressed }) => [styles.addButton, pressed && styles.addPressed]}
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E8EC',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 110,
  },
  fallback: {
    backgroundColor: '#CFE8EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0B3D4F',
  },
  body: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    minHeight: 40,
    color: '#1B2A33',
  },
  quantity: {
    fontSize: 12,
    color: '#5B6B75',
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B3D4F',
  },
  addButton: {
    backgroundColor: '#0B3D4F',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addPressed: {
    opacity: 0.75,
  },
  addText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});