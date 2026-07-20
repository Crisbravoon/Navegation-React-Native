import { products } from "@/store/products.store";
import { Link } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";

const productsScreens = () => {
  return (
    <View className="flex flex-1 px-4">
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="mt-10">
            <Text className="text-2xl font-work-black">{item.title}</Text>
            <Text className="font-work-light">{item.description}</Text>
            <View>
              <View className=" flex flex-row justify-between mt-2">
                <Text className="font-work-medium">${item.price}</Text>
                <Link
                  className="text-primary"
                  href={`/(stack)/products/${item.id}`}>
                  Ver detalles
                </Link>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default productsScreens;
