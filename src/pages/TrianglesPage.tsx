import type { ReactElement } from "react";
import { folder, useControls } from "leva";
import { useEffect, useState } from "react";
import { MathUtils } from "three";

import { Triangle } from "@/components/Triangle";
import { Vertex } from "@/components/Vertex";
import { LEVA } from "@/configs/LEVA";
import { SceneOnDemandLayout as Layout } from "@/layouts/SceneOnDemandLayout";
import {
  Matrix4,
  multiply,
  RotationX,
  RotationY,
  RotationZ,
  Scale,
  Translation,
} from "@/libs/maths/matrices";
import { Vector3 } from "@/libs/maths/vectors";

/**
 * Page for transforming triangles with custom 3D mathematics.
 *
 * @returns {ReactElement}
 */
function TrianglesPage(): ReactElement {
  const { rotation, scale, translation } = useControls(
    LEVA.SCHEMA.TRANSFORMATIONS,
    {
      rotation: {
        label: "Rotation",
        max: 360,
        min: -360,
        step: 10,
        value: { γ: 0, β: 0, α: 0 },
      },
      scale: { label: "Scale", value: 1 },
      translation: {
        label: "Translation",
        max: 10,
        min: -10,
        step: 0.1,
        value: { x: 0, y: 0, z: 0 },
      },
    },
    { order: LEVA.ORDER.TRANSFORMATIONS },
  );
  const { aInput, bInput, cInput } = useControls(
    LEVA.SCHEMA.POINTS_TRIANGLE,
    {
      Points: folder({
        aInput: {
          label: "Point a",
          max: 10,
          min: -10,
          step: 0.1,
          value: { x: 1, y: 1, z: 1 },
        },
        bInput: {
          label: "Point b",
          max: 10,
          min: -10,
          step: 0.1,
          value: { x: 2, y: 2, z: 2 },
        },
        cInput: {
          label: "Point c",
          max: 10,
          min: -10,
          step: 0.1,
          value: { x: 1, y: 1, z: 2 },
        },
      }),
    },
    { order: LEVA.ORDER.POINTS_TRIANGLE },
  );

  const [a, setA] = useState<Vector3>(
    new Vector3(aInput.x, aInput.y, aInput.z),
  );
  const [b, setB] = useState<Vector3>(
    new Vector3(bInput.x, bInput.y, bInput.z),
  );
  const [c, setC] = useState<Vector3>(
    new Vector3(cInput.x, cInput.y, cInput.z),
  );
  const [aPrime, setAPrime] = useState<Vector3>(a);
  const [bPrime, setBPrime] = useState<Vector3>(b);
  const [cPrime, setCPrime] = useState<Vector3>(c);

  const rotationXMatrix = new RotationX();
  const rotationYMatrix = new RotationY();
  const rotationZMatrix = new RotationZ();
  const scaleMatrix = new Scale();
  const translationMatrix = new Translation();

  const aVectorMatrix = new Matrix4(
    ...[aInput.x, 0, 0, 0],
    ...[aInput.y, 0, 0, 0],
    ...[aInput.z, 0, 0, 0],
    ...[1, 0, 0, 0],
  );
  const bVectorMatrix = new Matrix4(
    ...[bInput.x, 0, 0, 0],
    ...[bInput.y, 0, 0, 0],
    ...[bInput.z, 0, 0, 0],
    ...[1, 0, 0, 0],
  );
  const cVectorMatrix = new Matrix4(
    ...[cInput.x, 0, 0, 0],
    ...[cInput.y, 0, 0, 0],
    ...[cInput.z, 0, 0, 0],
    ...[1, 0, 0, 0],
  );
  const aPrimeVectorMatrix = new Matrix4();
  const bPrimeVectorMatrix = new Matrix4();
  const cPrimeVectorMatrix = new Matrix4();

  useEffect(() => {
    // Scale Matrix
    scaleMatrix.setUniform(scale);

    // Rotation Matrix
    rotationXMatrix.set(MathUtils.degToRad(rotation.γ));
    rotationYMatrix.set(MathUtils.degToRad(rotation.β));
    rotationZMatrix.set(MathUtils.degToRad(rotation.α));
    const rotationMatrix = multiply(
      rotationXMatrix,
      multiply(rotationYMatrix, rotationZMatrix),
    );

    // Translation Matrix
    translationMatrix.set(translation.x, translation.y, translation.z);

    // Transformation Matrix
    const transformationMatrix = multiply(
      scaleMatrix,
      multiply(rotationMatrix, translationMatrix),
    );

    // Transform
    aPrimeVectorMatrix.set(
      ...multiply(transformationMatrix, aVectorMatrix).toArray(),
    );
    bPrimeVectorMatrix.set(
      ...multiply(transformationMatrix, bVectorMatrix).toArray(),
    );
    cPrimeVectorMatrix.set(
      ...multiply(transformationMatrix, cVectorMatrix).toArray(),
    );

    // Original Points
    setA(new Vector3(aInput.x, aInput.y, aInput.z));
    setB(new Vector3(bInput.x, bInput.y, bInput.z));
    setC(new Vector3(cInput.x, cInput.y, cInput.z));

    // Transformed Points
    setAPrime(aPrimeVectorMatrix.toVector3());
    setBPrime(bPrimeVectorMatrix.toVector3());
    setCPrime(cPrimeVectorMatrix.toVector3());
  }, [aInput, bInput, cInput, rotation, scale, translation]);

  return (
    <Layout>
      <group name="Triangles">
        <Vertex />
        <Triangle vector1={a} vector2={b} vector3={c} opacity={0.25} />
        <Triangle
          prime={true}
          vector1={aPrime}
          vector2={bPrime}
          vector3={cPrime}
        />
      </group>
    </Layout>
  );
}

export { TrianglesPage };
