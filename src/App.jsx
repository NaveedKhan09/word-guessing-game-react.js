import { useState, useRef } from 'react'
import { languages } from './languages'
import './App.css'
import { getFarewellText } from './farewell'
import { words } from './words'

function App() {
  //---state variables
  const [currentWord, setCurrentWord] = useState(() => chooseRandomWord());
  const [guessedLetters, setGuessedLetters] = useState([])
  
  const newGame = useRef(null)

  //---derived variables
  const wrongGuessCount = guessedLetters.filter(letter => !currentWord.split("").includes(letter) ? letter : null).length
  
  const isWon = currentWord.split("").every(letter => guessedLetters.includes(letter));
  const isLost = wrongGuessCount >= languages.length - 1;
  const gameOver = isWon || isLost;

  const lastGuess = guessedLetters[guessedLetters.length - 1]
  const isLastGuessIncorrect = lastGuess && !currentWord.split("").includes(lastGuess)

  const remainingGuesses = !isLost ? (languages.length-1) - wrongGuessCount : 0
  
  //--static variables 
  const alphabets = "abcdefghijklmnopqrstuvwxyz";

  
  //--- word display
  const letterArray = currentWord.split("").map((letter,index) => {
    const showLetter = isLost || guessedLetters.includes(letter)
    
    return(
      <span 
        style={{
          color: guessedLetters.includes(letter) ? "white" : "red"
        }}
        key={index}
        className={`border-bottom p-2 h-[30px] w-[30px] md:h-[40px] md:w-[40px] flex justify-center items-center bg-[#333333] font-medium text-lg rounded`}
      >
        {showLetter ? letter.toUpperCase() : ""}
      </span>
    )
  })

  //--- languages for displaying
  const LanguagesElements = languages.map((language, index) => {
    const isLanguageLost = wrongGuessCount > index
    return(
      <span 
        key={language.name}
        className='relative border border-[#70587c] p-2 rounded bg-blend-darken'
        style={{
          backgroundColor: language.backgroundColor,
          color: language.color
        }}
      >
        {isLanguageLost && 
        <span className='absolute inset-0 bg-black opacity-70 z-20 flex justify-center items-center text-2xl text-white'>✘</span>
        }
        {language.name}
      </span>
    )
  })

  //--- alphabets for displaying 
  const alphabetElements = alphabets.split("").map((alphabet) => {
    function UpdateGuesses (letter) {
      setGuessedLetters(prev => !prev.includes(letter) ? [...prev, letter] : prev)
    }
    const isGuessed = guessedLetters.includes(alphabet)
    const isGuessCorrect = currentWord.split("").includes(alphabet)
    const isGuessIncorrect = !currentWord.split("").includes(alphabet)
    return(
      <button 
        style={{
          backgroundColor: isGuessed && isGuessCorrect ? "green" : (isGuessed && isGuessIncorrect) && "#ff474c"
        }}
        key={alphabet}
        className={`bg-[#fff947] w-[40px] h-[40px] md:w-[45px] md:h-[45px] border border-[#70587c] rounded text-base md:text-lg cursor-pointer ${gameOver && "opacity-80"}`}
        onClick={() => UpdateGuesses(alphabet)}
        disabled={gameOver}
      >
        {alphabet.toUpperCase()}
      </button>
    )
  })
  
  
  //--- random word selection function
  function chooseRandomWord () {
    const rand = Math.floor(Math.random() * words.length)
    return words[rand];
  }
  
  //--- start Newgame functtion
  function startNewGame () {
    setCurrentWord(chooseRandomWord())
    setGuessedLetters([])
  }
  gameOver && newGame.current.focus()
  return (
    <main className='bg-[#f9f4f5] flex flex-col items-center min-h-[100vh] w-full px-2'>

      <div className='flex flex-col justify-center items-center w-full text-[#70587c] py-2 max-w-[600px]'>
        <h1 className='text-2xl font-semibold'>Guess Word</h1>
        <p className='text-center text-base font-medium'>On each Incorrect Guess one Programming Language will be lost.If you lose, you will have to start learning Assembly Language. 😂</p>
      </div>

      <div className='w-full flex justify-center items-center min-h-[80px]'>
        
        {guessedLetters.length > 0 && <div
          style={{
            backgroundColor: isWon ? "#7ade66" : (isLost) ? "#ff474c" : (!gameOver && isLastGuessIncorrect) ? "#7ec8e3" : (!gameOver && !isLastGuessIncorrect) && "#f5f377a1"
          }} 
          className='border border-[#70587c] max-w-[480px] h-[60px] flex flex-col items-center justify-center w-full rounded'
        >
          {isWon 
            ? <>
                <h2 className='text-lg font-medium text-[#70587c]'>You Win!</h2>
                <p className='text-base font-normal text-[#70587c]'>Congratulations! 👏</p>
              </>
            : (isLost) 
                ? <>
                    <h2 className='text-lg font-medium text-white'>You Lost!</h2>
                    <p className='text-base font-normal text-white'>You should start learning Assembly.</p>
                  </>
                : (!gameOver && isLastGuessIncorrect) 
                    ? <span className='text-white'>{getFarewellText(languages[wrongGuessCount -1].name)}</span>
                    : (!gameOver && !isLastGuessIncorrect) 
                      && <>
                          <span className='text-lg text-[#70587c] font-medium'>Correct Guess!</span>
                          <span className='text-base text-[#70587c] font-normal'>Keep Guessing.</span>
                         </>
          }
        </div>}
        
      </div>
      
      <div className='w-full flex flex-wrap justify-center max-w-[480px] py-5 gap-1'>
        {LanguagesElements}
      </div>

      <div className='w-full flex justify-center gap-1 py-3 md:py-5'>
        {letterArray}
      </div>

      <div className='w-full flex justify-center'>
        <span className='bg-[#7ec8e3] text-white rounded w-[170px] flex justify-center font-medium'>
          Remaining Guesses: {remainingGuesses}
        </span>
      </div>

      <div className='w-full flex flex-wrap justify-center max-w-[500px] gap-1 py-4'>
        {alphabetElements}
      </div>
      
      <div className='w-full flex justify-center pt-2'>
        <button 
          ref={newGame}
          className='border rounded px-4 py-2 font-semibold bg-[#497cbb] text-white cursor-pointer'
          onClick={startNewGame}
        >{gameOver ? "New Game" : "Reset Game"}</button>
      </div>

    </main>
  )
}

export default App
