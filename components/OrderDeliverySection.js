import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function OrderDeliverySection({ navigation }) {
  const categories = ["Starters", "Mains", "Desserts", "Specials"];

  const handlePress = (cat) => {
    if (navigation?.navigate) {
      navigation.navigate(cat);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Order for Delivery</Text>
      <Text style={styles.heading2}>Please type what category of food your interested in seeing.</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={styles.categoryButton}
            onPress={() => handlePress(cat)}
          >
            <Text style={styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  heading2: {
    fontSize: 14,
    marginBottom: 12,
  },
  categoriesContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#eee",
    marginRight: 10,
  },
  categoryText: {
    color: "#333",
    fontWeight: "500",
  },
});
