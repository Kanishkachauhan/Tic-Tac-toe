import React from 'react'
import './Board.css'

function Board() {
  const [isPlaying,setIsPlaying]=React.useState(true);
  const [board,setBoard]=React.useState(Array(9).fill(null));
  const [turn,setTurn]=React.useState('X');
  const [winner,setWinner]=React.useState(null);
  function handleCheck(ind){
    if(board[ind]||winner){
      return;
    }
    const newboard=[...board];
    newboard[ind]=turn;
    setBoard(newboard);
    setTurn(turn==='X'?'O':'X');
    checkWinner(newboard);
  }
  
  function checkWinner(){
    const conditions=[
      [0,1,2],
      [3,4,5],
      [6,7,8],  
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]

    ]
    for(let i=0;i<conditions.length;i++){
      const [a,b,c]=conditions[i];
      if(board[a]===board[b]&&board[a]===board[c]&&board[a]!==null){
        setWinner(board[a]);
      }
      
    }
  }


  
  return (
    <div>
    <h1>Tic Tac Toe </h1>
    <div className='parent'>
      {board.map((val,ind)=>{
        return <button onClick={()=>handleCheck(ind)} className='cell'>{val}</button>

      })}


    </div>
      <div className='div2'>

        <button onClick={()=>{setBoard(Array(9).fill(null)); setWinner(null)}}>Reset Game</button>

      </div>
      {winner && (
  <div className="popup">
    <div className="popup-content">
      <h2>🎉 Winner: {winner}</h2>
      <button onClick={()=>{setBoard(Array(9).fill(null)); setWinner(null)}}>Play Again</button>
    </div>
  </div>
)}

      
    </div>
  )
}

export default Board 
