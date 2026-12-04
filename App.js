import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import DetailsScreen from "./screens/DetailsScreen";
import { cappuccino } from "./data/products";

export default function App() {
  return (
    <SafeAreaProvider>
      <DetailsScreen product={cappuccino} />
    </SafeAreaProvider>
  );
}
