import createShip from "../ship";

describe("createShip", () => {
    let ship;

    beforeEach(() => {
        ship = createShip(5);
    });

    test("initializes as not sunk given length", () => {
        expect(ship.isSunk()).toBe(false);
    });

    test("doesn't sink when hit less than length number of times", () => {
        for (let i = 0; i < 3; i++) {
            ship.hit();
        }

        expect(ship.isSunk()).toBe(false);
    });

    test("sinks when hit length number of times", () => {
        for (let i = 0; i < 5; i++) {
            ship.hit();
        }

        expect(ship.isSunk()).toBe(true);
    });

    test("stays sunk when hit more than length number of times", () => {
        for (let i = 0; i < 7; i++) {
            ship.hit();
        }

        expect(ship.isSunk()).toBe(true);
    });

    test("throws when invalid length is given", () => {
        expect(() => createShip("one")).toThrow(
            "Ship length must be a positive integer",
        );
        expect(() => createShip(0)).toThrow(
            "Ship length must be a positive integer",
        );
    });

    test("doesn't sink for length - 1 hits", () => {
        for (let i = 0; i < ship.length - 1; i++) {
            ship.hit();
        }

        expect(ship.isSunk()).toBe(false);
    });

    test("can return number of hits with getHits", () => {
        ship.hit();
        expect(ship.getHits()).toBe(1);
        ship.hit();
        ship.hit();
        expect(ship.getHits()).toBe(3);
    });

    test("can return length of ship", () => {
        expect(ship.getLength()).toBe(5);
    });
});
