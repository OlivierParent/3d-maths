import type { CSSProperties, ReactElement } from "react";
import { Html, Sphere } from "@react-three/drei";

import type { VertexProps } from "@/types/VertexProps";
import { Vector3 } from "@/libs/maths/vectors";

const style: CSSProperties = {
  borderBottom: "1px solid hsl(0, 0%, 25%)",
  bottom: "1em",
  color: "white",
  left: ".5em",
  opacity: 0.75,
  paddingLeft: "2em",
  position: "relative",
};

/**
 * Vertex.
 *
 * @param {VertexProps}
 * @returns {ReactElement}
 */
function Vertex({
  color = "white",
  name = "o",
  opacity = 1,
  prime = false,
  vector = new Vector3(),
}: VertexProps): ReactElement {
  const position = vector.toArray();

  return (
    <Sphere args={[0.025]} name="Vertex" position={position}>
      <meshBasicMaterial
        color={color}
        opacity={opacity}
        transparent={opacity < 1}
      />
      <Html style={style}>
        {name}
        {prime && <>&prime;</>}
      </Html>
    </Sphere>
  );
}

export { Vertex };
