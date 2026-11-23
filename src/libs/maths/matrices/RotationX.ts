import { Matrix4 } from "./Matrix4";

export class RotationX extends Matrix4 {
  /**
   * Constructs an Euler rotation matrix for rotation around the axis x.
   * @param {number} angle_γ Angle gamma (in radians) around the axis x.
   */
  constructor(angle_γ: number = 0) {
    const cosine = Math.cos(angle_γ);
    const sine = Math.sin(angle_γ);
    // Added 0 to -sine to avoid -0 (negative zero).
    super(
      ...[1, 0, 0, 0], //
      ...[0, cosine, -sine + 0, 0],
      ...[0, sine, cosine, 0],
      ...[0, 0, 0, 1],
    );
  }

  /**
   * Sets an Euler rotation matrix for rotation around the axis x.
   * @param {number} angle_γ Angle gamma (in radians) around the axis x.
   */
  public set(angle_γ: number = 0) {
    const cosine = Math.cos(angle_γ);
    const sine = Math.sin(angle_γ);
    // Added 0 to -sine to avoid -0 (negative zero).
    super.set(
      ...[1, 0, 0, 0], //
      ...[0, cosine, -sine + 0, 0],
      ...[0, sine, cosine, 0],
      ...[0, 0, 0, 1],
    );
  }
}
