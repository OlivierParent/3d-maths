import type { ReactElement } from "react";
import { folder, useControls } from "leva";
import { useEffect, useState } from "react";
import { MathUtils } from "three";

import { Cube } from "@/components/Cube";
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
 * Page for transforming cubes with custom 3D mathematics.
 *
 * @returns {ReactElement}
 */
function CubesPage(): ReactElement {
  const { aInput, bInput, cInput, dInput, eInput, fInput, gInput, hInput } =
    useControls(
      LEVA.SCHEMA.POINTS_CUBE,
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
            value: { x: 2, y: 1, z: 1 },
          },
          cInput: {
            label: "Point c",
            max: 10,
            min: -10,
            step: 0.1,
            value: { x: 2, y: 1, z: 2 },
          },
          dInput: {
            label: "Point d",
            max: 10,
            min: -10,
            step: 0.1,
            value: { x: 1, y: 1, z: 2 },
          },
          eInput: {
            label: "Point e",
            max: 10,
            min: -10,
            step: 0.1,
            value: { x: 1, y: 2, z: 1 },
          },
          fInput: {
            label: "Point f",
            max: 10,
            min: -10,
            step: 0.1,
            value: { x: 2, y: 2, z: 1 },
          },
          gInput: {
            label: "Point g",
            max: 10,
            min: -10,
            step: 0.1,
            value: { x: 2, y: 2, z: 2 },
          },
          hInput: {
            label: "Point h",
            max: 10,
            min: -10,
            step: 0.1,
            value: { x: 1, y: 2, z: 2 },
          },
        }),
      },
      { order: LEVA.ORDER.POINTS_CUBE },
    );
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

  const [a, setA] = useState<Vector3>(
    new Vector3(aInput.x, aInput.y, aInput.z),
  );
  const [b, setB] = useState<Vector3>(
    new Vector3(bInput.x, bInput.y, bInput.z),
  );
  const [c, setC] = useState<Vector3>(
    new Vector3(cInput.x, cInput.y, cInput.z),
  );
  const [d, setD] = useState<Vector3>(
    new Vector3(dInput.x, dInput.y, dInput.z),
  );
  const [e, setE] = useState<Vector3>(
    new Vector3(eInput.x, eInput.y, eInput.z),
  );
  const [f, setF] = useState<Vector3>(
    new Vector3(fInput.x, fInput.y, fInput.z),
  );
  const [g, setG] = useState<Vector3>(
    new Vector3(gInput.x, gInput.y, gInput.z),
  );
  const [h, setH] = useState<Vector3>(
    new Vector3(hInput.x, hInput.y, hInput.z),
  );
  const [aPrime, setAPrime] = useState<Vector3>(a);
  const [bPrime, setBPrime] = useState<Vector3>(b);
  const [cPrime, setCPrime] = useState<Vector3>(c);
  const [dPrime, setDPrime] = useState<Vector3>(d);
  const [ePrime, setEPrime] = useState<Vector3>(e);
  const [fPrime, setFPrime] = useState<Vector3>(f);
  const [gPrime, setGPrime] = useState<Vector3>(g);
  const [hPrime, setHPrime] = useState<Vector3>(h);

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
  const dVectorMatrix = new Matrix4(
    ...[dInput.x, 0, 0, 0],
    ...[dInput.y, 0, 0, 0],
    ...[dInput.z, 0, 0, 0],
    ...[1, 0, 0, 0],
  );
  const eVectorMatrix = new Matrix4(
    ...[eInput.x, 0, 0, 0],
    ...[eInput.y, 0, 0, 0],
    ...[eInput.z, 0, 0, 0],
    ...[1, 0, 0, 0],
  );
  const fVectorMatrix = new Matrix4(
    ...[fInput.x, 0, 0, 0],
    ...[fInput.y, 0, 0, 0],
    ...[fInput.z, 0, 0, 0],
    ...[1, 0, 0, 0],
  );
  const gVectorMatrix = new Matrix4(
    ...[gInput.x, 0, 0, 0],
    ...[gInput.y, 0, 0, 0],
    ...[gInput.z, 0, 0, 0],
    ...[1, 0, 0, 0],
  );
  const hVectorMatrix = new Matrix4(
    ...[hInput.x, 0, 0, 0],
    ...[hInput.y, 0, 0, 0],
    ...[hInput.z, 0, 0, 0],
    ...[1, 0, 0, 0],
  );
  const aPrimeVectorMatrix = new Matrix4();
  const bPrimeVectorMatrix = new Matrix4();
  const cPrimeVectorMatrix = new Matrix4();
  const dPrimeVectorMatrix = new Matrix4();
  const ePrimeVectorMatrix = new Matrix4();
  const fPrimeVectorMatrix = new Matrix4();
  const gPrimeVectorMatrix = new Matrix4();
  const hPrimeVectorMatrix = new Matrix4();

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
    dPrimeVectorMatrix.set(
      ...multiply(transformationMatrix, dVectorMatrix).toArray(),
    );
    ePrimeVectorMatrix.set(
      ...multiply(transformationMatrix, eVectorMatrix).toArray(),
    );
    fPrimeVectorMatrix.set(
      ...multiply(transformationMatrix, fVectorMatrix).toArray(),
    );
    gPrimeVectorMatrix.set(
      ...multiply(transformationMatrix, gVectorMatrix).toArray(),
    );
    hPrimeVectorMatrix.set(
      ...multiply(transformationMatrix, hVectorMatrix).toArray(),
    );

    // Original Points
    setA(new Vector3(aInput.x, aInput.y, aInput.z));
    setB(new Vector3(bInput.x, bInput.y, bInput.z));
    setC(new Vector3(cInput.x, cInput.y, cInput.z));
    setD(new Vector3(dInput.x, dInput.y, dInput.z));
    setE(new Vector3(eInput.x, eInput.y, eInput.z));
    setF(new Vector3(fInput.x, fInput.y, fInput.z));
    setG(new Vector3(gInput.x, gInput.y, gInput.z));
    setH(new Vector3(hInput.x, hInput.y, hInput.z));

    // Transformed Points
    setAPrime(aPrimeVectorMatrix.toVector3());
    setBPrime(bPrimeVectorMatrix.toVector3());
    setCPrime(cPrimeVectorMatrix.toVector3());
    setDPrime(dPrimeVectorMatrix.toVector3());
    setEPrime(ePrimeVectorMatrix.toVector3());
    setFPrime(fPrimeVectorMatrix.toVector3());
    setGPrime(gPrimeVectorMatrix.toVector3());
    setHPrime(hPrimeVectorMatrix.toVector3());
  }, [
    aInput,
    bInput,
    cInput,
    dInput,
    eInput,
    fInput,
    gInput,
    hInput,
    rotation,
    scale,
    translation,
  ]);

  return (
    <Layout>
      <group name="Cubes">
        <Vertex />
        <Cube
          vector1={a}
          vector2={b}
          vector3={c}
          vector4={d}
          vector5={e}
          vector6={f}
          vector7={g}
          vector8={h}
          opacity={0.25}
        />
        <Cube
          vector1={aPrime}
          vector2={bPrime}
          vector3={cPrime}
          vector4={dPrime}
          vector5={ePrime}
          vector6={fPrime}
          vector7={gPrime}
          vector8={hPrime}
          prime={true}
        />
      </group>
    </Layout>
  );
}

export { CubesPage };
