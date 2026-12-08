export abstract class Vector {
  protected _x: number;
  protected _y: number;

  /**
   * Constructs a two-dimensional vector.
   * @param {number} x
   * @param {number} y
   */
  constructor(x: number = 0, y: number = 0) {
    this._x = x;
    this._y = y;
  }

  /**
   * Converts vector to any array of numbers.
   * @returns {number[]}
   */
  abstract toArray(): number[];

  /**
   * Converts vector to an object.
   * @returns {object}
   */
  abstract toObject(): object;
}
