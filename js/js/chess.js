const startFen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
const pieceIcon={k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟",K:"♔",Q:"♕",R:"♖",B:"♗",N:"♘",P:"♙"};
let chessHist=[],chessAt=0,chessSel=-1,chessOver=false;
function fenToBoard(f){return f.split("/").flatMap(r=>[...r].flatMap(c=>/\d/.test(c)?Array(+c).fill(""):c));}
function boardToFen(b){let f="";for(let r=0;r<8;r++){let e=0;
for(let c=0;c<8;c++){const p=b[r*8+c];if(!p)e++;else{if(e)f+=e;e=0;f+=p;}}if(e)f+=e;if(r<7)f+="/";}return f;}
function chessBoard(){return fenToBoard(chessHist[chessAt]);}
function resetChess(){chessHist=[startFen];chessAt=0;chessSel=-1;chessOver=false;
resultBox.style.display="none";drawChess();chessMsg.textContent="Your turn, White";}
function undoChess(){if(chessAt<2)return;chessAt-=2;chessSel=-1;chessOver=false;resultBox.style.display="none";drawChess();}
function redoChess(){if(chessAt+2>chessHist.length-1)return;chessAt+=2;drawChess();}
function drawChess(){const b=chessBoard();boardChess.innerHTML="";
b.forEach((p,i)=>{const sq=document.createElement("button");
sq.className="sq "+(((i>>3)+(i&7))%2?"dark":"light")+(i===chessSel?" sel":"");
sq.textContent=pieceIcon[p]||"";sq.style.color=p===p.toUpperCase()?"#fff":"#111";
sq.style.textShadow="0 1px 2px #000";sq.onclick=()=>tapSquare(i);boardChess.appendChild(sq);});
const bar=document.createElement("div");bar.style.cssText="display:flex;gap:8px;margin-top:10px";
bar.innerHTML=`<button class="bigbtn" onclick="undoChess()">⬅️ Undo</button>
<button class="bigbtn" onclick="redoChess()">➡️ Redo</button>`;
boardChess.after(bar);
const old=boardChess.nextElementSibling;
if(old&&old!==bar&&old.textContent.includes("Undo"))old.remove();}
function slide(b,i,dirs,white){const out=[];dirs.forEach(([dr,dc])=>{let r=(i>>3)+dr,c=(i&7)+dc;
while(r>=0&&r<8&&c>=0&&c<8){const j=r*8+c,t=b[j];
if(!t)out.push(j);else{if((t===t.toUpperCase())!==white)out.push(j);break;}r+=dr;c+=dc;}});return out;}
function movesFor(b,i){const p=b[i];if(!p)return[];const w=p===p.toUpperCase(),r=i>>3,c=i&7,out=[];
const jump=list=>list.forEach(([dr,dc])=>{const nr=r+dr,nc=c+dc;if(nr<0||nr>7||nc<0||nc>7)return;
const t=b[nr*8+nc];if(!t||(t===t.toUpperCase())!==w)out.push(nr*8+nc);});
const t=p.toLowerCase();
if(t==="p"){const d=w?-1:1,one=i+d*8;
if(b[one]===""){out.push(one);const two=i+d*16;if(r===(w?6:1)&&b[two]==="")out.push(two);}
[-1,1].forEach(dc=>{const nc=c+dc;if(nc<0||nc>7)return;const j=(r+d)*8+nc,tg=b[j];
if(tg&&(tg===tg.toUpperCase())!==w)out.push(j);});}
if(t==="n")jump([[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]);
if(t==="k")jump([[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]);
if(t==="b"||t==="q")out.push(...slide(b,i,[[-1,-1],[-1,1],[1,-1],[1,1]],w));
if(t==="r"||t==="q")out.push(...slide(b,i,[[-1,0],[1,0],[0,-1],[0,1]],w));
return out;}
function kingAt(b,w){return b.indexOf(w?"K":"k");}
function attacked(b,i,byWhite){for(let j=0;j<64;j++){const p=b[j];
if(p&&(p===p.toUpperCase())===byWhite&&movesFor(b,j).includes(i))return true;}return false;}
function legalMoves(b,i){const w=b[i]===b[i].toUpperCase();
return movesFor(b,i).filter(j=>{const n=[...b];n[j]=n[i];n[i]="";
if((j>>3)===(w?0:7)&&n[j].toLowerCase()==="p")n[j]=w?"Q":"q";
return !attacked(n,kingAt(n,w),!w);});}
function allLegal(b,w){const out=[];for(let i=0;i<64;i++)
if(b[i]&&(b[i]===b[i].toUpperCase())===w)legalMoves(b,i).forEach(j=>out.push([i,j]));return out;}
function doMove(b,i,j){const n=[...b],cap=n[j];n[j]=n[i];n[i]="";
if((j>>3)===0&&n[j]==="P")n[j]="Q";if((j>>3)===7&&n[j]==="p")n[j]="q";return[n,cap];}
function pushFen(b){chessHist=chessHist.slice(0,chessAt+1);chessHist.push(boardToFen(b));chessAt++;}
function tapSquare(i){if(chessOver)return;const b=chessBoard();
if(chessSel>=0&&legalMoves(b,chessSel).includes(i)){const[n,cap]=doMove(b,chessSel,i);
chessSel=-1;pushFen(n);cap?soundCapture():soundMove();
if(!allLegal(n,false).length){chessOver=true;drawChess();
if(attacked(n,kingAt(n,false),true)){addCoin(100);soundWin();chessMsg.textContent="Checkmate! You Win!";
showResult("🏆","You Win!","Score: 100");if(window.saveScore)saveScore("Chess",100);}
else{chessMsg.textContent="Draw";showResult("🤝","Draw!","Score: 20");}return;}
chessMsg.textContent=attacked(n,kingAt(n,false),true)?"Check! Computer thinking":"Computer thinking";
drawChess();setTimeout(computerMove,500);return;}
chessSel=b[i]&&b[i]===b[i].toUpperCase()?i:-1;drawChess();}
function computerMove(){const b=chessBoard(),moves=allLegal(b,false);if(!moves.length)return;
const val={p:1,n:3,b:3,r:5,q:9,k:0};let best=moves[0],bs=-999;
moves.forEach(([i,j])=>{const[n]=doMove(b,i,j);
let s=(val[b[j].toLowerCase()]||0)*10+Math.random()*2;
if(attacked(n,kingAt(n,true),false))s+=5;
if(s>bs){bs=s;best=[i,j];}});
const[n,cap]=doMove(b,best[0],best[1]);pushFen(n);cap?soundCapture():soundMove();drawChess();
if(!allLegal(n,true).length){chessOver=true;
if(attacked(n,kingAt(n,true),false)){chessMsg.textContent="Checkmate! Computer Win";showResult("😢","You Lose!","Score: 0");}
else{chessMsg.textContent="Draw";showResult("🤝","Draw!","Score: 20");}return;}
chessMsg.textContent=attacked(n,kingAt(n,true),false)?"Check! Your turn":"Your turn, White";
if(chessMsg.textContent.startsWith("Check"))soundCheck();}
resetChess();