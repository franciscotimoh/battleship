import createPlayer from "../player";

describe("createPlayer", () => {
    let realPlayer, computerPlayer, realPlayerBoard, computerPlayerBoard;

    beforeEach(() => {
        realPlayer = createPlayer("real");
        computerPlayer = createPlayer("computer");
        realPlayerBoard = realPlayer.getPlayerBoard();
        computerPlayerBoard = computerPlayer.getPlayerBoard();
    });

    test("can report the type it was created with", () => {
        expect(realPlayer.getPlayerType()).toBe("real");
        expect(computerPlayer.getPlayerType()).toBe("computer");
    });

    test("creates a working gameboard", () => {
        computerPlayerBoard.placeShip(5, 2, 6, true);
        expect(computerPlayerBoard.getCell(2, 6).hasShip).toBe(true);
    });

    test("creates independent boards for two players", () => {
        realPlayerBoard.placeShip(5, 2, 6, true);
        computerPlayerBoard.receiveAttack(6, 6);
        expect(realPlayerBoard.getCell(6, 6).isAttacked).toBe(false);
        expect(computerPlayerBoard.getCell(6, 6).hasShip).toBe(false);
    });

    test("throws for invalid player type", () => {
        expect(() => createPlayer("invalid")).toThrow();
    });
});
