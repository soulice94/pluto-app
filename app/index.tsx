import * as React from "react";
import { View, Alert } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import Animated, {
  FadeInUp,
  FadeOutDown,
  LayoutAnimationConfig,
} from "react-native-reanimated";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Progress } from "~/components/ui/progress";
import { Text } from "~/components/ui/text";
import { FileInput } from "lucide-react-native";
import { useColorScheme } from "~/lib/useColorScheme";


export default function Screen() {
  const { isDarkColorScheme } = useColorScheme();
  const [selectedFile, setSelectedFile] = React.useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });
      if (!result.canceled && result.assets[0]) {
        const file = result.assets[0];

        setSelectedFile(file);
        console.log("Selected file:", file);
      
        Alert.alert(
          "Document Selected",
          `Name: ${file.name}\nSize: ${((file.size || 0) / 1024).toFixed(2)} KB\nType: ${file.mimeType}`
        );
      }
    }
    catch (error) {
      console.error("Error picking document:", error);
      Alert.alert('Error', 'Failed to pick document');
    }
  };
  return (
    <View className="flex-1 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Statement Analyzer</CardTitle>
          <CardDescription>Select the documents you want to use in your project</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="flex-row items-center gap-2" onPress={pickDocument}>
            <FileInput 
              size={20}
              className="mr-2" 
              color={isDarkColorScheme ?  "#000000" :  "#ffffff"} 
            />
            <Text className="text-base">Select your documents</Text>
          </Button>

          {selectedFile && (
            <Animated.View entering={FadeInUp} exiting={FadeOutDown}>
              <Card>
                <CardContent className="pt-6">
                  <Text className="font-semibold">Selected File:</Text>
                  <Text>Name: {selectedFile.name}</Text>
                  <Text>Size: {((selectedFile.size || 0) / 1024).toFixed(2)} KB</Text>
                  <Text>Type: {selectedFile.mimeType}</Text>
                  <Text numberOfLines={1}>URI: {selectedFile.uri}</Text>
                </CardContent>
              </Card>
            </Animated.View>
          )}
        </CardContent>
      </Card>
    </View>
  );
}
