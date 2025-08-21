import { View, Alert } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";
import { API_URL } from "./constants";

type UploadFileResponse = {
  file_name: string;
  file_uuid: string;
};

const readInternalFile = async (file: DocumentPicker.DocumentPickerAsset) => {
  try {
    const fileContent = await FileSystem.readAsStringAsync(file.uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    return {
      uri: `data:${
        file.mimeType || "application/octet-stream"
      };base64,${fileContent}`,
      type: file.mimeType || "application/octet-stream",
      name: file.name,
    } as any;
  } catch (error) {
    console.error("Error reading file content:", error);
    Alert.alert("Error", "Failed to read file content");
    throw error;
  }
};

const uploadFile = async (file: DocumentPicker.DocumentPickerAsset): Promise<UploadFileResponse | undefined> => {
  const formData = new FormData();
  console.log("Preparing to upload file:", file);
  let fileContent: any = file.file;
  if (!fileContent) {
    try {
      fileContent = await readInternalFile(file);
      console.log("File content read successfully");
    } catch (readError) {
      return;
    }
  }
  formData.append("file", fileContent);
  try {
    const response = await fetch(`${API_URL}file/upload/`, {
      method: "POST",
      body: formData,
      headers: {
        // "Content-Type": "multipart/form-data",
        Accept: "*/*",
      },
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data: UploadFileResponse = await response.json();
    console.log("File uploaded successfully:", data);
    Alert.alert("Success", "File uploaded successfully");
    return data;
  } catch (error) {
    console.error("Error uploading file:", error);
    Alert.alert("Error", "Failed to upload file");
  }
};

export default uploadFile
