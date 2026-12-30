import createShip from "./ship";

function createGameboardCell() {
    let shipIndex = undefined;
    let hasBeenAttacked = false;

    function getShipIndex() {
        return shipIndex;
    }

    function setShipIndex(newIndex) {
        shipIndex = newIndex;
    }

    function getHasBeenAttacked() {
        return hasBeenAttacked;
    }

    function setHasBeenAttacked() {
        hasBeenAttacked = true;
    }

    return {
        getShipIndex,
        setShipIndex,
        getHasBeenAttacked,
        setHasBeenAttacked,
    };
}

function createGameboard() {
    const BOARD_SIZE = 10;
    const gameboard = [];
    for (let i = 0; i < BOARD_SIZE; i++) {
        gameboard.push([]);
        for (let j = 0; j < BOARD_SIZE; j++) {
            gameboard[i].push(createGameboardCell());
        }
    }
    const ships = [];
    const missedAttacks = new Set();

    function placeShip(length, x, y, isHorizontal) {
        if (!canPlaceShip(length, x, y, isHorizontal)) {
            throw new Error("Cannot place ship there");
        }

        const newShip = createShip(length);
        updateGameboardWithShip(length, x, y, isHorizontal, ships.length);
        ships.push(newShip);
    }

    function canPlaceShip(length, x, y, isHorizontal) {
        if (!isInBounds(x, y)) {
            return false;
        }

        if (isHorizontal) {
            if (x + length > BOARD_SIZE) {
                return false;
            }

            for (let i = 0; i < length; i++) {
                if (gameboard[x + i][y].getShipIndex() !== undefined) {
                    return false;
                }
            }
        } else {
            if (y + length > BOARD_SIZE) {
                return false;
            }

            for (let i = 0; i < length; i++) {
                if (gameboard[x][y + i].getShipIndex() !== undefined) {
                    return false;
                }
            }
        }

        return true;
    }

    function updateGameboardWithShip(length, x, y, isHorizontal, shipIndex) {
        for (let i = 0; i < length; i++) {
            if (isHorizontal) {
                gameboard[x + i][y].setShipIndex(shipIndex);
            } else {
                gameboard[x][y + i].setShipIndex(shipIndex);
            }
        }
    }

    function receiveAttack(x, y) {
        if (!isInBounds(x, y)) {
            throw new Error("Cannot attack there - out of bounds");
        }

        const attackedCell = gameboard[x][y];
        const attackedShipIndex = attackedCell.getShipIndex();

        if (attackedCell.getHasBeenAttacked()) {
            throw new Error("Cannot attack there - already been attacked");
        }

        const hasHitShip = attackedShipIndex !== undefined;
        attackedCell.setHasBeenAttacked();

        if (hasHitShip) {
            ships[attackedShipIndex].hit();
        } else {
            missedAttacks.add(`${x},${y}`);
        }
    }

    function isInBounds(x, y) {
        if (!(Number.isInteger(x) && Number.isInteger(y))) {
            throw new Error("Coordinates must be integers");
        }

        return x >= 0 && y >= 0 && x < BOARD_SIZE && y < BOARD_SIZE;
    }

    function areAllShipsSunk() {
        if (ships.length === 0) {
            return false;
        }

        for (const ship of ships) {
            if (!ship.isSunk()) {
                return false;
            }
        }

        return true;
    }

    function getCell(x, y) {
        if (!isInBounds(x, y)) {
            throw new Error("Cell out of bounds");
        }

        return {
            hasShip: gameboard[x][y].getShipIndex() !== undefined,
            isAttacked: gameboard[x][y].getHasBeenAttacked(),
        };
    }

    function getMissedAttacks() {
        return new Set(missedAttacks);
    }

    return {
        placeShip,
        canPlaceShip,
        receiveAttack,
        areAllShipsSunk,
        getCell,
        getMissedAttacks,
    };
}

export default createGameboard;
