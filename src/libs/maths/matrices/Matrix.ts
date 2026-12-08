export abstract class Matrix {
  protected _columns: number;
  protected _elements: number[];
  protected _rows: number;

  /**
   * Constructs a two-by-two matrix.
   * @param {number} rows Number of rows.
   * @param {number} columns Number of columns.
   */
  constructor(rows: number = 2, columns: number = 0) {
    this._rows = rows;
    this._columns = columns;
    this._elements = new Array(this._rows * this._columns).fill(0);
  }

  public get columns(): number {
    return this._columns;
  }

  public get rows(): number {
    return this._rows;
  }

  /**
   * Returns the matrix as a flat array of numbers.
   * @returns {number[]}
   */
  public toArray(): number[] {
    return this._elements;
  }

  /**
   * Returns the matrix as an array of numbers in rows and columns.
   * @returns {number[][]}
   */
  public toArrayNested(): number[][] {
    const array = new Array(this._rows);
    for (let i = 0; i < this._rows; i++) {
      array[i] = new Array(this._columns);
      for (let j = 0; j < this._columns; j++) {
        array[i][j] = this._elements[i * this._rows + j];
      }
    }
    return array;
  }
}
