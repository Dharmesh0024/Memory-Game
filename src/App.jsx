import Gameheader from "./components/Gameheader";
import Card from "./components/Card";
import { useEffect, useState } from "react";

const cardValues = [
  "🍎",
  "🍌",
  "🍒",
  "🍇",
  "🍊",
  "🍉",
  "🍓",
  "🍍",
  "🍎",
  "🍌",
  "🍒",
  "🍇",
  "🍊",
  "🍉",
  "🍓",
  "🍍",
];

function App() {

  const [cards, setCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [moves, setMoves] = useState(0)
  const [score, setScore] = useState(0)
  const [gameState, setGameState] = useState('start') // 'start', 'playing', 'won'

  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  const initializeGame = () => {
    // SHUFFLE THE CARDS
    const shuffledValues = shuffleArray(cardValues);
    const finalCards = shuffledValues.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false
    }))
    setCards(finalCards)
    setFlippedCards([])
    setMoves(0)
    setScore(0)
    setGameState('playing')
  }

  const handleCardClick = (card) => {
    // Dont allow to click on already matched card or if 2 cards are already flipped
    if (gameState !== 'playing' || card.isMatched || card.isFlipped || flippedCards.length === 2) return;

    // Flip the clicked card
    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true }
      }
      return c;
    });
    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    //Check for the match if two cards are flipped
    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      const [firstCardId, secondCardId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstCardId);
      const secondCard = card; // The current card is the second one

      if (firstCard.value === secondCard.value) {
        // Matched
        setScore(prev => prev + 1);
        const updatedCards = newCards.map(c => {
          if (c.id === firstCardId || c.id === secondCardId) {
            return { ...c, isMatched: true };
          }
          return c;
        });
        setCards(updatedCards);
        setFlippedCards([]);

        // Check for Win
        if (updatedCards.every(c => c.isMatched)) {
          setTimeout(() => setGameState('won'), 500);
        }
      }
      else {
        // Not matched, flip back after delay
        setTimeout(() => {
          setCards(prevCards => prevCards.map(c => {
            if (c.id === firstCardId || c.id === secondCardId) {
              return { ...c, isFlipped: false };
            }
            return c;
          }));
          setFlippedCards([]);
        }, 1000);
      }
    }
  }

  return (
    <>
      <div className="app">
        {gameState === 'start' && (
          <div className="overlay start-screen">
            <h1 className="title">Memory Game</h1>
            <p className="subtitle">Flip the cards and find the pairs!</p>
            <button className="play-btn" onClick={initializeGame}>Play Now 🎮</button>
          </div>
        )}

        {gameState === 'won' && (
          <div className="overlay won-screen">
            <h1 className="title">You Won! 🎉</h1>
            <p className="subtitle">Moves: {moves} | Score: {score}</p>
            <button className="play-btn" onClick={initializeGame}>Play Again 🔄</button>
          </div>
        )}

        <Gameheader score={score} moves={moves} />

        <div className={`cards-grid ${gameState !== 'playing' ? 'blurred' : ''}`}>
          {cards.length > 0 ? cards.map((card) => (
            <Card key={card.id} card={card} onClick={handleCardClick} />
          )) : (
            // Placeholder for initial render or start screen background
            cardValues.map((_, i) => <div key={i} className="card-placeholder"></div>)
          )}
        </div>
      </div>
    </>
  )
}

export default App
