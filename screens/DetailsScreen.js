import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const sizes = [
  { name: "Large", price: 80 },
  { name: "Medium", price: 65 },
  { name: "Small", price: 55 },
];

export default function DetailsScreen({ product }) {
  const [selectedSize, setSelectedSize] = useState("Medium");
  const [quantity, setQuantity] = useState(1);

  const currentSize = sizes.find((item) => item.name === selectedSize);
  const total = currentSize.price * quantity;

  function increaseQuantity() {
    setQuantity((previous) => previous + 1);
  }

  function decreaseQuantity() {
    setQuantity((previous) => Math.max(1, previous - 1));
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons name="cafe-outline" size={25} color="#52796F" />
        </View>
        <Text style={styles.headerTitle}>Product Details</Text>
        <View style={styles.backIcon}>
          <Ionicons name="arrow-back" size={23} color="#243B35" />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={styles.tagsRow}>
          <View style={styles.freshTag}>
            <Text style={styles.freshText}>Freshly Brewed</Text>
            <Ionicons name="leaf-outline" size={15} color="#52796F" />
          </View>
          <Text style={styles.category}>{product.category}</Text>
        </View>

        <View style={styles.productHeading}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.mainPrice}>EGP {currentSize.price.toFixed(2)}</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          Rich espresso with steamed milk and a smooth layer of milk foam. Your
          perfect coffee moment starts here.
        </Text>

        <Text style={styles.sectionTitle}>Select Size</Text>
        <View style={styles.sizesRow}>
          {sizes.map((item) => {
            const isSelected = selectedSize === item.name;
            return (
              <Pressable
                key={item.name}
                onPress={() => setSelectedSize(item.name)}
                style={[styles.sizeCard, isSelected && styles.activeSizeCard]}
              >
                <Ionicons
                  name="cafe-outline"
                  size={25}
                  color={isSelected ? "#FFFFFF" : "#52796F"}
                />
                <Text style={[styles.sizeName, isSelected && styles.activeSizeText]}>
                  {item.name}
                </Text>
                <Text style={[styles.sizePrice, isSelected && styles.activeSizeText]}>
                  EGP {item.price}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.quantityRow}>
          <View style={styles.quantityBox}>
            <Pressable style={styles.quantityButton} onPress={increaseQuantity}>
              <Ionicons name="add" size={20} color="#52796F" />
            </Pressable>
            <Text style={styles.quantity}>{quantity}</Text>
            <Pressable style={styles.quantityButton} onPress={decreaseQuantity}>
              <Ionicons name="remove" size={20} color="#52796F" />
            </Pressable>
          </View>
          <View style={styles.quantityInfo}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <Text style={styles.quantityHint}>How many do you want?</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.menuButton}>
          <Text style={styles.menuButtonText}>Back to Menu</Text>
          <Ionicons name="restaurant-outline" size={18} color="#FFFFFF" />
        </View>
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalPrice}>EGP {total.toFixed(2)}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F4EC",
    paddingHorizontal: 18,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
    marginBottom: 16,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#E5EEE7",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 19, fontWeight: "bold", color: "#243B35" },
  backIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: { paddingBottom: 15 },
  image: {
    width: "100%",
    height: 285,
    borderRadius: 24,
    backgroundColor: "#E5EEE7",
  },
  tagsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 18,
  },
  freshTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#E5EEE7",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 10,
  },
  freshText: { color: "#52796F", fontSize: 13, fontWeight: "600" },
  category: { color: "#84958C", fontSize: 15 },
  productHeading: { alignItems: "flex-end", marginBottom: 25 },
  name: { fontSize: 29, fontWeight: "bold", color: "#243B35" },
  mainPrice: { fontSize: 22, fontWeight: "600", color: "#52796F", marginTop: 7 },
  divider: { height: 1, backgroundColor: "#D9DED6", marginBottom: 28 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#243B35",
    textAlign: "right",
  },
  description: {
    fontSize: 15,
    color: "#84958C",
    lineHeight: 24,
    textAlign: "right",
    marginTop: 12,
    marginBottom: 25,
  },
  sizesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 9,
    marginTop: 18,
  },
  sizeCard: {
    flex: 1,
    minHeight: 132,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E3E7E0",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    gap: 8,
  },
  activeSizeCard: { backgroundColor: "#52796F", borderColor: "#52796F" },
  sizeName: { fontSize: 15, fontWeight: "bold", color: "#52665D" },
  sizePrice: { fontSize: 14, color: "#84958C" },
  activeSizeText: { color: "#FFFFFF" },
  quantityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 22,
    marginBottom: 8,
  },
  quantityBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E3E7E0",
    borderRadius: 15,
    padding: 5,
    gap: 10,
  },
  quantityButton: {
    width: 38,
    height: 38,
    backgroundColor: "#E5EEE7",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  quantity: { fontSize: 18, fontWeight: "bold", color: "#243B35", minWidth: 15, textAlign: "center" },
  quantityInfo: { alignItems: "flex-end", gap: 7 },
  quantityHint: { color: "#84958C", fontSize: 13 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#D9DED6",
    paddingTop: 17,
    paddingBottom: 12,
    gap: 12,
  },
  menuButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#52796F",
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 17,
    gap: 7,
  },
  menuButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "bold" },
  totalBox: { alignItems: "flex-end" },
  totalLabel: { color: "#84958C", fontSize: 13 },
  totalPrice: { color: "#243B35", fontSize: 22, fontWeight: "bold", marginTop: 5 },
});