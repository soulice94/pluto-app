import * as React from "react";
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { View, ScrollView } from "react-native";
import { Text } from "~/components/ui/text";
import { Stack } from "expo-router";
import Animated, { FadeInRight } from "react-native-reanimated";
import { useAppContext } from "~/lib/context";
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
  const appContent = useAppContext();
  const screenWidth = Dimensions.get("window").width;

  return (
    <Animated.View
      className="flex-1"
      entering={FadeInRight}
    >
      <Stack.Screen options={{ title: "Analysis Result" }} />
      
      <View className="flex-1 p-4">
        
        <ScrollView style={{ flex: 1 }}>
          <Table style={{ width: screenWidth - 32 }}>
            <TableHeader>
              <TableRow style={{ flexDirection: 'row' }}>
                <TableHead style={{ flex: 3, paddingRight: 8 }}>
                  <Text className="font-bold">Day</Text>
                </TableHead>
                <TableHead style={{ flex: 1, alignItems: 'flex-end' }}>
                  <Text className="font-bold">Temp</Text>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {DATA.map((item) => (
                <TableRow key={item.dayIndex} style={{ flexDirection: 'row' }}>
                  <TableCell style={{ flex: 3, paddingRight: 8 }}>
                    <Text 
                      className="text-base" 
                      numberOfLines={1}
                      style={{ fontFamily: 'monospace' }}
                    >
                      {item.day}
                    </Text>
                  </TableCell>
                  <TableCell style={{ flex: 1, alignItems: 'flex-end' }}>
                    <Text 
                      className="text-base"
                      style={{ 
                        fontFamily: 'monospace',
                        textAlign: 'right',
                        minWidth: 50 // Ensure consistent width for numbers
                      }}
                    >
                      {Math.round(item.highTmp)}°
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