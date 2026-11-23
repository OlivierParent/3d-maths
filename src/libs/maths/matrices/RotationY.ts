import { Matrix4 } from "./Matrix4";

export class RotationY extends Matrix4 {
  /**
   * Constructs an Euler rotation matrix for rotation around the axis y.
   * @param {number} angle_β Angle beta (in radians) around the axis y.
   */
  constructor(angle_β: number = 0) {
    const cosine = Math.cos(angle_β);
    const sine = Math.sin(angle_β);
    // Added 0 to -sine to avoid -0 (negative zero).
    super(
      ...[cosine, 0, sine, 0], //
      ...[0, 1, 0, 0],
      ...[-sine + 0, 0, cosine, 0],
      ...[0, 0, 0, 1],
    );
  }

  /**
   * Sets an Euler rotation matrix for rotation around the axis y.
   * @param {number} angle_β Angle beta (in radians) around the axis y.
   */
  public set(angle_β: number = 0) {
    const cosine = Math.cos(angle_β);
    const sine = Math.sin(angle_β);
    // Added 0 to -sine to avoid -0 (negative zero).
    super.set(
      ...[cosine, 0, sine, 0], //
      ...[0, 1, 0, 0],
      ...[-sine + 0, 0, cosine, 0],
      ...[0, 0, 0, 1],
    );
  }
}
