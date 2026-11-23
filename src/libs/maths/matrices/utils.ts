import { Matrix2 } from "./Matrix2";
import { Matrix3 } from "./Matrix3";
import { Matrix4 } from "./Matrix4";

/**
 * Adds two given matrices.
 * @param {Matrix2} matrixA First two-by-two matrix.
 * @param {Matrix2} matrixB Second two-by-two matrix.
 * @returns {Matrix2} Two-by-two matrix.
 */
function add(matrixA: Matrix2, matrixB: Matrix2): Matrix2;
/**
 * Adds two given matrices.
 * @param {Matrix3} matrixA First three-by-three matrix.
 * @param {Matrix3} matrixB Second three-by-three matrix.
 * @returns {Matrix3} Three-by-three matrix.
 */
function add(matrixA: Matrix3, matrixB: Matrix3): Matrix3;
/**
 * Adds two given matrices.
 * @param {Matrix4} matrixA First four-by-four matrix.
 * @param {Matrix4} matrixB Second four-by-four matrix.
 * @returns {Matrix4} Four-by-four matrix.
 */
function add(matrixA: Matrix4, matrixB: Matrix4): Matrix4;
function add(matrixA: any, matrixB: any): any {
  const arrayA = matrixA.toArray();
  const arrayB = matrixB.toArray();
  const arrayC = arrayA.map((a: number, i: number) => {
    const b = arrayB[i];

    return a + b;
  });
  if (matrixA instanceof Matrix2) {
    return new Matrix2(...arrayC);
  } else if (matrixA instanceof Matrix3) {
    return new Matrix3(...arrayC);
  } else if (matrixA instanceof Matrix4) {
    return new Matrix4(...arrayC);
  }
}

/**
 * Multiplies two given matrices.
 * @param {Matrix2} matrixA First two-by-two matrix.
 * @param {Matrix2} matrixB Second two-by-two matrix.
 * @returns {Matrix2} Two-by-two matrix.
 */
function multiply(matrixA: Matrix2, matrixB: Matrix2): Matrix2;
/**
 * Multiplies two given matrices.
 * @param {Matrix3} matrixA First three-by-three matrix.
 * @param {Matrix3} matrixB Second three-by-three matrix.
 * @returns {Matrix3} Three-by-three matrix.
 */
function multiply(matrixA: Matrix3, matrixB: Matrix3): Matrix3;
/**
 * Multiplies two given matrices.
 * @param {Matrix4} matrixA First four-by-four matrix.
 * @param {Matrix4} matrixB Second four-by-four matrix.
 * @returns {Matrix4} Four-by-four matrix.
 */
function multiply(matrixA: Matrix4, matrixB: Matrix4): Matrix4;
function multiply(matrixA: any, matrixB: any): any {
  const arrayA = matrixA.toArrayNested();
  const arrayB = matrixB.toArrayNested();
  const m = arrayA.length;
  const arrayC = new Array(m ** 2).fill(0);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
      for (let k = 0; k < m; k++) {
        arrayC[i * m + j] += arrayA[i][k] * arrayB[k][j];
      }
    }
  }
  if (matrixA instanceof Matrix2) {
    return new Matrix2(...arrayC);
  } else if (matrixA instanceof Matrix3) {
    return new Matrix3(...arrayC);
  } else if (matrixA instanceof Matrix4) {
    return new Matrix4(...arrayC);
  }
}

/**
 * Subtracts two given matrices.
 * @param {Matrix2} matrixA First two-by-two matrix.
 * @param {Matrix2} matrixB Second two-by-two matrix.
 * @returns {Matrix2} Two-by-two matrix.
 */
function subtract(matrixA: Matrix2, matrixB: Matrix2): Matrix2;
/**
 * Subtracts two given matrices.
 * @param {Matrix3} matrixA First three-by-three matrix.
 * @param {Matrix3} matrixB Second three-by-three matrix.
 * @returns {Matrix3} Three-by-three matrix.
 */
function subtract(matrixA: Matrix3, matrixB: Matrix3): Matrix3;
/**
 * Subtracts two given matrices.
 * @param {Matrix4} matrixA First four-by-four matrix.
 * @param {Matrix4} matrixB Second four-by-four matrix.
 * @returns {Matrix4} Four-by-four matrix.
 */
function subtract(matrixA: Matrix4, matrixB: Matrix4): Matrix4;
function subtract(matrixA: any, matrixB: any): any {
  const arrayA = matrixA.toArray();
  const arrayB = matrixB.toArray();
  const arrayC = arrayA.map((a: number, i: number) => {
    const b = arrayB[i];

    return a - b;
  });
  if (matrixA instanceof Matrix2) {
    return new Matrix2(...arrayC);
  } else if (matrixA instanceof Matrix3) {
    return new Matrix3(...arrayC);
  } else if (matrixA instanceof Matrix4) {
    return new Matrix4(...arrayC);
  }
}

export { add, multiply, subtract };
