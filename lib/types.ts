import * as DocumentPicker from "expo-document-picker";
import type { FileFilterStrategy } from "~/action/fileFilterAction";

type SequenceElement = {
  file: DocumentPicker.DocumentPickerAsset;
  fileName?: string;
  fileUuid?: string;
  index: number;
  status: "pending" | "analyzing" | "completed" | "uploading";
  strategy: FileFilterStrategy;
  result?: string[];
};

export {
  SequenceElement
};

