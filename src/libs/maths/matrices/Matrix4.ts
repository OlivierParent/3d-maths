import { Vector3 } from "../vectors";
import { Matrix } from "./Matrix";

export class Matrix4 extends Matrix {
  /**
   * Constructs a four-by-four matrix.
   * @param {number} r0c0 Row 0, column 0.
   * @param {number} r0c1 Row 0, column 1.
   * @param {number} r0c2 Row 0, column 2.
   * @param {number} r0c3 Row 0, column 3.
   * @param {number} r1c0 Row 1, column 0.
   * @param {number} r1c1 Row 1, column 1.
   * @param {number} r1c2 Row 1, column 2.
   * @param {number} r1c3 Row 1, column 3.
   * @param {number} r2c0 Row 2, column 0.
   * @param {number} r2c1 Row 2, column 1.
   * @param {number} r2c2 Row 2, column 2.
   * @param {number} r2c3 Row 2, column 3.
   * @param {number} r3c0 Row 3, column 0.
   * @param {number} r3c1 Row 3, column 1.
   * @param {number} r3c2 Row 3, column 2.
   * @param {number} r3c3 Row 3, column 3.
   */
  constructor(
    r0c0: number = 0,
    r0c1: number = 0,
    r0c2: number = 0,
    r0c3: number = 0,
    r1c0: number = 0,
    r1c1: number = 0,
    r1c2: number = 0,
    r1c3: number = 0,
    r2c0: number = 0,
    r2c1: number = 0,
    r2c2: number = 0,
    r2c3: number = 0,
    r3c0: number = 0,
    r3c1: number = 0,
    r3c2: number = 0,
    r3c3: number = 0,
  ) {
    const n = 4;
    super(n, n);
    this.set(
      r0c0,
      r0c1,
      r0c2,
      r0c3,
      r1c0,
      r1c1,
      r1c2,
      r1c3,
      r2c0,
      r2c1,
      r2c2,
      r2c3,
      r3c0,
      r3c1,
      r3c2,
      r3c3,
    );
    this._elements[0] = r0c0;
    this._elements[1] = r0c1;
    this._elements[2] = r0c2;
    this._elements[3] = r0c3;
    this._elements[4] = r1c0;
    this._elements[5] = r1c1;
    this._elements[6] = r1c2;
    this._elements[7] = r1c3;
    this._elements[8] = r2c0;
    this._elements[9] = r2c1;
    this._elements[10] = r2c2;
    this._elements[11] = r2c3;
    this._elements[12] = r3c0;
    this._elements[13] = r3c1;
    this._elements[14] = r3c2;
    this._elements[15] = r3c3;
  }

  /**
   * Sets all matrix elements.
   * @param {number} r0c0 Row 0, column 0.
   * @param {number} r0c1 Row 0, column 1.
   * @param {number} r0c2 Row 0, column 2.
   * @param {number} r0c3 Row 0, column 3.
   * @param {number} r1c0 Row 1, column 0.
   * @param {number} r1c1 Row 1, column 1.
   * @param {number} r1c2 Row 1, column 2.
   * @param {number} r1c3 Row 1, column 3.
   * @param {number} r2c0 Row 2, column 0.
   * @param {number} r2c1 Row 2, column 1.
   * @param {number} r2c2 Row 2, column 2.
   * @param {number} r2c3 Row 2, column 3.
   * @param {number} r3c0 Row 3, column 0.
   * @param {number} r3c1 Row 3, column 1.
   * @param {number} r3c2 Row 3, column 2.
   * @param {number} r3c3 Row 3, column 3.
   * @returns {void}
   */
  public set(
    r0c0: number = 0,
    r0c1: number = 0,
    r0c2: number = 0,
    r0c3: number = 0,
    r1c0: number = 0,
    r1c1: number = 0,
    r1c2: number = 0,
    r1c3: number = 0,
    r2c0: number = 0,
    r2c1: number = 0,
    r2c2: number = 0,
    r2c3: number = 0,
    r3c0: number = 0,
    r3c1: number = 0,
    r3c2: number = 0,
    r3c3: number = 0,
  ): void {
    this._elements[0] = r0c0;
    this._elements[1] = r0c1;
    this._elements[2] = r0c2;
    this._elements[3] = r0c3;
    this._elements[4] = r1c0;
    this._elements[5] = r1c1;
    this._elements[6] = r1c2;
    this._elements[7] = r1c3;
    this._elements[8] = r2c0;
    this._elements[9] = r2c1;
    this._elements[10] = r2c2;
    this._elements[11] = r2c3;
    this._elements[12] = r3c0;
    this._elements[13] = r3c1;
    this._elements[14] = r3c2;
    this._elements[15] = r3c3;
  }

  /**
   * Extracts the three-dimensional vector from the four-by-four matrix.
   * @returns {Vector3} Three-dimensional vector.
   */
  public toVector3(): Vector3 {
    return new Vector3(
      this._elements[0], //
      this._elements[4],
      this._elements[8],
    );
  }
}
