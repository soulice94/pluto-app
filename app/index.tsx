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
  useAnimatedStyle,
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
} from "~/components/ui/select";
import { Progress } from "~/components/ui/progress";
import { Text } from "~/components/ui/text";
import { FileInput, RefreshCcw } from "lucide-react-native";
import { useColorScheme } from "~/lib/useColorScheme";
import uploadFile from "~/action/fileUploadAction";
import fileFilter from "~/action/fileFilterAction";
import { useRouter } from "expo-router";
import type { FileFilterStrategy } from "~/action/fileFilterAction";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { API_URL } from "~/action/constants";

type SequenceElement = {
  index: number;
  file: DocumentPicker.DocumentPickerAsset;
  strategy: FileFilterStrategy;
  status: "pending" | "analyzing" | "completed" | "uploading";
};

type SequenceFlowParams = SequenceElement & {
  setSequenceArray: React.Dispatch<React.SetStateAction<SequenceElement[]>>;
};

const INVALID_INDEX = -1;
const SPINNER_SIZE = 16;

const sequenceFlow = async ({
  index,
  setSequenceArray,
  file,
  strategy,
}: SequenceFlowParams) => {
  setSequenceArray((prevArray) => {
    const newArray = [...prevArray];
    newArray[index].status = "uploading";
    return newArray;
  });
  const uploadFileResponse = await uploadFile(file);
  if (uploadFileResponse) {
    setSequenceArray((prevArray) => {
      const newArray = [...prevArray];
      newArray[index].status = "analyzing";
      return newArray;
    });
    const fileFilterResponse = await fileFilter({
      fileUuuid: uploadFileResponse.file_uuid,
      strategy,
    });
    if (fileFilterResponse) {
      setSequenceArray((prevArray) => {
        const newArray = [...prevArray];
        newArray[index].status = "completed";
        return newArray;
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
  const [sequenceArray, setSequenceArray] = React.useState<SequenceElement[]>(
    []
  );
  const sv = useSharedValue(0);
  const insets = useSafeAreaInsets();
  const contentInsets = {
    paddingTop: insets.top,
    paddingBottom: insets.bottom,
    left: 12,
    right: 12,
  };
  const [selectedStrategy, setSelectedStrategy] =
    React.useState<FileFilterStrategy>("1");
  React.useEffect(() => {
    sv.value = withRepeat(
      withTiming(1, { duration: 1000, easing: Easing.linear }),
      -1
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

        const sequenceElement: SequenceElement = {
          index: INVALID_INDEX,
          file,
          strategy: selectedStrategy,
          status: "pending",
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
      const response = await fetch(`${API_URL}`, {
        method: "GET",
      });
      const data = await response.json();
      console.log("API Response:", data);
      Alert.alert("API Response:", JSON.stringify(data));
    } catch (error) {
      console.error("Error fetching API:", error);
    }
  };

  const launchSequenceFlow = async () => {
    const promises = sequenceArray
      .map((element, index) => ({ ...element, index, setSequenceArray }))
      .map((params) => sequenceFlow(params));
    return Promise.all(promises)
      .then(() => {
        console.log("All files processed successfully");
        Alert.alert("Success", "All files processed successfully");
      })
      .catch((error) => {
        console.error("Error processing files:", error);
        Alert.alert("Error", "Failed to process files");
      });
  };

  return (
    <View className="flex-1 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Statement Analyzer</CardTitle>
          <CardDescription>
            Select the documents you want to analyze for getting useful insights
            about your expenses.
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
            onPress={async () => {
              // if (sequenceArray.length > 0) {
              //   await launchSequenceFlow();
              // }
              router.push("/result");
            }}
          >
            <Text className="text-base">Analyze Documents</Text>
          </Button>
          <Text className="text-base text-gray-500 mt-4">
            Select the Strategy
          </Text>
          <Select
            value={{ value: selectedStrategy, label: `Strategy ${selectedStrategy}` }}
            onValueChange={(updated) => {
              setSelectedStrategy(updated?.value as FileFilterStrategy);
            }}
            defaultValue={{ value: "1", label: "Strategy 1" }}
          >
            <SelectTrigger className="mt-4">
              <SelectValue 
                placeholder="Select Strategy"
                className={isDarkColorScheme ? "text-white" : "text-black"}
              />
            </SelectTrigger>
            <SelectContent insets={contentInsets}>
              <SelectGroup>
                {/* <SelectLabel>Strategy</SelectLabel> */}
                <SelectItem value="1" label="Strategy 1">
                  Strategy 1
                </SelectItem>
                <SelectItem value="2" label="Strategy 2">
                  Strategy 2
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Button className="mt-4" variant="outline" onPress={testApi}>
            <Text className="text-base">Test API {':) lololol 3'}</Text>
          </Button>

          {sequenceArray.map(({ file, status }, index) => (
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
                    {status === "pending" && (
                      <Text className="text-sm text-gray-500">
                        Pending to analyze...
                      </Text>
                    )}
                    {status === "analyzing" && (
                      <>
                        <Text className="text-sm text-gray-500">Analyzing...</Text>
                        <Animated.View style={[{}, animatedStyle]}>
                          <RefreshCcw size={SPINNER_SIZE} color={isDarkColorScheme ? "white" : "black"} />
                        </Animated.View>
                      </>
                    )}
                    {status === "uploading" && (
                      <>
                        <Text className="text-sm text-gray-500">Uploading...</Text>
                        <Animated.View style={[{}, animatedStyle]}>
                          <RefreshCcw size={SPINNER_SIZE} color={isDarkColorScheme ? "white" : "black"} />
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
