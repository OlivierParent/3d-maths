import { Matrix3 } from "./Matrix3";

export class Identity3 extends Matrix3 {
  /**
   * Constructs a three-dimensional identity matrix.
   */
  constructor() {
    super(
      ...[1, 0, 0], //
      ...[0, 1, 0],
      ...[0, 0, 1],
    );
  }
}
