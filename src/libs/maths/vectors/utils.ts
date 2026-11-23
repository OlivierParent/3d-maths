import { Vector2 } from "./Vector2";
import { Vector3 } from "./Vector3";

const ACCUMULATOR_INITIAL_VALUE = 0;

/**
 * Adds two given vectors.
 * @param {Vector2} vectorA First two-dimensional vector.
 * @param {Vector2} vectorB Second two-dimensional vector.
 * @returns {Vector2} Two-dimensional vector.
 */
function add(vectorA: Vector2, vectorB: Vector2): Vector2;
/**
 * Adds two given vectors.
 * @param {Vector3} vectorA First three-dimensional vector.
 * @param {Vector3} vectorB Second three-dimensional vector.
 * @returns {Vector3} Three-dimensional vector.
 */
function add(vectorA: Vector3, vectorB: Vector3): Vector3;
function add(vectorA: any, vectorB: any): any {
  const arrayA = vectorA.toArray();
  const arrayB = vectorB.toArray();
  const arrayC = arrayA.map((a: any, i: number) => a + arrayB[i]);
  return vectorA instanceof Vector2
    ? new Vector2(...arrayC)
    : new Vector3(...arrayC);
}

/**
 * Calculates if the given vectors are parallel.
 * @param {Vector2} vectorA First two-dimensional vector.
 * @param {Vector2} vectorB Second two-dimensional vector.
 * @returns {boolean} Are the vectors parallel.
 */
function areParallel(vectorA: Vector2, vectorB: Vector2): boolean;
/**
 * Calculates if the given vectors are parallel.
 * @param {Vector3} vectorA First three-dimensional vector.
 * @param {Vector3} vectorB Second three-dimensional vector.
 * @returns {boolean} Are the vectors parallel.
 */
function areParallel(vectorA: Vector3, vectorB: Vector3): boolean;
function areParallel(vectorA: any, vectorB: any): any {
  const normal = getCrossProduct(vectorA, vectorB);
  const normalMagnitude = getMagnitude(normal);

  return 0 === normalMagnitude;
}

/**
 * Calculates if the given vectors are perpendicular.
 * @param {Vector2} vectorA First two-dimensional vector.
 * @param {Vector2} vectorB Second two-dimensional vector.
 * @returns {boolean} Are the vectors perpendicular.
 */
function arePerpendicular(vectorA: Vector2, vectorB: Vector2): boolean;
/**
 * Calculates if the given vectors are perpendicular.
 * @param {Vector3} vectorA First three-dimensional vector.
 * @param {Vector3} vectorB Second three-dimensional vector.
 * @returns {boolean} Are the vectors perpendicular.
 */
function arePerpendicular(vectorA: Vector3, vectorB: Vector3): boolean;
function arePerpendicular(vectorA: any, vectorB: any): boolean {
  return (
    0 ===
    Math.atan(
      getDotProduct(vectorA, vectorB) /
        (getMagnitude(vectorA) * getMagnitude(vectorB)),
    )
  );
}

/**
 * Calculates the cross product vector of two given vectors.
 * @param {Vector2} vectorA First two-dimensional vector.
 * @param {Vector2} vectorB Second two-dimensional vector.
 * @returns {Vector3} Three-dimensional cross product vector.
 */
function getCrossProduct(vectorA: Vector2, vectorB: Vector2): Vector3;
/**
 * Calculates the cross product vector of two given vectors.
 * @param {Vector3} vectorA First three-dimensional vector.
 * @param {Vector3} vectorB Second three-dimensional vector.
 * @returns {Vector3} Three-dimensional cross product vector.
 */
function getCrossProduct(vectorA: Vector3, vectorB: Vector3): Vector3;
function getCrossProduct(vectorA: any, vectorB: any): any {
  if (vectorA instanceof Vector2) {
    const objectA = vectorA.toObject();
    vectorA = new Vector3(objectA.x, objectA.y, 0);
  }
  if (vectorB instanceof Vector2) {
    const objectB = vectorB.toObject();
    vectorB = new Vector3(objectB.x, objectB.y, 0);
  }
  const a = vectorA.toObject();
  const b = vectorB.toObject();
  // Added 0 to avoid -0 (negative zero).
  return new Vector3(
    a.y * b.z - a.z * b.y + 0,
    a.z * b.x - a.x * b.z + 0,
    a.x * b.y - a.y * b.x + 0,
  );
}

