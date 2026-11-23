import { Vector } from "./Vector";

interface Vector3Object {
  x: number;
  y: number;
  z: number;
}

interface Vector4Object {
  x: number;
  y: number;
  z: number;
  w: number;
}

export class Vector4 extends Vector {
  protected _z: number = 0;
  protected _w: number = 0;

  /**
   * Constructs a four-dimensional vector.
   * @param {number} x
   * @param {number} y
   * @param {number} z
   * @param {number} w
   */
  constructor(x: number = 0, y: number = 0, z: number = 0, w: number = 0) {
    super(x, y);
    this._z = z;
    this._w = w;
  }

  /**
   * Converts vector to a four-dimensional array.
   * @returns {[number, number, number, number]} Four-dimensional array.
   */
  toArray(): [number, number, number, number] {
    return [this._x, this._y, this._z, this._w];
  }

  /**
   * Converts vector to a three-dimensional array.
   * @returns {[number, number, number]} Three-dimensional array.
   */
  toArray3(): [number, number, number] {
    return [this._x, this._y, this._z];
  }

  /**
   * Converts vector to an object.
   * @returns {Vector4Object}
   */
  toObject(): Vector4Object {
    return {
      x: this._x,
      y: this._y,
      z: this._z,
      w: this._w,
    };
  }

  /**
   * Converts vector to a three-dimensional object.
   * @returns {Vector3Object}
   */
  toObject3(): Vector3Object {
    return {
      x: this._x,
      y: this._y,
      z: this._z,
    };
  }
}
