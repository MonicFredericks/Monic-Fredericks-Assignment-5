import React from "react";
import { View, Text, Image, StyleSheet, FlatList, Dimensions } from "react-native";

const menuItems = [
  {
    id: "1",
    name: "Grilled Chicken",
    description: "Tender grilled chicken with herbs and spices.",
    price: "$1,500.00",
    image: require("../assets/grilled-chicken.webp"),
  },
  {
    id: "2",
    name: "Caesar Salad",
    description: "Crisp romaine lettuce with creamy Caesar dressing.",
    price: "$1,200.00",
    image: require("../assets/caesar-salad.jpg"),
  },
  {
    id: "3",
    name: "Chocolate Cake",
    description: "Rich and moist chocolate layered cake.",
    price: "$900.00",
    image: require("../assets/chocolate-cake.jpg"),
  },

];

const screenWidth = Dimensions.get("window").width;

export default function MenuItemsSection() {
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <View style={styles.textContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
      <Image source={item.image} style={styles.image} />
    </View>
  );

  return (
    <FlatList
      data={menuItems}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.listContainer}
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  itemContainer: {
    flexDirection: "row",
    marginBottom: 20,
    backgroundColor: "#fafafa",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    color: "#007BFF",
    marginTop: 6,
    fontWeight: "600",
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
    resizeMode: "cover",
  },
});
