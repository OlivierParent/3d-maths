import type { ReactElement } from "react";

import type { TriangleProps } from "@/types/TriangleProps";
import { Edge } from "@/components/Edge";
import { Vertex } from "@/components/Vertex";
import { Vector3 } from "@/libs/maths/vectors";

/**
 * Triangle.
 *
 * @param {TriangleProps}
 * @returns {ReactElement}
 */
function Triangle({
  opacity = 1,
  prime = false,
  vector1: a = new Vector3(),
  vector2: b = new Vector3(),
  vector3: c = new Vector3(),
}: TriangleProps): ReactElement {
  return (
    <group name="Triangle">
      <Vertex
        color={"red"}
        name="a"
        opacity={opacity}
        prime={prime}
        vector={a}
      />
      <Vertex
        color={"green"}
        name="b"
        opacity={opacity}
        prime={prime}
        vector={b}
      />
      <Vertex
        color={"blue"}
        name="c"
        opacity={opacity}
        prime={prime}
        vector={c}
      />
      <Edge color={"yellow"} opacity={opacity} vector1={a} vector2={b} />
      <Edge color={"cyan"} opacity={opacity} vector1={b} vector2={c} />
      <Edge color={"magenta"} opacity={opacity} vector1={c} vector2={a} />
    </group>
  );
}

export { Triangle };
