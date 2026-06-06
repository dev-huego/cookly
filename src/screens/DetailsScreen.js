import { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";

import api from "../services/api";

export default function DetailsScreen({ route }) {
  const { mealId } = route.params;

  const [meal, setMeal] = useState(null);

  useEffect(() => {
    loadMeal();
  }, []);

  const loadMeal = async () => {
    try {
      const res = await api.get(`lookup.php?i=${mealId}`);
      setMeal(res.data.meals[0]);
    } catch (error) {
      console.log(error);
    }
  };

  if (!meal) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#FF6B35"
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={{ uri: meal.strMealThumb }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          {meal.strMeal}
        </Text>

        <View style={styles.badgesContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              🍽️ {meal.strCategory}
            </Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              🌍 {meal.strArea}
            </Text>
          </View>
        </View>

        {meal.strYoutube && (
          <TouchableOpacity
            style={styles.youtubeButton}
            onPress={() =>
              Linking.openURL(meal.strYoutube)
            }
          >
            <Text style={styles.youtubeText}>
              ▶ Voir la vidéo sur YouTube
            </Text>
          </TouchableOpacity>
        )}

        <Text style={styles.section}>
          Ingrédients
        </Text>

        <View style={styles.ingredientsContainer}>
          {Array.from({ length: 20 }).map(
            (_, index) => {
              const ingredient =
                meal[`strIngredient${index + 1}`];

              const measure =
                meal[`strMeasure${index + 1}`];

              if (
                !ingredient ||
                ingredient.trim() === ""
              ) {
                return null;
              }

              return (
                <View
                  key={index}
                  style={styles.ingredientCard}
                >
                  <Text
                    style={styles.ingredientEmoji}
                  >
                    🥘
                  </Text>

                  <Text
                    style={styles.ingredientName}
                  >
                    {ingredient}
                  </Text>

                  <Text
                    style={styles.ingredientQty}
                  >
                    {measure}
                  </Text>
                </View>
              );
            }
          )}
        </View>

        <Text style={styles.section}>
          Préparation
        </Text>

        <View>
  {meal.strInstructions
    .split(/\r?\n/)
    .filter(
      (step) => step.trim() !== ""
    )
    .map((step, index) => (
      <View
        key={index}
        style={styles.stepContainer}
      >
        <View style={styles.stepNumber}>
          <Text
            style={styles.stepNumberText}
          >
            {index + 1}
          </Text>
        </View>

        <Text style={styles.stepText}>
          {step}
        </Text>
      </View>
    ))}
</View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F4F4",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 320,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  content: {
    marginTop: -25,
    backgroundColor: "#FFFFFF",

    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,

    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 15,
  },

  badgesContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },

  badge: {
    backgroundColor: "#FFF1EA",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },

  badgeText: {
    color: "#FF6B35",
    fontWeight: "bold",
  },

  youtubeButton: {
    backgroundColor: "#FF0000",
    padding: 16,
    borderRadius: 18,
    marginBottom: 25,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 5,

    elevation: 4,
  },

  youtubeText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  section: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",

    marginTop: 15,
    marginBottom: 15,
  },

  ingredientsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  ingredientCard: {
    width: "48%",
    backgroundColor: "#FFF8F4",

    borderRadius: 18,
    padding: 15,

    marginBottom: 12,

    alignItems: "center",
  },

  ingredientEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },

  ingredientName: {
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    fontSize: 15,
  },

  ingredientQty: {
    color: "#777",
    marginTop: 5,
    textAlign: "center",
  },

  instructions: {
    fontSize: 16,
    lineHeight: 30,
    color: "#555",
    marginBottom: 40,
  },

  stepContainer: {
  flexDirection: "row",
  marginBottom: 15,
},

stepNumber: {
  width: 32,
  height: 32,

  borderRadius: 16,

  backgroundColor: "#FF6B35",

  justifyContent: "center",
  alignItems: "center",

  marginRight: 12,
  marginTop: 2,
},

stepNumberText: {
  color: "#FFFFFF",
  fontWeight: "bold",
},

stepText: {
  flex: 1,
  fontSize: 15,
  lineHeight: 24,
  color: "#555",
},
});