import { useEffect, useState } from "react";

import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from "react-native";

import api from "../services/api";

export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMeals = async (category) => {
    try {
      const res = await api.get(`filter.php?c=${category}`);
      setMeals(res.data.meals || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await api.get("categories.php");

        setCategories(res.data.categories);

        const firstCategory = res.data.categories[0].strCategory;

        setSelectedCategory(firstCategory);

        await loadMeals(firstCategory);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="orange" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.searchButton}
        onPress={() => navigation.navigate("Search")}
      >
        <Text style={styles.searchText}>🔍 Rechercher une recette</Text>
      </TouchableOpacity>

      <View style={styles.categoriesContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.idCategory}
              onPress={() => {
                setSelectedCategory(item.strCategory);
                loadMeals(item.strCategory);
              }}
              style={[
                styles.categoryCard,
                selectedCategory === item.strCategory && styles.activeCategory,
              ]}
            >
              <Image
                source={{
                  uri: item.strCategoryThumb,
                }}
                style={[
                  styles.categoryImage,
                  selectedCategory === item.strCategory && {
                    borderColor: "orange",
                    borderWidth: 3,
                  },
                ]}
              />

              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === item.strCategory && {
                    color: "orange",
                  },
                ]}
              >
                {item.strCategory}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={meals}
        keyExtractor={(item) => item.idMeal}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate("Details", {
                mealId: item.idMeal,
              })
            }
          >
            <Image
              source={{
                uri: item.strMealThumb,
              }}
              style={styles.image}
            />

            <View style={styles.badge}>
              <Text style={styles.badgeText}>🍽️ Recipe</Text>
            </View>

            <View style={styles.overlay}>
              <Text style={styles.title}>{item.strMeal}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  searchButton: {
    backgroundColor: "orange",
    margin: 10,
    padding: 15,
    borderRadius: 12,
  },

  searchText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  categoriesContainer: {
    paddingVertical: 10,
  },

  categoryButton: {
    backgroundColor: "#e0e0e0",
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 25,
  },

  activeCategory: {
    backgroundColor: "orange",
  },

  card: {
    flex: 1,
    margin: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,

    elevation: 4,
  },

  image: {
    width: "100%",
    height: 140,
  },

  title: {
    padding: 10,
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
    color: "#fff",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,

    padding: 8,

    backgroundColor: "rgba(0,0,0,0.4)",
  },

  categoryCard: {
    alignItems: "center",
    marginHorizontal: 8,
    padding: 5,
  },

  categoryImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: "#eee",
  },

  activeCategory: {},

  categoryText: {
    marginTop: 5,
    fontSize: 12,
    fontWeight: "bold",
  },

  badge: {
    position: "absolute",
    top: 15,
    right: 15,

    backgroundColor: "#FF6B35",

    paddingHorizontal: 12,
    paddingVertical: 6,

    borderRadius: 20,
  },

  badgeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
});
