import { useState, FormEvent } from "react";
import Page from "../components/Page";
import Gallows, { MAX_WRONG_GUESSES } from "./Gallows";
import "./hangman.css";

import words from "./wordlist.json";

const getRandomWord = () => {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex].toUpperCase();
};

function HangMan() {
  const [word, setWord] = useState<string>(getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [wrongGuesses, setWrongGuesses] = useState<number>(0);
  const [inputValue, setInputValue] = useState<string>("");

  const isWin = word.split("").every((letter) => guessedLetters.has(letter));
  const isLoss = wrongGuesses >= MAX_WRONG_GUESSES;
  const isGameOver = isWin || isLoss;

  const handleGuess = (letter: string) => {
    const upperCaseLetter = letter.toUpperCase();
    if (isGameOver || guessedLetters.has(upperCaseLetter)) return;

    setGuessedLetters((prev) => new Set(prev).add(upperCaseLetter));

    if (!word.includes(upperCaseLetter)) {
      setWrongGuesses((prev) => prev + 1);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.match(/^[a-zA-Z]$/)) {
      handleGuess(inputValue);
    }
    setInputValue("");
  };

  const restartGame = () => {
    setWord(getRandomWord());
    setGuessedLetters(new Set());
    setWrongGuesses(0);
    setInputValue("");
  };

  return (
    <Page title="Hangman" centered>
      <h1>Hangman</h1>

      <div className="hangman">
        <Gallows wrongGuesses={wrongGuesses} />

        <div className="hangman-play">
          <p role="status">
            {isWin
              ? "Congratulations, you won!"
              : isLoss
              ? "Game over! The word was:"
              : "Guess the word:"}
          </p>

          <p className="hangman-word">
            {word.split("").map((char, i) => (
              <span key={i}>
                {isGameOver || guessedLetters.has(char) ? char : "\u00a0"}
              </span>
            ))}
          </p>

          {isGameOver ? (
            <button onClick={restartGame} className="action">
              New game
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="hangman-form">
              <input
                type="text"
                aria-label="Your letter"
                maxLength={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="field"
                autoComplete="off"
                autoFocus
              />
              <button type="submit" className="action">
                Guess
              </button>
              <button type="button" onClick={restartGame} className="choice">
                New game
              </button>
            </form>
          )}

          <p className="hangman-guessed">
            Guessed: {[...guessedLetters].sort().join(" ") || "nothing yet"}
          </p>
        </div>
      </div>
    </Page>
  );
}

export default HangMan;
