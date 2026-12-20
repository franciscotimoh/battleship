function createShip(shipLength) {
    if (!Number.isInteger(shipLength) || shipLength < 1) {
        throw new Error("Ship length must be a positive integer");
    }

    const length = shipLength;
    let hits = 0;

    function getLength() {
        return length;
    }

    function hit() {
        hits++;
    }

    function getHits() {
        return hits;
    }

    function isSunk() {
        return hits >= length;
    }

    return {
        getLength,
        hit,
        getHits,
        isSunk,
    };
}

export default createShip;
