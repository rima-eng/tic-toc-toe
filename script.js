(function(){
  const boardEl = document.getElementById('board');
  const turnIndicator = document.getElementById('turn-indicator');
  const message = document.getElementById('message');
  const scoreXEl = document.getElementById('score-x');
  const scoreOEl = document.getElementById('score-o');
  const scoreDEl = document.getElementById('score-d');
  const restartBtn = document.getElementById('restart');
  const resetBtn = document.getElementById('reset');
  const swapBtn = document.getElementById('swap');

  let board = Array(9).fill(null);
  let current = 'X';
  let scores = {X:0,O:0,D:0};
  let starting = 'X';
  let active = true;

  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  function createBoard(){
    boardEl.innerHTML = '';
    for(let i=0;i<9;i++){
      const cell = document.createElement('button');
      cell.className = 'cell';
      cell.dataset.i = i;
      cell.addEventListener('click', ()=>makeMove(i));
      boardEl.appendChild(cell);
    }
  }

  function makeMove(i){
    if(!active || board[i]) return;
    board[i] = current;
    render();
    const result = checkGame();
    if(result){ endRound(result); }
    else { current = current === 'X' ? 'O' : 'X'; updateTurn(); }
  }

  function checkGame(){
    for(const [a,b,c] of wins){
      if(board[a] && board[a] === board[b] && board[a] === board[c]){
        return {winner: board[a], line:[a,b,c]};
      }
    }
    if(board.every(Boolean)) return {draw:true};
    return null;
  }

  function endRound(result){
    active = false;
    if(result.draw){
      message.textContent = "It's a draw.";
      scores.D++; scoreDEl.textContent = scores.D;
    } else {
      message.textContent = result.winner + " wins!";
      scores[result.winner]++; 
      (result.winner==='X'?scoreXEl:scoreOEl).textContent = scores[result.winner];
      result.line.forEach(i => boardEl.children[i].classList.add('win'));
    }
  }

  function render(){
    for(let i=0;i<9;i++){
      const cell = boardEl.children[i];
      cell.textContent = board[i] || '';
      cell.classList.remove('x','o','win');
      if(board[i]) cell.classList.add(board[i].toLowerCase());
    }
  }

  function updateTurn(){ turnIndicator.textContent = current; message.textContent = ''; }
  function restart(){ board = Array(9).fill(null); active = true; current = starting; updateTurn(); render(); }
  function resetScores(){ scores={X:0,O:0,D:0}; scoreXEl.textContent=0; scoreOEl.textContent=0; scoreDEl.textContent=0; restart(); }
  function swapSides(){ starting = starting==='X'?'O':'X'; if(active) current = current==='X'?'O':'X'; updateTurn(); }

  createBoard(); restart();
  restartBtn.addEventListener('click', restart);
  resetBtn.addEventListener('click', ()=>{ if(confirm('Reset scores?')) resetScores(); });
  swapBtn.addEventListener('click', swapSides);
})();
