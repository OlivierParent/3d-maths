import { Matrix2 } from "./Matrix2";

export class Identity2 extends Matrix2 {
  /**
   * Constructs a two-dimensional identity matrix.
   */
  constructor() {
    super(
      ...[1, 0], //
      ...[0, 1],
    );
  }
}
