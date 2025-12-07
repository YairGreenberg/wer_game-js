const values = {
  "2": 2,
  "3": 3,
  "4": 4,
  "5": 5,
  "6": 6,
  "7": 7,
  "8": 8,
  "9": 9,
  "10": 10,
  "J": 11,
  "G": 12,
  "K": 13,
  "A": 14,
};
const suites = ['H','C','S','D']

export function createCard(rank, suite) {
  let courentVal = values[rank];
  return {
    rank: rank,
    suite: suite,
    value: courentVal,
  };
}

export function compareCards(card1, card2) {
  if (card1.value === card2.value) {
    return `WAR`;
  } else if (card1.value > card2.value) {
    return card1;
  } else {
    return card2;
  }
}


export function createDeck()
{
    const cards =['2','3','4','5','6','7','8','9','10','A','J','G','K']
    let listCards = []
    for(let i =0; i<suites.length;i++){
        for(let j=0; j < cards.length; j++){
            let courentCard = createCard(cards[j],suites[i])
            listCards.push(courentCard)

        }
    }
    return listCards;

}




export function shuffle(listCards)
{
    let i = 0 ;
    while(i < 1000){
            
        let index1 = Math.floor((Math.random()*52));
        let index2 = Math.floor((Math.random()*52));
        if(index1===index2){
            // console.log("pick again.");
            continue;
            
        }
        
        let temp = listCards[index1];
        listCards[index1] = listCards[index2];
        listCards[index2] = temp;
        i++;
        

        

    }
    return listCards;
    
  
}




