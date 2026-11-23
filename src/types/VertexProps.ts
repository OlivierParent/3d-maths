import { Vector3 } from "@/libs/maths/vectors";

export type VertexProps = {
  color?: "blue" | "green" | "red" | "white";
  name?: string;
  opacity?: number;
  prime?: boolean;
  vector?: Vector3;
};
