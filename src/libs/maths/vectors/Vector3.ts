import { Vector } from "./Vector";

interface Vector3Object {
  x: number;
  y: number;
  z: number;
}

export class Vector3 extends Vector {
  protected _z: number = 0;

  /**
   * Constructs a three-dimensional vector.
   * @param {number} x
   * @param {number} y
   * @param {number} z
   */
  constructor(x: number = 0, y: number = 0, z: number = 0) {
    super(x, y);
    this._z = z;
  }

  /**
   * Converts vector to a three-dimensional array.
   * @returns {[number, number, number]} Three-dimensional array.
   */
  toArray(): [number, number, number] {
    return [this._x, this._y, this._z];
  }

  /**
   * Converts vector to an object.
   * @returns {Vector3Object}
   */
  toObject(): Vector3Object {
    return {
      x: this._x,
      y: this._y,
      z: this._z,
    };
  }
}
