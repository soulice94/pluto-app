import * as React from "react";
import { View, Alert } from "react-native";
import { Text } from "~/components/ui/text";
import { Stack } from "expo-router";
import Animated, { FadeInRight, FadeOutRight } from "react-native-reanimated";
import { useAppContext } from "~/lib/context";

export default function ResultScreen() {
  const appContent = useAppContext();
  return (
    <Animated.View
      className="flex-1 items-center justify-center"
      entering={FadeInRight}
    >
      <Stack.Screen options={{ title: "Analysis Result" }} />
      <Text className="text-lg">Result Screen</Text>
      <Text className="text-base mt-2">
        This is where the results will be displayed.
        {appContent.message}
      </Text>
    </Animated.View>
  );
}
