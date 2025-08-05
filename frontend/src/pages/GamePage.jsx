import React, { useEffect, useState } from 'react';
import '../css/gameStyle.css';

const wordLength=5;

const GamePage = () => {
  const [solution, setsolution] = useState('');
  const [guesses, setGuesses]= useState(Array(6).fill(null)); // 6 guesses and intial guess is null because we have not made any guess
  const [currentGuess, setCurrentGuess]= useState('');
  
  useEffect(() => {
    const handleType = (event) =>{
        setCurrentGuess(oldGuess => oldGuess + event.key)

    };
    window.addEventListener('keydown', handleType);

    return () => window.removeEventListener('keydown', handleType);
  }, []);


  // Fetch random word
  useEffect(() => {
    fetch('http://localhost:3001/api/word')
      .then((res) => res.json())
      .then((data) => {
        setsolution(data.word); // set the random word
      })
      .catch((err) => {
        console.error('Error fetching word:', err);
      });
  }, []);

  // Check backend status

  return (
    <div className='board'>
      {guesses.map((guess, i) => {
        const isCurrentGuess = i === guesses.findIndex(val => val === null)
        return <Line guess={ isCurrentGuess ? currentGuess : guess ?? ''}/>;

          
        })}
        

      
    </div>
  );
};
function Line({guess}){
    const tiles = [];
    for(let i =0; i<wordLength; i++){
      const char = guess[i];
      tiles.push(<div key={i} className='tile'>{char}</div>)
    }
    return <div className='line'>
      {tiles}</div>
  
}

export default GamePage;