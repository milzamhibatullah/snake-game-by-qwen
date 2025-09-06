// Position class to represent coordinates
export class Position {
  constructor(public x: number, public y: number) {}

  // Check if two positions are equal
  equals(other: Position): boolean {
    return this.x === other.x && this.y === other.y;
  }

  // Create a new position with the same coordinates
  clone(): Position {
    return new Position(this.x, this.y);
  }
}