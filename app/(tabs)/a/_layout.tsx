import { Stack } from "expo-router";
import * as React from "react";

export default function HomeLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="customer" />
      <Stack.Screen name="agent" />
      <Stack.Screen name="newsflash" />
    </Stack>
  );
}
