import { createDeck, shuffle } from "../utils/deck.js";

export function createPlayer(name = "AI") {
  return {
    name: name,
    hand: [],
    won_pile: [],
  };
}

export function initGame() {
  const player1 = createPlayer("yair");
  const player2 = createPlayer();

  let newDeck = createDeck();

  let newDeck1 = shuffle(newDeck);

  player1.hand = newDeck1.slice(0, 26);
  player2.hand = newDeck1.slice(26);

  return {
    player1: player1,
    player2: player2,
  };
}

export function playRound(player_1, player_2) {
  let play1 = player_1.hand;
  let play2 = player_2.hand;
  let card1 = play1.pop();
  console.log(card1);

  let card2 = play2.pop();
  console.log(card2);

  if (card1.value < card2.value) {
    player_2.won_pile.push(card2);
    console.log(`${player_2.name}- Winner this round`);
  } else if (card1.value > card2.value) {
    player_1.won_pile.push(card1);
    console.log(`${player_1.name}- Winner this round`);
  } else {
    console.log("same same :");
  }
}

