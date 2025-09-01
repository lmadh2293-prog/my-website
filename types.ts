
export type AspectRatioValue = "1:1" | "16:9" | "9:16" | "4:3" | "3:4";

export interface AspectRatio {
  label: string;
  value: AspectRatioValue;
}

export interface ImageStyle {
  name: string;
  prompt: string;
  thumbnail: string;
}
