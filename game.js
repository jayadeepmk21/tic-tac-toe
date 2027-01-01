const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const boardElement = document.querySelector('#board');
const statusElement = document.querySelector('#status');
const scores = { X: 0, O: 0 };
let board, turn, finished;

function startRound() {
  board = Array(9).fill('');
  turn = 'X';
  finished = false;
  render();
}

function play(index) {
  if (finished || board[index]) return;
  board[index] = turn;
  const winningLine = lines.find(line => line.every(i => board[i] === turn));
  if (winningLine) {
    finished = true;
    scores[turn]++;
    render(winningLine, 'Player ' + (turn === 'X' ? '1' : '2') + ' wins!');
  } else if (board.every(Boolean)) {
    finished = true;
    render([], 'Round drawn!');
  } else {
    turn = turn === 'X' ? 'O' : 'X';
    render();
  }
}

function render(winningLine = [], message = '') {
  boardElement.replaceChildren();
  board.forEach((mark, index) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'cell' + (mark ? ' ' + mark.toLowerCase() : '') + (winningLine.includes(index) ? ' winner' : '');
    cell.textContent = mark === 'X' ? '×' : mark === 'O' ? '○' : '';
    cell.disabled = finished || Boolean(mark);
    cell.setAttribute('aria-label', 'Row ' + (Math.floor(index / 3) + 1) + ', column ' + (index % 3 + 1) + ', ' + (mark || 'empty'));
    cell.addEventListener('click', () => {
      play(index);
      const next = boardElement.querySelectorAll('button');
      const target = Array.from(next).find(button => !button.disabled);
      if (target) target.focus();
      else document.querySelector('#restart').focus();
    });
    boardElement.append(cell);
  });
  statusElement.textContent = message || ('Player ' + (turn === 'X' ? '1' : '2') + "'s turn");
  for (const mark of ['X', 'O']) {
    const id = mark.toLowerCase();
    document.querySelector('#score-' + id).textContent = scores[mark];
    document.querySelector('#player-' + id).classList.toggle('active', !finished && turn === mark);
  }
}

document.querySelector('#restart').addEventListener('click', startRound);
document.querySelector('#reset').addEventListener('click', () => {
  scores.X = 0;
  scores.O = 0;
  startRound();
});
startRound();
