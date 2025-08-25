import { API_URL } from "./constants";


export type FileFilterStrategy = "1" | "2";

type FileFilterParams = {
  fileUuuid: string;
  strategy: FileFilterStrategy;
};

type FileFilterRequest = {
  file_uuid: string;
  strategy: FileFilterStrategy;
};

type FileFilterResponse = {
  result: string[];
};

async function fileFilter(params: FileFilterParams): Promise<FileFilterResponse> {
  const body: FileFilterRequest = {
    file_uuid: params.fileUuuid,
    strategy: params.strategy,
  };
  const url = `${API_URL}file/filter/`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Network response was not ok: ${response.statusText}`);
  }
  const responseJson: FileFilterResponse = await response.json();
  return responseJson;
}

export default fileFilter;
