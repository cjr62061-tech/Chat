gameBox.innerHTML = `
<style>
.gameGrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.gameTile{padding:24px 6px;border:0;border-radius:18px;background:var(--card);color:#fff;font-size:18px}
.gamePanel{display:none}.gameHead{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.gameHead button{width:52px;height:52px;border:0;border-radius:50%;background:#1f2c34;color:#fff;font-size:24px}
.gameHead h2{flex:1;margin:0}
#resultBox{display:none;background:linear-gradient(135deg,#128c7e,#075e54);border-radius:20px;padding:26px;text-align:center;margin:14px 0}
#ballArea{position:relative;height:52vh;background:var(--card);border-radius:16px;overflow:hidden}
#ball{position:absolute;width:74px;height:74px;border:0;border-radius:50%;font-size:38px;background:#f59e0b;transition:left .35s,top .35s}
#boardChess{display:grid;grid-template-columns:repeat(8,1fr);max-width:440px;margin:auto}
.sq{aspect-ratio:1;border:0;font-size:32px}.light{background:#f0d9b5}.dark{background:#b58863}.sel{outline:4px solid #25d366}
</style>
<section id="gamePage">
<div id="gameHome"><h2>🎮 Game</h2><div class="gameGrid" id="gameGrid"></div>
<div class="card"><h3>🏆 Leaderboard</h3><div id="board"></div></div>
<div class="card" style="text-align:center">
<h3>👑 CJR Hub</h3>
<a href="privacy.html" style="color:#53bdeb">🔒 Privacy Policy</a><br><br>
<a href="terms.html" style="color:#53bdeb">📜 Terms</a><br><br>
<a href="about.html" style="color:#53bdeb">ℹ️ About CJR Hub</a><br><br>
<a href="help.html" style="color:#53bdeb">❓ Help</a><br><br>
<a href="contact.html" style="color:#53bdeb">📧 Contact</a>
</div></div>
<div id="gameView" style="display:none">
<div class="gameHead"><button onclick="closeGame()">⬅️</button><h2 id="gameTitle">Game</h2>
<button onclick="stepGame(-1)">◀️</button><button onclick="stepGame(1)">▶️</button></div>
<div id="resultBox"><div style="font-size:64px" id="resultEmoji">🏆</div>
<h2 id="resultTitle">You Win!</h2><p id="resultScore">Score: 0</p>
<button class="bigbtn" onclick="restartGame()">🔄 Play Again</button>
<button class="bigbtn" onclick="closeGame()">🎮 All Games</button></div>
<div id="panel-chess" class="gamePanel card"><p id="chessMsg">Your turn, White</p><div id="boardChess"></div>
<button class="bigbtn" onclick="resetChess()">🔄 New Game</button></div>
<div id="panel-ball" class="gamePanel card"><h3>Score: <span id="score">0</span> ⏱️ <span id="ballTime">30</span></h3>
<div id="ballArea"><button id="ball">⚽</button></div><button class="bigbtn" onclick="startBall()">▶️ Start</button></div>
<div id="panel-car" class="gamePanel card"><canvas id="carCanvas" width="360" height="420"></canvas>
<button class="bigbtn" onclick="startCar()">▶️ Start</button></div>
<div id="panel-snake" class="gamePanel card"><canvas id="snakeCanvas" width="320" height="320"></canvas>
<button class="bigbtn" onclick="startSnake()">▶️ Start</button>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px"><button></button><button onclick="snakeDir(0,-1)">⬆️</button><button></button>
<button onclick="snakeDir(-1,0)">⬅️</button><button onclick="snakeDir(0,1)">⬇️</button><button onclick="snakeDir(1,0)">➡️</button></div></div>
<div id="panel-ttt" class="gamePanel card"><div id="ttt" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px"></div>
<p id="tttMsg">You are ❌</p><button class="bigbtn" onclick="resetTTT()">🔄 New Game</button></div>
<div id="panel-quiz" class="gamePanel card"><p id="quizQ"></p><div id="quizOpt"></div>
<button class="bigbtn" onclick="nextQuiz()">▶️ Next Question</button></div>
<div id="panel-memory" class="gamePanel card"><div id="memoryGrid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px"></div>
<button class="bigbtn" onclick="startMemory()">▶️ Start</button></div>
<div id="panel-guess" class="gamePanel card"><input id="guessInput" type="number" placeholder="1 to 100">
<button class="bigbtn" onclick="guessNumber()">Guess</button><p id="guessMsg"></p></div>
</div></section>
`;