import { Matrix4 } from "./Matrix4";

export class RotationZ extends Matrix4 {
  /**
   * Constructs an Euler rotation matrix for rotation around the axis z.
   * @param {number} angle_α Angle alpha (in radians) around the axis z.
   */
  constructor(angle_α: number = 0) {
    const cosine = Math.cos(angle_α);
    const sine = Math.sin(angle_α);
    // Added 0 to -sine to avoid -0 (negative zero).
    super(
      ...[cosine, -sine + 0, 0, 0], //
      ...[sine, cosine, 0, 0],
      ...[0, 0, 1, 0],
      ...[0, 0, 0, 1],
    );
  }

  /**
   * Sets an Euler rotation matrix for rotation around the axis z.
   * @param {number} angle_α Angle alpha (in radians) around the axis z.
   */
  public set(angle_α: number = 0) {
    const cosine = Math.cos(angle_α);
    const sine = Math.sin(angle_α);
    // Added 0 to -sine to avoid -0 (negative zero).
    super.set(
      ...[cosine, -sine + 0, 0, 0], //
      ...[sine, cosine, 0, 0],
      ...[0, 0, 1, 0],
      ...[0, 0, 0, 1],
    );
  }
}
