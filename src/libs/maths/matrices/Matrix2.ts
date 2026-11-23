import { Matrix } from "./Matrix";

export class Matrix2 extends Matrix {
  /**
   * Constructs a two-by-two matrix.
   * @param {number} r0c0 Row 0, column 0.
   * @param {number} r0c1 Row 0, column 1.
   * @param {number} r1c0 Row 1, column 0.
   * @param {number} r1c1 Row 1, column 1.
   */
  constructor(
    r0c0: number = 0,
    r0c1: number = 0,
    r1c0: number = 0,
    r1c1: number = 0,
  ) {
    const n = 2;
    super(n, n);
    this._elements[0] = r0c0;
    this._elements[1] = r0c1;
    this._elements[2] = r1c0;
    this._elements[3] = r1c1;
  }

  /**
   * Sets all matrix elements.
   * @param {number} r0c0 Row 0, column 0.
   * @param {number} r0c1 Row 0, column 1.
   * @param {number} r1c0 Row 1, column 0.
   * @param {number} r1c1 Row 1, column 1.
   * @returns {void}
   */
  public set(
    r0c0: number = 0,
    r0c1: number = 0,
    r1c0: number = 0,
    r1c1: number = 0,
  ): void {
    this._elements[0] = r0c0;
    this._elements[1] = r0c1;
    this._elements[2] = r1c0;
    this._elements[3] = r1c1;
  }
}
