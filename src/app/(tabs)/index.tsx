import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { supabase, supabaseConfigMessage } from "../../../utils/supabase";
import CategoryCard from "../../components/CategoryCard";
import { Category } from "../../types/category";

type CategoryRow = {
  id: number | string;
  name: string;
  image: string;
};

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      if (!supabase) {
        setErrorMessage(supabaseConfigMessage);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from("category")
          .select("id, name, image")
          .order("id");

        if (ignore) return;

        if (error) {
          setErrorMessage(error.message);
        } else {
          const rows = (data ?? []) as CategoryRow[];
          setCategories(
            rows.map((row) => ({
              id: String(row.id),
              name: row.name,
              image: row.image,
            })),
          );
        }
      } catch {
        if (!ignore) {
          setErrorMessage(
            "Could not reach the server. Check your connection and try again.",
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadCategories();

    return () => {
      ignore = true;
    };
  }, []);

  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: "/category/[id]", params: { id: category.id } });
  };

  const renderCategories = () => {
    if (loading) {
      return (
        <View style={styles.statusBox}>
          <ActivityIndicator color="#0B3D4F" />
          <Text style={styles.statusText}>Loading categories...</Text>
        </View>
      );
    }

    if (errorMessage) {
      return (
        <View style={styles.statusBox}>
          <Text style={styles.statusTitle}>Could not load categories</Text>
          <Text style={styles.statusText}>{errorMessage}</Text>
        </View>
      );
    }

    if (categories.length === 0) {
      return (
        <View style={styles.statusBox}>
          <Text style={styles.statusTitle}>No categories yet</Text>
          <Text style={styles.statusText}>
            The campus shop has not added any categories. Check back soon.
          </Text>
        </View>
      );
    }

    return renderCategories();
  };
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <View style={styles.headerTextBlock}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>
        <View style={styles.locationBadge}>
          <Text style={styles.locationText}>📍 Main Campus, Block A</Text>
        </View>
      </View>

      <View style={styles.searchWrapper}>
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#7A8794"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery("")}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>
        {searchQuery.trim() !== "" && (
          <Text style={styles.preview}>
            Searching for: {searchQuery.trim()}
          </Text>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything you need for campus life, from stationery and snacks to
          study gear and room essentials.
        </Text>

        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={handleCategoryPress}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F6",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0B3D4F",
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  headerTextBlock: {
    flexShrink: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  tagline: {
    fontSize: 14,
    color: "#BFE3EA",
    marginTop: 2,
  },
  locationBadge: {
    backgroundColor: "#145A70",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 12,
  },
  locationText: {
    fontSize: 12,
    color: "#FFFFFF",
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D5DEE3",
    borderRadius: 10,
    paddingHorizontal: 14,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: "#1B2A33",
  },
  clearButton: {
    paddingLeft: 10,
    paddingVertical: 6,
  },
  clearText: {
    fontSize: 16,
    color: "#5B6B75",
  },
  preview: {
    marginTop: 8,
    fontSize: 14,
    color: "#145A70",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0B3D4F",
    marginBottom: 6,
  },
  sectionIntro: {
    fontSize: 15,
    lineHeight: 22,
    color: "#3A4B55",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statusBox: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E8EC",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  statusTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0B3D4F",
    marginBottom: 4,
  },
  statusText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#3A4B55",
    textAlign: "center",
    marginTop: 6,
  },
});
