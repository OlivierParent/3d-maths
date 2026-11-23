import type { ReactElement } from "react";
import { Line } from "@react-three/drei";

import type { EdgeProps } from "@/types/EdgeProps";
import { Vector3 } from "@/libs/maths/vectors";

/**
 * Edge.
 *
 * @param {EdgeProps}
 * @returns {ReactElement}
 */
function Edge({
  color = "white",
  dashed = false,
  opacity = 1,
  vector1 = new Vector3(),
  vector2 = new Vector3(),
}: EdgeProps): ReactElement {
  const points = [vector1.toArray(), vector2.toArray()] as [
    number,
    number,
    number,
  ][];

  return (
    <Line
      color={color}
      dashed={dashed}
      lineWidth={1}
      name="Edge"
      opacity={opacity}
      points={points}
      transparent={opacity < 1}
    />
  );
}

export { Edge };
