let siteSettings={emojiPrice:25,dailyCoins:50,chatOpen:true,photoOpen:true,maintenance:false,ticker:""};
function showPage(id){document.querySelectorAll("section").forEach(s=>s.classList.remove("active"));document.getElementById(id).classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
function showWaTab(id,btn){document.querySelectorAll(".waTab").forEach(t=>t.classList.remove("on"));document.getElementById(id).classList.add("on");
document.querySelectorAll(".waBottom button").forEach(b=>b.classList.remove("on"));btn.classList.add("on");}
function toggleBox(id){const e=document.getElementById(id);e.style.display=e.style.display==="block"?"none":"block";}
function toggleDots(id){const e=document.getElementById(id);e.style.display=e.style.display==="flex"?"none":"flex";}
function openAppearance(){appearance.style.display="flex";}
function openSettings(){setName.textContent=(localStorage.getItem("profileName")||"Naam")+" ✔️";
setUser.textContent="@"+(localStorage.getItem("profileName")||"username").toLowerCase().replace(/\s/g,"");
const p=localStorage.getItem("profilePic");if(p)setPic.innerHTML=`<img src="${p}">`;settingsPage.style.display="flex";}
function setTheme(b,m,bg){document.documentElement.style.setProperty("--bubble",b);
document.documentElement.style.setProperty("--main",m);document.documentElement.style.setProperty("--bg",bg);
localStorage.setItem("theme",JSON.stringify([b,m,bg]));}
try{const t=JSON.parse(localStorage.getItem("theme"));if(t)setTheme(...t);}catch(e){}
function setIcon(i){appIconShow.textContent=i;document.title=i+" 3D-viewing AI";}
let audioCtx;function beep(f,t=0.12){try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();
const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=f;o.connect(g);g.connect(audioCtx.destination);
g.gain.value=0.15;o.start();o.stop(audioCtx.currentTime+t);}catch(e){}}
const soundMove=()=>beep(520),soundCapture=()=>beep(300,0.18);
function soundCheck(){beep(880,0.15);setTimeout(()=>beep(880,0.2),180);}
function soundWin(){[523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,0.2),i*160));}
async function askNotification(){if(!("Notification" in window))return alert("Notification nahi hai");
alert(await Notification.requestPermission()==="granted"?"🔔 Notification chalu":"Notification band");}
function notify(t,b){if("Notification" in window&&Notification.permission==="granted"&&document.hidden)new Notification(t,{body:b});}
let coins=+localStorage.getItem("coins")||0,xp=+localStorage.getItem("xp")||0;
function refreshBar(){coinBox.textContent=coins;levelBox.textContent=Math.floor(xp/100)+1;}
function addCoin(n){coins+=n;xp+=Math.max(n,0);localStorage.setItem("coins",coins);localStorage.setItem("xp",xp);refreshBar();}
window.addCoin=addCoin;
function dailyReward(){const t=new Date().toDateString();if(localStorage.getItem("dailyDay")===t)return alert("Already claimed today");
localStorage.setItem("dailyDay",t);addCoin(siteSettings.dailyCoins);showResult("🎁","Reward Claimed!","Coins: +"+siteSettings.dailyCoins);}
function spinWheel(){const t=new Date().toDateString();if(localStorage.getItem("spinDay")===t)return alert("Already spun today");
localStorage.setItem("spinDay",t);const w=[10,20,50,100,200][Math.floor(Math.random()*5)];addCoin(w);showResult("🎡","You Won!","Coins: +"+w);}
["🤥","🙄","☠️","♾️","👑","💎","🔥","😎"].forEach(e=>{const b=document.createElement("button");b.textContent=e;
b.style.cssText="font-size:44px;background:none;border:0";
b.onclick=()=>{if(coins<siteSettings.emojiPrice)return alert(siteSettings.emojiPrice+" coins needed");
addCoin(-siteSettings.emojiPrice);sendBigEmoji(e);};emojiList.appendChild(b);});
function saveProfile(){localStorage.setItem("profileName",pName.value);localStorage.setItem("profileEmail",pEmail.value);
localStorage.setItem("myPhone","+"+countryCode.value+pPhone.value.replace(/\D/g,"").replace(/^0+/,""));
if(window.saveProfileToFirebase)saveProfileToFirebase();alert("Saved");}
pName.value=localStorage.getItem("profileName")||"";pEmail.value=localStorage.getItem("profileEmail")||"";
pPhone.value=(localStorage.getItem("myPhone")||"").replace(/^\+\d+/,"");
profilePic.src=localStorage.getItem("profilePic")||"";if(profilePic.src)myStatusPic.innerHTML=`<img src="${profilePic.src}">`;
pPhoto.onchange=e=>{const r=new FileReader();r.onload=()=>{localStorage.setItem("profilePic",r.result);profilePic.src=r.result;};r.readAsDataURL(e.target.files[0]);};
refreshBar();
const featureNames=["Calculator","Coin Flip","Dice Roll","Random Number","Password Maker","Stopwatch","Timer","Counter","Note Pad","To Do List","Lucky Color","Lucky Number","Age Finder","BMI Check","Unit Convert","Text Reverse","Word Count","Emoji Rain","Motivation","Joke"];
for(let i=0;i<200;i++){const name=featureNames[i%20]+" "+(Math.floor(i/20)+1);
const b=document.createElement("button");b.textContent="⭐ "+name;b.onclick=()=>runFeature(name);featureGrid.appendChild(b);}
const games=[["chess","♟️ Chess"],["ball","⚽ Ball Tap"],["car","🏎️ Car"],["snake","🐍 Snake"],
["ttt","❌⭕ Tic Tac Toe"],["quiz","🧠 Quiz"],["memory","🃏 Memory"],["guess","🔢 Guess Number"]];
let gameIndex=0;
games.forEach(([id,name],i)=>{const b=document.createElement("button");b.className="gameTile";
b.innerHTML=name.replace(" ","<br>");b.onclick=()=>openGame(i);gameGrid.appendChild(b);});
[["🎡 Spin",spinWheel],["🎁 Daily Coin",dailyReward],["📲 App Install",installApp],["🏆 Leaderboard",()=>alert(board.innerText)]]
.forEach(([name,fn])=>{const b=document.createElement("button");b.className="gameTile";b.innerHTML=name.replace(" ","<br>");b.onclick=fn;gameGrid.appendChild(b);});
function openGame(i){gameIndex=(i+games.length)%games.length;gameHome.style.display="none";gameView.style.display="block";
resultBox.style.display="none";document.querySelectorAll(".gamePanel").forEach(p=>p.style.display="none");
const [id,name]=games[gameIndex];gameTitle.textContent=name;document.getElementById("panel-"+id).style.display="block";window.scrollTo(0,0);}
function closeGame(){gameView.style.display="none";gameHome.style.display="block";}
function stepGame(d){openGame(gameIndex+d);}
function showResult(e,t,s){resultEmoji.textContent=e;resultTitle.textContent=t;resultScore.textContent=s;
resultBox.style.display="block";resultBox.scrollIntoView({behavior:"smooth"});}
function restartGame(){resultBox.style.display="none";const id=games[gameIndex][0];
if(id==="chess")resetChess();if(id==="ball")startBall();if(id==="car")startCar();if(id==="snake")startSnake();
if(id==="ttt")resetTTT();if(id==="quiz")nextQuiz();if(id==="memory")startMemory();}