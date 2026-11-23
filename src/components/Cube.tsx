import type { ReactElement } from "react";

import type { CubeProps } from "@/types/CubeProps";
import { Edge } from "@/components/Edge";
import { Vector3 } from "@/libs/maths/vectors";
import { Vertex } from "@/components/Vertex";

/**
 * Cube.
 *
 * @param {CubeProps}
 * @returns {ReactElement}
 */
function Cube({
  opacity = 1,
  prime = false,
  vector1: a = new Vector3(),
  vector2: b = new Vector3(),
  vector3: c = new Vector3(),
  vector4: d = new Vector3(),
  vector5: e = new Vector3(),
  vector6: f = new Vector3(),
  vector7: g = new Vector3(),
  vector8: h = new Vector3(),
}: CubeProps): ReactElement {
  return (
    <group name="Cube">
      <Vertex name="a" opacity={opacity} prime={prime} vector={a} />
      <Vertex name="b" opacity={opacity} prime={prime} vector={b} />
      <Vertex name="c" opacity={opacity} prime={prime} vector={c} />
      <Vertex name="d" opacity={opacity} prime={prime} vector={d} />
      <Vertex name="e" opacity={opacity} prime={prime} vector={e} />
      <Vertex name="f" opacity={opacity} prime={prime} vector={f} />
      <Vertex name="g" opacity={opacity} prime={prime} vector={g} />
      <Vertex name="h" opacity={opacity} prime={prime} vector={h} />
      <Edge opacity={opacity} vector1={a} vector2={b} />
      <Edge opacity={opacity} vector1={b} vector2={c} />
      <Edge opacity={opacity} vector1={c} vector2={d} />
      <Edge opacity={opacity} vector1={d} vector2={a} />
      <Edge opacity={opacity} vector1={a} vector2={e} />
      <Edge opacity={opacity} vector1={b} vector2={f} />
      <Edge opacity={opacity} vector1={c} vector2={g} />
      <Edge opacity={opacity} vector1={d} vector2={h} />
      <Edge opacity={opacity} vector1={e} vector2={f} />
      <Edge opacity={opacity} vector1={f} vector2={g} />
      <Edge opacity={opacity} vector1={g} vector2={h} />
      <Edge opacity={opacity} vector1={h} vector2={e} />
    </group>
  );
}

export { Cube };
