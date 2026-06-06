import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import api from "../services/api";

export default function SearchScreen({
  navigation,
}) {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] =
    useState(false);

  const searchMeals = async (text) => {
    setQuery(text);

    if (!text.trim()) {
      setMeals([]);
      return;
    }

    setLoading(true);

    try {
      const res = await api.get(
        `search.php?s=${text}`
      );

      setMeals(res.data.meals || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>
          🔍
        </Text>

        <TextInput
          placeholder="Rechercher une recette..."
          value={query}
          onChangeText={searchMeals}
          style={styles.input}
        />
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#FF6B35"
        />
      ) : meals.length === 0 &&
        query !== "" ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            Aucun résultat trouvé
          </Text>
        </View>
      ) : (
        <FlatList
          data={meals}
          keyExtractor={(item) => item.idMeal}
          numColumns={2}
          contentContainerStyle={{
            paddingBottom: 20,
          }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate(
                  "Details",
                  {
                    mealId: item.idMeal,
                  }
                )
              }
            >
              <Image
                source={{
                  uri: item.strMealThumb,
                }}
                style={styles.image}
              />

              <View
                style={styles.overlay}
              >
                <Text
                  style={styles.title}
                  numberOfLines={2}
                >
                  {item.strMeal}
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F4F4",
    padding: 12,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#FFFFFF",

    borderRadius: 20,

    paddingHorizontal: 15,

    marginBottom: 15,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 3,
  },

  searchIcon: {
    fontSize: 20,
    marginRight: 8,
  },

  input: {
    flex: 1,
    height: 55,
    fontSize: 16,
  },

  card: {
    flex: 1,

    margin: 6,

    borderRadius: 20,

    overflow: "hidden",

    backgroundColor: "#FFFFFF",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    elevation: 4,
  },

  image: {
    width: "100%",
    height: 170,
  },

  overlay: {
    padding: 10,
  },

  title: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#333",
    textAlign: "center",
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 18,
    color: "#777",
  },
});