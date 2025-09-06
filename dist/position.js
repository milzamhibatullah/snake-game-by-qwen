// Position class to represent coordinates
export class Position {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    // Check if two positions are equal
    equals(other) {
        return this.x === other.x && this.y === other.y;
    }
    // Create a new position with the same coordinates
    clone() {
        return new Position(this.x, this.y);
    }
}
