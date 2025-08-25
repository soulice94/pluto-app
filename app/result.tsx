import * as React from "react";
import "react-native-get-random-values";
import { v4 as uuidv4 } from "uuid";
import { View, ScrollView, Alert } from "react-native";
import { Text } from "~/components/ui/text";
import { Stack } from "expo-router";
import Animated, { FadeInRight } from "react-native-reanimated";
import { useAppState } from "~/lib/context";
import { Dimensions } from "react-native";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";

const DATA = Array.from({ length: 12 }, (_, i) => ({
  dayIndex: i,
  day: uuidv4(),
  highTmp: 40 + 30 * Math.random(),
}));

export default function ResultScreen() {
  const appState = useAppState();
  const { sequence } = appState;
  const screenWidth = Dimensions.get("window").width;

  // work with the results
  // get all the result from sequence.result unless the first one
  const results = sequence.flatMap(
    (item) => item.result?.filter((_, index) => index !== 0) || []
  );

  return (
    <Animated.View className="flex-1" entering={FadeInRight}>
      <Stack.Screen options={{ title: "Analysis Result" }} />

      <View className="flex-1 p-4">
        <ScrollView style={{ flex: 1 }}>
          <Table style={{ width: screenWidth - 32 }}>
            <TableHeader>
              <TableRow style={{ flexDirection: "row" }}>
                <TableHead style={{ flex: 3, paddingRight: 8 }}>
                  <Text className="font-bold">Day</Text>
                </TableHead>
                <TableHead style={{ flex: 1, alignItems: "flex-end" }}>
                  <Text className="font-bold">Temp</Text>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((lineString, index) => {
                const [merchant, amount] = lineString.split(",");
                return { merchant, amount, index };
              }).map((item) => (
                <TableRow key={item.index} style={{ flexDirection: "row" }}>
                  <TableCell style={{ flex: 3, paddingRight: 8 }}>
                    <Text
                      className="text-base"
                      numberOfLines={1}
                      style={{ fontFamily: "monospace" }}
                    >
                      {item.merchant}
                    </Text>
                  </TableCell>
                  <TableCell style={{ flex: 1, alignItems: "flex-end" }}>
                    <Text
                      className="text-base"
                      style={{
                        fontFamily: "monospace",
                        textAlign: "right",
                        minWidth: 50, // Ensure consistent width for numbers
                      }}
                    >
                      {item.amount}
                    </Text>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollView>
      </View>
    </Animated.View>
  );
}