/**
 * Calculates the dot product scalar value of two given vectors.
 * @param {Vector2} vectorA First two-dimensional vector.
 * @param {Vector2} vectorB Second two-dimensional vector.
 * @returns {number} Dot product scalar value.
 */
function getDotProduct(vectorA: Vector2, vectorB: Vector2): number;
/**
 * Calculates the dot product scalar value of two given vectors.
 * @param {Vector3} vectorA First three-dimensional vector.
 * @param {Vector3} vectorB Second three-dimensional vector.
 * @returns {number} Dot product scalar value.
 */
function getDotProduct(vectorA: Vector3, vectorB: Vector3): number;
function getDotProduct(vectorA: any, vectorB: any): any {
  const arrayA = vectorA.toArray();
  const arrayB = vectorB.toArray();
  return arrayA.reduce((accumulator: number, a: number, i: number) => {
    const b = arrayB[i];

    return accumulator + a * b;
  }, ACCUMULATOR_INITIAL_VALUE);
}

/**
 * Calculates the magnitude of a given vector.
 * @param {Vector2} vector Two-dimensional vector.
 * @returns {number} Magnitude of the vector.
 */
function getMagnitude(vector: Vector2): number;
/**
 * Calculates the magnitude of a given vector.
 * @param {Vector3} vector Three-dimensional vector.
 * @returns {number} Magnitude of the vector.
 */
function getMagnitude(vector: Vector3): number;
function getMagnitude(vector: any): any {
  const arrayV = vector.toArray();

  return Math.sqrt(
    arrayV.reduce(
      (accumulator: number, v: number) => accumulator + v ** 2,
      ACCUMULATOR_INITIAL_VALUE,
    ),
  );
}

/**
 * Multiplies a given vector by a scalar.
 * @param {number} scalar Scalar value.
 * @param {Vector2} vector Two-dimensional vector.
 * @returns {Vector2} Two-dimensional vector.
 */
function getScalarMultiplication(scalar: number, vector: Vector2): Vector2;
/**
 * Multiplies a given vector by a scalar.
 * @param {number} scalar Scalar value.
 * @param {Vector3} vector Three-dimensional vector.
 * @returns {Vector3} Three-dimensional vector.
 */
function getScalarMultiplication(scalar: number, vector: Vector3): Vector3;
function getScalarMultiplication(scalar: number, vector: any): any {
  const arrayV = vector.toArray();
  const arrayR = arrayV.map((v: number) => scalar * v);

  return vector instanceof Vector2
    ? new Vector2(...arrayR)
    : new Vector3(...arrayR);
}

/**
 * Calculates unit vector for a given vector.
 * @param {Vector2} vector Given two-dimensional vector.
 * @returns {Vector2} Two-dimensional unit vector.
 */
function getUnitVector(vector: Vector2): Vector2;
/**
 * Calculates unit vector for a given vector.
 * @param {Vector3} vector Given three-dimensional vector.
 * @returns {Vector3} Three-dimensional unit vector.
 */
function getUnitVector(vector: Vector3): Vector3;
function getUnitVector(vector: any): Vector2 | Vector3 {
  const magnitude: number = getMagnitude(vector);
  const arrayV = vector.toArray();
  const arrayU = arrayV.map((v: number) => v / magnitude);

  return vector instanceof Vector2
    ? new Vector2(...arrayU)
    : new Vector3(...arrayU);
}

/**
 * Subtracts two given vectors.
 * @param {Vector2} vectorA First two-dimensional vector.
 * @param {Vector2} vectorB Second two-dimensional vector.
 * @returns {Vector2} Two-dimensional vector.
 */
function subtract(vectorA: Vector2, vectorB: Vector2): Vector2;
/**
 * Subtracts two given vectors.
 * @param {Vector3} vectorA First three-dimensional vector.
 * @param {Vector3} vectorB Second three-dimensional vector.
 * @returns {Vector3} Three-dimensional vector.
 */
function subtract(vectorA: Vector3, vectorB: Vector3): Vector3;
function subtract(vectorA: any, vectorB: any): any {
  const arrayA = vectorA.toArray();
  const arrayB = vectorB.toArray();
  const arrayC = arrayA.map((a: number, i: number) => {
    const b = arrayB[i];

    return b - a;
  });

  return vectorA instanceof Vector2
    ? new Vector2(...arrayC)
    : new Vector3(...arrayC);
}

export {
  add,
  areParallel,
  arePerpendicular,
  getCrossProduct,
  getDotProduct,
  getMagnitude,
  getScalarMultiplication,
  getUnitVector,
  subtract,
};
