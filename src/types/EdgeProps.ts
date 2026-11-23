import { Vector3 } from "@/libs/maths/vectors";

export type EdgeProps = {
  color?: "cyan" | "magenta" | "white" | "yellow";
  dashed?: boolean;
  opacity?: number;
  vector1?: Vector3;
  vector2?: Vector3;
};
