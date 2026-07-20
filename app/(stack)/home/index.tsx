import CustomButton from "@/components/shared/CustomButton";
import { Link, router } from "expo-router";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <View className="px-10">
        <Link href="/products" asChild>
          <CustomButton
            className="mb-2"
            color="primary"
            onPress={() => {
              router.push("/products");
            }}>
            Productos
          </CustomButton>
        </Link>

        <CustomButton
          className="mb-2"
          color="secondary"
          onPress={() => {
            router.push("/profile");
          }}>
          Perfil
        </CustomButton>

        <CustomButton
          className="mb-2"
          color="tertiary"
          onPress={() => {
            router.push("/settings");
          }}>
          Ajustes
        </CustomButton>

        <CustomButton
          className="mb-2"
          variant="text-only"
          onPress={() => {
            router.push("/products");
          }}>
          Productos
        </CustomButton>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
