import { initGame, playRound } from "./game_logic/game.js";

function main() {
  const players = initGame();
  console.log(players.player1.hand);
  console.log(players.player2.hand);

  while (players.player1.hand.length > 0 || players.player2.hand.length > 0) {
    playRound(players.player1, players.player2);
  }
  if (players.player1.won_pile.length > players.player2.won_pile.length) {
    console.log(`${players.player1.name} WINER`);
  } else if (
    players.player1.won_pile.length < players.player2.won_pile.length
  ) {
    console.log(`${players.player2.name} WINER`);
  } else {
    console.log("=============WER==========");
  }
}
main();
