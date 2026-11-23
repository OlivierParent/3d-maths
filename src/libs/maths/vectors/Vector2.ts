import { Vector } from "./Vector";

interface Vector2Object {
  x: number;
  y: number;
}

export class Vector2 extends Vector {
  /**
   * Constructs a two-dimensional vector.
   * @param {number} x
   * @param {number} y
   */
  constructor(x: number = 0, y: number = 0) {
    super(x, y);
  }

  /**
   * Converts vector to a two-dimensional array.
   * @returns {[number, number]} Two-dimensional array.
   */
  toArray(): [number, number] {
    return [this._x, this._y];
  }

  /**
   * Converts vector to an object.
   * @returns {Vector3Object}
   */
  toObject(): Vector2Object {
    return {
      x: this._x,
      y: this._y,
    };
  }
}
