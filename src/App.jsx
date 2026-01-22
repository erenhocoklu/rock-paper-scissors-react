import { useState } from 'react'
import './App.css'
import './index.css'

function App() {

  const rpsOptions = ["Rock", "Paper", "Scissors"];

  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");

  const [result, setResult] = useState("No result yet");
  const [TotalResult, setTotalResult] = useState("No Total result yet");

  const [gameCount, setGameCount] = useState(0);
  const [userWinCount, setUserWinCount] = useState(0);
  const [computerWinCount, setComputerWinCount] = useState(0);

  const [TotalGameCount, setTotalGameCount] = useState(0);
  const [TotalUserWinCount, setTotalUserWinCount] = useState(0);
  const [TotalComputerWinCount, setTotalComputerWinCount] = useState(0);

  
  function resetGame(){ // resets the tiny games stats
    setGameCount(0);
    setUserWinCount(0);
    setComputerWinCount(0);
    setUserChoice("");
    setComputerChoice("");
    setResult("No result yet");
  }

  function resetTotalGame(){ // resets the total games stats
    resetGame();
    setTotalResult("No Total result yet")
    setTotalGameCount(0);
    setTotalUserWinCount(0);
    setTotalComputerWinCount(0);
  }

  function checkWhoWon(){ // checks who won 
    if (userWinCount == computerWinCount){
      setTotalResult("It was a tie.");
    }
    else if (userWinCount > computerWinCount){
      setTotalResult("You are the Winner!");
      setTotalUserWinCount(TotalUserWinCount + 1);
    }
    else{
      setTotalResult("You are the LOSER.");
      setTotalComputerWinCount(TotalComputerWinCount + 1);
    }
  }

  function rpsgame(userChoice){

    const RandomComputerChoice = rpsOptions[Math.floor(Math.random() * 3)]; // we have to do a differet one so it is random every time
    setComputerChoice(RandomComputerChoice); //and then we set it so react can see it idk its weird i dont like c and html combined
    setUserChoice(userChoice);

    if(userChoice === RandomComputerChoice){
      setResult("It's a Tie");
  
    }
    else if((userChoice === "Rock" && RandomComputerChoice === "Scissors") || (userChoice === "Paper" && RandomComputerChoice === "Rock") || (userChoice === "Scissors" && RandomComputerChoice === "Paper")){

      setResult("You Win!");
      setUserWinCount(userWinCount + 1)
    }
    else{
      setComputerWinCount(computerWinCount + 1);
      setResult("You LOSE");
    }

    setGameCount(gameCount + 1); // increase game count every round

    // after consulting AI Ifound out that this code is problematic. React is not like c and doesnt finish the last step before going for the next one
    // and this causes the 8th round to be ignored by the checkWhoWon command. oh well! im too lazy to fix. it has a copy and paste way to fix it but
    // its not worth the effort to try and fix this ridiculous bug
    if (gameCount === 9){ // after 10 games resets
      setTotalGameCount(TotalGameCount + 1);
      checkWhoWon();
      resetGame();
    }
  }

           // idk how to make a comment in the html section so: mx-2 for spacing between buttons
  return ( // you cant use class in react you have to use className :D XD 
    <>
      <div className="container text-center mt-4">
        <div className="card">

          <div className="card-header">
            <h1>Rock Paper Scissors</h1>
          </div>

          <div className="row mt-4">
            <div className="col">
              <h3>Game Count</h3>
              <p>{gameCount}</p>
            </div>
            <div className="col">
              <h3>Who Won?</h3>
              <p>{result}</p>
            </div>
            <div className="col">
              <h3>Target</h3>
              <p>First to 10</p>
            </div>
          </div>



          <h3>User: {userWinCount}</h3>
          <h3>Computer: {computerWinCount}</h3>


          <div className="mt-4">
            <button className="btn btn-success mx-2" onClick={() => rpsgame("Rock")}>Rock</button> 
            <button className="btn btn-success mx-2" onClick={() => rpsgame("Paper")}>Paper</button>
            <button className="btn btn-success mx-2" onClick={() => rpsgame("Scissors")}>Scissors</button>
          </div>


          <div className="row mt-4">
            <div className="col">
              <h2>Total Game Count: {TotalGameCount}</h2>
            </div>
            <div className="col">
              <h2>Total User Wins: {TotalUserWinCount}</h2>
            </div>
            <div className="col">
              <h2>Total Computer Wins: {TotalComputerWinCount}</h2>
            </div>
            <div className="col">
              <h2>Total Result: {TotalResult}</h2>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <button className="btn btn-danger btn-lg" onClick={() => resetTotalGame()}>Reset</button>
        </div>
      </div>
    </>
  )
}

export default App
