import { describe, expect, test } from "vitest";

import { Vector4 } from "@/libs/maths/vectors/Vector4";

describe("Vector4", () => {
  test("default vector", () => {
    const vectorV = new Vector4();
    const arrayV = vectorV.toArray();
    const array3V = vectorV.toArray3();
    const objectV = vectorV.toObject();
    const object3V = vectorV.toObject3();
    expect(arrayV.length).toBe(4);
    expect(array3V.length).toBe(3);
    expect(arrayV).toStrictEqual([0, 0, 0, 0]);
    expect(array3V).toStrictEqual([0, 0, 0]);
    expect(objectV).toStrictEqual({ w: 0, x: 0, y: 0, z: 0 });
    expect(object3V).toStrictEqual({ x: 0, y: 0, z: 0 });
  });

  test("custom vector", () => {
    const vectorV = new Vector4(1, 2, 3, 4);
    const arrayV = vectorV.toArray();
    const array3V = vectorV.toArray3();
    const objectV = vectorV.toObject();
    const object3V = vectorV.toObject3();
    expect(arrayV.length).toBe(4);
    expect(array3V.length).toBe(3);
    expect(arrayV).toStrictEqual([1, 2, 3, 4]);
    expect(array3V).toStrictEqual([1, 2, 3]);
    expect(objectV).toStrictEqual({ w: 4, x: 1, y: 2, z: 3 });
    expect(object3V).toStrictEqual({ x: 1, y: 2, z: 3 });
  });
});
