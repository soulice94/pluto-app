import * as React from "react";
import { View, Alert } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import Animated, {
  FadeInUp,
  FadeOutDown,
  LayoutAnimationConfig,
  Easing,
  useSharedValue,
  withRepeat,
  withTiming,
  useAnimatedStyle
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { Progress } from "~/components/ui/progress";
import { Text } from "~/components/ui/text";
import { FileInput, RefreshCcw } from "lucide-react-native";
import { useColorScheme } from "~/lib/useColorScheme";
import uploadFile from "~/action/fileUploadAction";
import fileFilter from "~/action/fileFilterAction";
import { useRouter } from "expo-router";
import type { FileFilterStrategy } from "~/action/fileFilterAction";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type SequenceElement = {
  index: number;
  setProgressFileStatus: React.Dispatch<React.SetStateAction<string[]>>;
  file: DocumentPicker.DocumentPickerAsset;
  strategy: FileFilterStrategy;
};

const INVALID_INDEX = -1;

const sequenceFlow = async ({ index, setProgressFileStatus, file, strategy }: SequenceElement) => {
  const uploadFileResponse = await uploadFile(file);
  if (uploadFileResponse) {
    setProgressFileStatus((prevStatus) => {
      const newStatus = [...prevStatus];
      newStatus[index] = "analyzing";
      return newStatus;
    });
    const fileFilterResponse = await fileFilter({
      fileUuuid: uploadFileResponse.file_uuid,
      strategy,
    });
    if (fileFilterResponse) {
      setProgressFileStatus((prevStatus) => {
        const newStatus = [...prevStatus];
        newStatus[index] = "completed";
        return newStatus;
      });
    }
  }
};

export default function Screen() {
  const { isDarkColorScheme } = useColorScheme();
  const router = useRouter();
  const [selectedFiles, setSelectedFiles] = React.useState<
    DocumentPicker.DocumentPickerAsset[]
  >([]);
  const [progressFileStatus, setProgressFileStatus] = React.useState<string[]>([]);
  const [sequenceArray, setSequenceArray] = React.useState<SequenceElement[]>([]);
  const sv = useSharedValue(0);
  const insets = useSafeAreaInsets();
  const contentInsets = {
    paddingTop: insets.top,
    paddingBottom: insets.bottom,
    left: 12,
    right: 12,
  };
  const [selectedStrategy, setSelectedStrategy] = React.useState<FileFilterStrategy>("1");
  React.useEffect(() => {
    sv.value = withRepeat(
      withTiming(1, { duration: 1000, easing: Easing.linear }),
      -1,
    );
  }, []);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${sv.value * -360}deg` }],
    };
  });
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });
      if (!result.canceled && result.assets[0]) {
        const file = result.assets[0];

        setSelectedFiles((prevFiles) => [...prevFiles, file]);
        console.log("Selected file:", file);

        Alert.alert(
          "Document Selected",
          `Name: ${file.name}\nSize: ${((file.size || 0) / 1024).toFixed(
            2
          )} KB\nType: ${file.mimeType}`
        );
        setProgressFileStatus((prevStatus) => [
          ...prevStatus,
          "pending",
        ]);

        const sequenceElement: SequenceElement = {
          index: INVALID_INDEX,
          setProgressFileStatus,
          file,
          strategy: selectedStrategy,
        };
        
        setSequenceArray((prevArray) => {
          const newArray = [...prevArray, sequenceElement];
          newArray[newArray.length - 1].index = newArray.length - 1;
          return newArray;
        });
      }
    } catch (error) {
      console.error("Error picking document:", error);
      Alert.alert("Error", "Failed to pick document");
    }
  };

  const testApi = async () => {
    try {
      const response = await fetch("http://192.168.68.107:8000/");
      const data = await response.json();
      console.log("API Response:", data);
      Alert.alert("API Response:", JSON.stringify(data));
    } catch (error) {
      console.error("Error fetching API:", error);
    }
  };

  
  return (
    <View className="flex-1 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Statement Analyzer</CardTitle>
          <CardDescription>
            Select the documents you want to analyze for getting useful insights about your expenses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            className="flex-row items-center gap-2"
            onPress={pickDocument}
          >
            <FileInput
              size={20}
              className="mr-2"
              color={isDarkColorScheme ? "#000000" : "#ffffff"}
            />
            <Text className="text-base">Select your documents</Text>
          </Button>

          <Button
            className="mt-4"
            variant="outline"
            onPress={() => {
              if (selectedFiles.length > 0) {
                uploadFile(selectedFiles[0]);
              }
              // router.push("/result");
            }}
          >
            <Text className="text-base">Analyze Documents</Text>
          </Button>
          <Text className="text-base text-gray-500 mt-4">
            Select the Strategy
          </Text>
          <Select
            onValueChange={(updated) => {
              setSelectedStrategy(updated?.value as FileFilterStrategy);
            }}
            defaultValue={{ value: "1", label: "Strategy 1" }}
          >
            <SelectTrigger className="mt-4">
              <SelectValue placeholder="Select Strategy" />
            </SelectTrigger>
            <SelectContent insets={contentInsets}>
              <SelectGroup>
                <SelectLabel>Strategy</SelectLabel>
                <SelectItem value="1" label="Strategy 1">Strategy 1</SelectItem>
                <SelectItem value="2" label="Strategy 2">Strategy 2</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button
            className="mt-4"
            variant="outline"
            onPress={testApi}
          >
            <Text className="text-base">Test API</Text>
          </Button>

          {selectedFiles.map((file, index) => (
            <Animated.View
              key={index}
              entering={FadeInUp}
              exiting={FadeOutDown}
            >
              <Card className="mt-4">
                <CardContent className="pt-6">
                  <Text className="font-semibold">Selected File:</Text>
                  <Text>Name: {file.name}</Text>
                  <Text>Size: {((file.size || 0) / 1024).toFixed(2)} KB</Text>
                  <Text>Type: {file.mimeType}</Text>
                  <View className="mt-4 flex-row items-center gap-2">
                    {progressFileStatus[index] === "pending" && (
                      <Text className="text-sm text-gray-500">
                        Pending to analyze...
                      </Text>
                    )}
                    {progressFileStatus[index] === "analyzing" && (
                      <>
                        <Text className="text-sm text-gray-500">
                          Analyzing
                        </Text>
                        <Animated.View style={[{}, animatedStyle]}>
                        <RefreshCcw
                          size={18}
                          color={'black'}
                        />
                        </Animated.View>
                      </>
                    )}
                  </View>
                </CardContent>
              </Card>
            </Animated.View>
          ))}
        </CardContent>
      </Card>
    </View>
  );
}
