import { Matrix4 } from "./Matrix4";

export class Translation extends Matrix4 {
  /**
   * Constructs a translation matrix.
   * @param {number} translate_x Translate along the axis x.
   * @param {number} translate_y Translate along the axis y.
   * @param {number} translate_z Translate along the axis z.
   */
  constructor(
    translate_x: number = 0,
    translate_y: number = 0,
    translate_z: number = 0,
  ) {
    super(
      ...[1, 0, 0, translate_x], //
      ...[0, 1, 0, translate_y],
      ...[0, 0, 1, translate_z],
      ...[0, 0, 0, 1],
    );
  }

  /**
   * Sets a translation matrix.
   * @param {number} translate_x Translate along the axis x.
   * @param {number} translate_y Translate along the axis y.
   * @param {number} translate_z Translate along the axis z.
   */
  public set(
    translate_x: number = 0,
    translate_y: number = 0,
    translate_z: number = 0,
  ) {
    super.set(
      ...[1, 0, 0, translate_x], //
      ...[0, 1, 0, translate_y],
      ...[0, 0, 1, translate_z],
      ...[0, 0, 0, 1],
    );
  }
}
