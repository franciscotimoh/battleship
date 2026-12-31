import createGameboard from "./gameboard";
function createPlayer(type) {
    if (type !== "real" && type !== "computer") {
        throw new Error("Invalid player type - must be 'real' or 'computer'.");
    }

    const playerType = type;
    const gameboard = createGameboard();

    function getPlayerType() {
        return playerType;
    }

    function getPlayerBoard() {
        return gameboard;
    }

    return { getPlayerType, getPlayerBoard };
}

export default createPlayer;
