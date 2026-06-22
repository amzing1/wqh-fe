export type ModelType = "chat" | "image" | "video";
export type Platform = "deepseek" | "doubao" | "qwen" | "kling";
export interface ModelResponse {
  type: ModelType;
  content: string;
}
export interface Model {
  type: ModelType;
  name: string;
  platform: Platform;
}
