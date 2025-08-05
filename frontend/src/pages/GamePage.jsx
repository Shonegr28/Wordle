import React, { useEffect, useState } from 'react';
import '../css/gameStyle.css';

const wordLength = 5;

const GamePage = () => {
  const [solution, setSolution] = useState('');
  const [guesses, setGuesses] = useState(Array(6).fill(null)); // 6 guesses
  const [currentGuess, setCurrentGuess] = useState('');
  const [isGameOver, setIsGameOver] = useState(false);

  // Handle key typing logic
  useEffect(() => {
    const handleType = (event) => {
      if (isGameOver) return;

      if (event.key === 'Enter') {
        if (currentGuess.length !== 5) return;

        const newGuesses = [...guesses];
        const nextEmptyIndex = guesses.findIndex(val => val === null);
        newGuesses[nextEmptyIndex] = currentGuess;
        setGuesses(newGuesses);

        if (currentGuess === solution) {
          setIsGameOver(true);
        }

        setCurrentGuess('');
        return;
      }

      if (event.key === 'Backspace') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (/^[a-zA-Z]$/.test(event.key) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + event.key.toLowerCase());
      }
    };

    window.addEventListener('keydown', handleType);
    return () => window.removeEventListener('keydown', handleType);
  }, [currentGuess, guesses, isGameOver, solution]);

  // Fetch solution word from backend
  useEffect(() => {
    fetch('http://localhost:3001/api/word')
      .then((res) => res.json())
      .then((data) => {
        setSolution(data.word.toLowerCase());
      })
      .catch((err) => {
        console.error('Error fetching word:', err);
      });
  }, []);

  return (
    <div className='board'>
      {guesses.map((guess, i) => {
        const isCurrentGuess = i === guesses.findIndex(val => val === null);
        return (
          <Line
            key={i}
            guess={isCurrentGuess ? currentGuess : guess ?? ''}
            isFinal={!isCurrentGuess && guess != null}
            solution={solution}
          />
          
        );
      })}
    </div>
  );
};

// Line component
function Line({ guess, isFinal, solution }) {
  const tiles = [];

  for (let i = 0; i < wordLength; i++) {
    const char = guess[i] ?? '';
    let className = 'tile ';

    if (isFinal) {
      if (char === solution[i]) {
        className += 'correct';
      } else if (solution.includes(char)) {
        className += 'close';
      } else {
        className += 'incorrect';
      }
    }

    tiles.push(
      <div key={i} className={className}>
        {char}
      </div>
    );
  }

  return <div className='line'>{tiles}</div>;
}

export default GamePage;
