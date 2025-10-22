import { addGoldPrice } from "@/hooks/useFirestoreQuery";
import React from "react";
import { Alert, Button, View } from "react-native";

export default function AddGoldPrice() {
  const handleAddPrice = async () => {
    try {
      await addGoldPrice(145.5); // price in USD
      Alert.alert("Success", "Gold price added with day & time!");
    } catch {
      Alert.alert("Error", "Failed to add gold price");
    }
  };

  return (
    <View style={{ marginTop: 50 }}>
      <Button title="Add Gold Price" onPress={handleAddPrice} />
    </View>
  );
}
