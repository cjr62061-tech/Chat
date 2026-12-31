let score=0,ballTimer,ballClock;
function moveBall(){ball.textContent=["⚽","⭐","💎","🔥","🏀"][Math.floor(Math.random()*5)];
ball.style.left=Math.random()*(ballArea.clientWidth-80)+"px";ball.style.top=Math.random()*(ballArea.clientHeight-80)+"px";}
function startBall(){score=0;let t=30;document.getElementById("score").textContent=0;ballTime.textContent=t;
resultBox.style.display="none";moveBall();clearInterval(ballTimer);clearInterval(ballClock);ballTimer=setInterval(moveBall,800);
ballClock=setInterval(()=>{t--;ballTime.textContent=t;if(t<=0){clearInterval(ballTimer);clearInterval(ballClock);
if(window.saveScore)saveScore("Ball Tap",score);
showResult(score>=200?"🏆":"⭐",score>=200?"You Win!":"Game Over!","Score: "+score);soundWin();}},1000);}
ball.onclick=()=>{score+=10;document.getElementById("score").textContent=score;addCoin(1);beep(700,0.06);moveBall();};
let carX=160,carScore=0,carTimer,obstacles=[];
function startCar(){carScore=0;obstacles=[];resultBox.style.display="none";clearInterval(carTimer);carTimer=setInterval(drawCar,50);}
carCanvas.onclick=e=>{const r=carCanvas.getBoundingClientRect();carX=(e.clientX-r.left)*(360/r.width)-25;};
function drawCar(){const c=carCanvas.getContext("2d");c.fillStyle="#1f2c34";c.fillRect(0,0,360,420);
c.fillStyle="#fff";for(let y=0;y<420;y+=40)c.fillRect(175,y,10,22);
if(Math.random()<0.04)obstacles.push({x:Math.random()*310,y:-40});c.font="42px serif";c.fillText("🏎️",carX,390);carScore++;
obstacles.forEach(o=>{o.y+=6;c.fillText("🚧",o.x,o.y);
if(o.y>340&&o.y<390&&Math.abs(o.x-carX)<45){clearInterval(carTimer);soundCapture();
if(window.saveScore)saveScore("Car Game",carScore);showResult("💥","You Lose!","Score: "+carScore);}});
obstacles=obstacles.filter(o=>o.y<450);c.fillStyle="#fff";c.font="20px sans-serif";c.fillText("Score "+carScore,12,28);}
let snake,food,sdx,sdy,snakeTimer;
function startSnake(){snake=[{x:8,y:8}];food={x:12,y:8};sdx=1;sdy=0;resultBox.style.display="none";
clearInterval(snakeTimer);snakeTimer=setInterval(drawSnake,180);}
function snakeDir(x,y){if(sdx===-x&&sdy===-y)return;sdx=x;sdy=y;}
function drawSnake(){const c=snakeCanvas.getContext("2d"),head={x:snake[0].x+sdx,y:snake[0].y+sdy};
if(head.x<0||head.y<0||head.x>15||head.y>15||snake.some(s=>s.x===head.x&&s.y===head.y)){
clearInterval(snakeTimer);const sc=(snake.length-1)*10;if(window.saveScore)saveScore("Snake",sc);
showResult("🐍","Game Over!","Score: "+sc);return;}
snake.unshift(head);if(head.x===food.x&&head.y===food.y){addCoin(2);beep(800,0.06);
food={x:Math.floor(Math.random()*16),y:Math.floor(Math.random()*16)};}else snake.pop();
c.fillStyle="#111b21";c.fillRect(0,0,320,320);c.font="18px serif";c.fillText("🍎",food.x*20,food.y*20+18);
c.fillStyle="#25d366";snake.forEach(s=>c.fillRect(s.x*20+2,s.y*20+2,16,16));}
let tttBoard;function resetTTT(){tttBoard=Array(9).fill("");tttMsg.textContent="You are ❌";resultBox.style.display="none";drawTTT();}
function drawTTT(){ttt.innerHTML="";tttBoard.forEach((v,i)=>{const b=document.createElement("button");b.textContent=v;
b.style.cssText="height:76px;font-size:32px;border:0;border-radius:12px;background:#1f2c34;color:#fff";
b.onclick=()=>playTTT(i);ttt.appendChild(b);});}
function tttWin(b,s){return[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(l=>l.every(i=>b[i]===s));}
function playTTT(i){if(tttBoard[i])return;tttBoard[i]="❌";beep(600,0.06);
if(tttWin(tttBoard,"❌")){drawTTT();addCoin(30);soundWin();showResult("🏆","You Win!","Score: 30");return;}
const e=tttBoard.map((v,j)=>v?"":j).filter(v=>v!=="");
if(!e.length){drawTTT();showResult("🤝","Draw!","Score: 10");return;}
tttBoard[e[Math.floor(Math.random()*e.length)]]="⭕";drawTTT();
if(tttWin(tttBoard,"⭕"))showResult("😢","You Lose!","Score: 0");}
resetTTT();
const quiz=[["Capital of India?",["Delhi","Mumbai","Kolkata"],0],["2 + 2 = ?",["3","4","5"],1],
["Chess board squares?",["64","36","100"],0],["Water formula?",["CO2","H2O","O2"],1]];let quizScore=0;
function nextQuiz(){const q=quiz[Math.floor(Math.random()*quiz.length)];quizQ.textContent=q[0];quizOpt.innerHTML="";
q[1].forEach((o,i)=>{const b=document.createElement("button");b.className="bigbtn";b.textContent=o;
b.onclick=()=>{if(i===q[2]){quizScore+=10;addCoin(10);showResult("✅","Correct!","Score: "+quizScore);}
else showResult("❌","Wrong Answer!","Score: "+quizScore);};quizOpt.appendChild(b);});}
let memFirst=null,memPairs=0;
function startMemory(){memPairs=0;memFirst=null;resultBox.style.display="none";
const cards=["🍎","🍌","🍇","🍓","🍎","🍌","🍇","🍓"].sort(()=>Math.random()-0.5);memoryGrid.innerHTML="";
cards.forEach(v=>{const b=document.createElement("button");b.textContent="❓";
b.style.cssText="height:76px;font-size:34px;border:0;border-radius:14px;background:#1f2c34;color:#fff";
b.onclick=()=>{if(b.textContent!=="❓")return;b.textContent=v;beep(700,0.06);
if(!memFirst)memFirst=b;else{if(memFirst.textContent===v){memPairs++;addCoin(5);
if(memPairs===4){soundWin();showResult("🏆","You Win!","Score: 40");}}
else{const a=memFirst;setTimeout(()=>{a.textContent="❓";b.textContent="❓";},700);}memFirst=null;}};
memoryGrid.appendChild(b);});}
let secret=Math.floor(1+Math.random()*100),tries=0;
function guessNumber(){const g=+guessInput.value;tries++;
if(g===secret){addCoin(50);soundWin();showResult("🏆","You Win!","Tries: "+tries+" Score: 50");
secret=Math.floor(1+Math.random()*100);tries=0;}
else guessMsg.textContent=g<secret?"⬆️ Guess a bigger number":"⬇️ Guess a smaller number";}
let camStream,inputStream;
async function startCamera(){camStream=await navigator.mediaDevices.getUserMedia({video:true});cam.srcObject=camStream;}
function stopCamera(){if(camStream)camStream.getTracks().forEach(t=>t.stop());}
function takePhoto(){const cv=document.createElement("canvas");cv.width=cam.videoWidth;cv.height=cam.videoHeight;
cv.getContext("2d").drawImage(cam,0,0);sendPhoto(cv.toDataURL("image/jpeg",0.6));showPage("chatPage");}
async function openInputCamera(){inputStream=await navigator.mediaDevices.getUserMedia({video:true});
inputCam.srcObject=inputStream;inputCam.style.display="block";inputCamBtn.style.display="block";}
function snapInputCamera(){const cv=document.createElement("canvas");cv.width=inputCam.videoWidth;cv.height=inputCam.videoHeight;
cv.getContext("2d").drawImage(inputCam,0,0);sendPhoto(cv.toDataURL("image/jpeg",0.6));
inputStream.getTracks().forEach(t=>t.stop());inputCam.style.display="none";inputCamBtn.style.display="none";}