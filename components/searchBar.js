import React, { useState, useEffect } from "react";
import { SafeAreaView, View, Text, TextInput, FlatList, Image, StyleSheet } from "react-native";
import { menuItems } from "./menuData";

export default function MenuScreen() {
  const [searchText, setSearchText] = useState("");
  const [filteredItems, setFilteredItems] = useState(menuItems);

  useEffect(() => {
    const query = searchText.toLowerCase().trim();
    if (query === "") {
      setFilteredItems(menuItems);
    } else {
      const results = menuItems.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
      setFilteredItems(results);
    }
  }, [searchText]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search here..."
          placeholderTextColor="#888"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  searchContainer: {
    marginBottom: 15,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    color: "#000",
    height: 40,
  },
  card: {
    flexDirection: "row",
    marginBottom: 12,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#f9f9f9",
  },
  image: { width: 60, height: 60, borderRadius: 8 },
  name: { fontWeight: "bold", fontSize: 16 },
  desc: { color: "#555" },
  price: { marginTop: 5, color: "green", fontWeight: "600" },
});
