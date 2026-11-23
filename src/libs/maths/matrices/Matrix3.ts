import { Matrix } from "./Matrix";

export class Matrix3 extends Matrix {
  /**
   * Constructs a three-by-three matrix.
   * @param {number} r0c0 Row 0, column 0.
   * @param {number} r0c1 Row 0, column 1.
   * @param {number} r0c2 Row 0, column 2.
   * @param {number} r1c0 Row 1, column 0.
   * @param {number} r1c1 Row 1, column 1.
   * @param {number} r1c2 Row 1, column 2.
   * @param {number} r2c0 Row 2, column 0.
   * @param {number} r2c1 Row 2, column 1.
   * @param {number} r2c2 Row 2, column 2.
   */
  constructor(
    r0c0: number = 0,
    r0c1: number = 0,
    r0c2: number = 0,
    r1c0: number = 0,
    r1c1: number = 0,
    r1c2: number = 0,
    r2c0: number = 0,
    r2c1: number = 0,
    r2c2: number = 0,
  ) {
    const n = 3;
    super(n, n);
    this._elements[0] = r0c0;
    this._elements[1] = r0c1;
    this._elements[2] = r0c2;
    this._elements[3] = r1c0;
    this._elements[4] = r1c1;
    this._elements[5] = r1c2;
    this._elements[6] = r2c0;
    this._elements[7] = r2c1;
    this._elements[8] = r2c2;
  }

  /**
   * Sets all matrix elements.
   * @param {number} r0c0 Row 0, column 0.
   * @param {number} r0c1 Row 0, column 1.
   * @param {number} r0c2 Row 0, column 2.
   * @param {number} r1c0 Row 1, column 0.
   * @param {number} r1c1 Row 1, column 1.
   * @param {number} r1c2 Row 1, column 2.
   * @param {number} r2c0 Row 2, column 0.
   * @param {number} r2c1 Row 2, column 1.
   * @param {number} r2c2 Row 2, column 2.
   * @returns {void}
   */
  public set(
    r0c0: number = 0,
    r0c1: number = 0,
    r0c2: number = 0,
    r1c0: number = 0,
    r1c1: number = 0,
    r1c2: number = 0,
    r2c0: number = 0,
    r2c1: number = 0,
    r2c2: number = 0,
  ): void {
    this._elements[0] = r0c0;
    this._elements[1] = r0c1;
    this._elements[2] = r0c2;
    this._elements[3] = r1c0;
    this._elements[4] = r1c1;
    this._elements[5] = r1c2;
    this._elements[6] = r2c0;
    this._elements[7] = r2c1;
    this._elements[8] = r2c2;
  }
}
