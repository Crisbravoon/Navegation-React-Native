import { Stack } from "expo-router";
import React from "react";

const StackLayout = () => {
  return (
    <Stack
      screenOptions={{
        //headerShown: false,
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: "white",
        },
      }}>
      <Stack.Screen
        name="home/index"
        options={{
          title: "Inicio",
          animation: "fade_from_bottom",
        }}
      />

      <Stack.Screen
        name="products/index"
        options={{
          title: "Productos",
          animation: "fade_from_bottom",
        }}
      />

      <Stack.Screen
        name="profile/index"
        options={{
          title: "Perfil",
          animation: "fade_from_bottom",
        }}
      />

      <Stack.Screen
        name="settings/index"
        options={{
          title: "Ajustes",
          animation: "fade_from_bottom",
        }}
      />
    </Stack>
  );
};

export default StackLayout;
