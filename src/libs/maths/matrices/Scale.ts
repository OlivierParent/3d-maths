import { Matrix4 } from "./Matrix4";

export class Scale extends Matrix4 {
  /**
   * Constructs a scale matrix.
   * @param {number} scale_x Scale along the axis x.
   * @param {number} scale_y Scale along the axis y.
   * @param {number} scale_z Scale along the axis z.
   */
  constructor(scale_x: number = 1, scale_y: number = 1, scale_z: number = 1) {
    super(
      ...[scale_x, 0, 0, 0], //
      ...[0, scale_y, 0, 0],
      ...[0, 0, scale_z, 0],
      ...[0, 0, 0, 1],
    );
  }

  /**
   * Sets a scale matrix.
   * @param {number} scale_x Scale along the axis x.
   * @param {number} scale_y Scale along the axis y.
   * @param {number} scale_z Scale along the axis z.
   */
  public set(scale_x: number = 1, scale_y: number = 1, scale_z: number = 1) {
    super.set(
      ...[scale_x, 0, 0, 0], //
      ...[0, scale_y, 0, 0],
      ...[0, 0, scale_z, 0],
      ...[0, 0, 0, 1],
    );
  }

  /**
   * Sets a uniform scale matrix.
   * @param {number} scale Scale along the axes.
   */
  public setUniform(scale: number = 1) {
    super.set(
      ...[scale, 0, 0, 0], //
      ...[0, scale, 0, 0],
      ...[0, 0, scale, 0],
      ...[0, 0, 0, 1],
    );
  }
}
