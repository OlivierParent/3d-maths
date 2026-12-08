import { Matrix4 } from "./Matrix4";

export class Identity4 extends Matrix4 {
  /**
   * Constructs a four-dimensional identity matrix.
   */
  constructor() {
    super(
      ...[1, 0, 0, 0], //
      ...[0, 1, 0, 0],
      ...[0, 0, 1, 0],
      ...[0, 0, 0, 1],
    );
  }
}
