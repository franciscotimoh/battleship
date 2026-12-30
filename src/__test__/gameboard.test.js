import createGameboard from "../gameboard";

describe("createGameboard", () => {
    let gameboard;

    beforeEach(() => {
        gameboard = createGameboard();
    });

    describe("canPlaceShip", () => {
        test("returns false for x less than 0", () => {
            expect(gameboard.canPlaceShip(2, -1, 5, true)).toBe(false);
        });

        test("returns false for y less than 0", () => {
            expect(gameboard.canPlaceShip(2, 5, -1, true)).toBe(false);
        });

        test("returns false for x greater than 9", () => {
            expect(gameboard.canPlaceShip(2, 10, 5, true)).toBe(false);
        });

        test("returns false for y greater than 9", () => {
            expect(gameboard.canPlaceShip(2, 5, 10, true)).toBe(false);
        });

        test("returns false for horizontal ship that spans out of bounds", () => {
            expect(gameboard.canPlaceShip(5, 6, 2, true)).toBe(false);
        });

        test("returns false for vertical ship that spans out of bounds", () => {
            expect(gameboard.canPlaceShip(5, 2, 6, false)).toBe(false);
        });

        test("returns true for valid horizontal ship", () => {
            expect(gameboard.canPlaceShip(5, 2, 6, true)).toBe(true);
        });

        test("returns true for valid vertical ship", () => {
            expect(gameboard.canPlaceShip(5, 6, 2, false)).toBe(true);
        });

        test("returns true for horizontal ship near edge", () => {
            expect(gameboard.canPlaceShip(2, 8, 0, true)).toBe(true);
        });

        test("returns true for vertical ship near edge", () => {
            expect(gameboard.canPlaceShip(2, 0, 8, false)).toBe(true);
        });

        test("returns false for placing vertical ship on another ship", () => {
            gameboard.placeShip(5, 0, 0, true);
            expect(gameboard.canPlaceShip(2, 0, 0, false)).toBe(false);
        });

        test("returns false for placing horizontal ship on another ship", () => {
            gameboard.placeShip(5, 0, 0, true);
            expect(gameboard.canPlaceShip(2, 0, 0, true)).toBe(false);
        });
    });

    describe("placeShip", () => {
        test("places horizontal ship on just the gameboard cells", () => {
            gameboard.placeShip(5, 2, 6, true);
            expect(gameboard.getCell(1, 6).hasShip).toBe(false);
            for (let i = 0; i < 5; i++) {
                expect(gameboard.getCell(2 + i, 6).hasShip).toBe(true);
            }
            expect(gameboard.getCell(7, 6).hasShip).toBe(false);
        });

        test("places vertical ship on just the gameboard cells", () => {
            gameboard.placeShip(5, 6, 2, false);
            expect(gameboard.getCell(6, 1).hasShip).toBe(false);
            for (let i = 0; i < 5; i++) {
                expect(gameboard.getCell(6, 2 + i).hasShip).toBe(true);
            }
            expect(gameboard.getCell(6, 7).hasShip).toBe(false);
        });

        test("places multiple ships successfully", () => {
            gameboard.placeShip(2, 0, 0, true);
            for (let i = 0; i < 2; i++) {
                expect(gameboard.getCell(0 + i, 0).hasShip).toBe(true);
            }

            gameboard.placeShip(2, 5, 5, false);
            for (let i = 0; i < 2; i++) {
                expect(gameboard.getCell(5, 5 + i).hasShip).toBe(true);
            }
        });

        test("throws error for invalid coordinates", () => {
            expect(() => gameboard.placeShip(5, 6, 6, true)).toThrow();
        });

        test("throws error for non-integer coordinates", () => {
            expect(() => gameboard.placeShip(5, 0, 1.5, true)).toThrow(
                "Coordinates must be integers",
            );
        });
    });

    describe("receiveAttack", () => {
        test("sets cell as attacked for cell without a ship", () => {
            expect(gameboard.getCell(5, 5).isAttacked).toBe(false);
            gameboard.receiveAttack(5, 5);
            expect(gameboard.getCell(5, 5).hasShip).toBe(false);
            expect(gameboard.getMissedAttacks().has("5,5")).toBe(true);
            expect(gameboard.getCell(5, 5).isAttacked).toBe(true);
        });

        test("sets cell as attacked for cell with a ship", () => {
            expect(gameboard.getCell(5, 5).isAttacked).toBe(false);
            gameboard.placeShip(3, 5, 5, true);
            gameboard.receiveAttack(5, 5);
            expect(gameboard.getCell(5, 5).hasShip).toBe(true);
            expect(gameboard.getMissedAttacks().has("5,5")).toBe(false);
            expect(gameboard.getCell(5, 5).isAttacked).toBe(true);
        });

        test("throws error for attacking out of bounds", () => {
            expect(() => gameboard.receiveAttack(10, 10)).toThrow(
                "Cannot attack there - out of bounds",
            );
        });

        test("throws error for attacking a cell already attacked", () => {
            gameboard.receiveAttack(5, 5);
            expect(() => gameboard.receiveAttack(5, 5)).toThrow(
                "Cannot attack there - already been attacked",
            );
        });

        test("throws error for non-integer coordinates", () => {
            expect(() => gameboard.receiveAttack(0, 1.5)).toThrow(
                "Coordinates must be integers",
            );
        });
    });

    describe("areAllShipsSunk", () => {
        test("returns false when called with no ships on board", () => {
            expect(gameboard.areAllShipsSunk()).toBe(false);
        });

        test("returns false when called with one ship not sunken", () => {
            gameboard.placeShip(3, 5, 5, true);
            expect(gameboard.areAllShipsSunk()).toBe(false);
        });

        test("returns true when called with one ship that's sunken", () => {
            gameboard.placeShip(2, 5, 5, true);
            gameboard.receiveAttack(5, 5);
            gameboard.receiveAttack(6, 5);
            expect(gameboard.areAllShipsSunk()).toBe(true);
        });

        test("returns false when there's two ships and one's not sunken", () => {
            gameboard.placeShip(2, 0, 0, true);
            gameboard.placeShip(2, 5, 5, true);
            gameboard.receiveAttack(5, 5);
            gameboard.receiveAttack(6, 5);
            expect(gameboard.areAllShipsSunk()).toBe(false);
        });

        test("returns true when multiple ships are all sunken", () => {
            gameboard.placeShip(2, 0, 0, false);
            gameboard.placeShip(3, 5, 5, true);
            for (let i = 0; i < 2; i++) {
                gameboard.receiveAttack(0, i);
            }

            for (let i = 0; i < 3; i++) {
                gameboard.receiveAttack(5 + i, 5);
            }

            expect(gameboard.areAllShipsSunk()).toBe(true);
        });
    });

    describe("getCell", () => {
        test("throws for out-of-bounds coordinates", () => {
            expect(() => gameboard.getCell(13, 13)).toThrow(
                "Cell out of bounds",
            );
        });

        test("throws for non-integer coordinates", () => {
            expect(() => gameboard.getCell(1.4, 2.4)).toThrow(
                "Coordinates must be integers",
            );
        });
    });
});
