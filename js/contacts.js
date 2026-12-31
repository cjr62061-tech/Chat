function getContacts(){return JSON.parse(localStorage.getItem("contacts")||"[]");}
function saveContact(){const n=contactName.value.trim();let num=contactNumber.value.replace(/[^\d+]/g,"");
if(num&&!num.startsWith("+"))num="+91"+num.replace(/^0+/,"");
if(!n)return alert("Naam likho");
const l=getContacts();l.push({n,num});localStorage.setItem("contacts",JSON.stringify(l));contactName.value="";contactNumber.value="";drawWaChats();}
const avatarColors=["#d9fdd3","#fbcfe8","#bfdbfe","#fef3c7","#ddd6fe","#fecaca"];
function drawWaChats(){const q=(waSearchInput.value||"").toLowerCase();waChatList.innerHTML="";waCallList.innerHTML="";
getContacts().filter(c=>c.n.toLowerCase().includes(q)).forEach((c,i)=>{
waChatList.innerHTML+=`<div class="waRow" onclick="openWaChat('${c.num}','${c.n}')">
<div class="waAvatar" style="background:${avatarColors[i%6]}">${c.num?"👤":"👥"}</div>
<div class="waRowText"><b>${c.n}</b><span>${c.num||"Group"}</span></div></div>`;
if(c.num)waCallList.innerHTML+=`<div class="waRow"><div class="waAvatar">👤</div>
<div class="waRowText"><b>${c.n}</b><span>${c.num}</span></div>
<button onclick="directCall('${c.num}',false)" style="background:none;border:0;font-size:24px">📞</button>
<button onclick="directCall('${c.num}',true)" style="background:none;border:0;font-size:24px">📹</button></div>`;});
drawShortcuts();}
let currentGroup="",currentNum="";
function openWaChat(num,name){currentNum=num;
const room=num==="self"?"self_"+(localStorage.getItem("uid")||"me"):num?"num_"+num.replace(/\D/g,""):"group_"+name.replace(/\s/g,"_");
currentGroup=num?"":name;setRoom(room);waChatName.textContent=name+" ✔️";
waChatSub.textContent=num==="self"?"Message yourself":num||"group";
waChatAvatar.textContent=num&&num!=="self"?"👤":"👥";waChatScreen.style.display="flex";watchPrivate(room,waMessages);}
waMsgInput.oninput=()=>waMicBtn.textContent=waMsgInput.value.trim()?"➤":"🎤";
waMsgInput.onkeydown=e=>{if(e.key==="Enter")waMicOrSend();};
function waMicOrSend(){const t=waMsgInput.value.trim();if(t){waMsgInput.value="";waMicBtn.textContent="🎤";sendPrivate(t);}else toggleVoice("private",waMicBtn);}
function setWallpaper(){const u=prompt("Wallpaper photo ka link chipkao");if(u){waMessages.style.backgroundImage=`url(${u})`;localStorage.setItem("wallpaper",u);}}
const savedWall=localStorage.getItem("wallpaper");if(savedWall)waMessages.style.backgroundImage=`url(${savedWall})`;
function openSelect(){selectContact.style.display="flex";drawSelect();}
function drawSelect(){const l=getContacts();scCount.textContent=l.length+" contacts";
scContacts.innerHTML=`<div class="waRow" onclick="selectContact.style.display='none';openWaChat('self','Me (You)')">
<div class="waAvatar">👤</div><div class="waRowText"><b>Me (You)</b><span>Message yourself</span></div></div>`;
l.forEach((c,i)=>scContacts.innerHTML+=`<div class="waRow" onclick="selectContact.style.display='none';openWaChat('${c.num}','${c.n}')">
<div class="waAvatar" style="background:${avatarColors[i%6]}">${c.num?"👤":"👥"}</div>
<div class="waRowText"><b>${c.n}</b><span>${c.num||"Group"}</span></div></div>`);}
function newGroup(){const n=prompt("Group naam");if(!n)return;const l=getContacts();l.push({n,num:""});
localStorage.setItem("contacts",JSON.stringify(l));drawSelect();drawWaChats();}
function newContact(){const n=prompt("Naam");if(!n)return;let num=prompt("Number +91 ke saath")||"";
num=num.replace(/[^\d+]/g,"");if(num&&!num.startsWith("+"))num="+91"+num.replace(/^0+/,"");
if(num.replace(/\D/g,"").length<10)return alert("Sahi number");
const l=getContacts();l.push({n,num});localStorage.setItem("contacts",JSON.stringify(l));drawSelect();drawWaChats();}
function newEvent(){const e=prompt("Event kya, kab?");if(e)alert("📅 Save: "+e);}
async function newBroadcast(){const t=prompt("Sabko kya bhejna hai?");if(!t)return;
for(const c of getContacts())if(c.num)await sendToRoom("num_"+c.num.replace(/\D/g,""),t);alert("📢 Sabko gaya");}
function giKey(){return "gi_"+(currentGroup||currentNum||"chat");}
function giData(){return JSON.parse(localStorage.getItem(giKey())||"{}");}
function giSave(d){localStorage.setItem(giKey(),JSON.stringify(d));}
function getMembers(){return JSON.parse(localStorage.getItem("members_"+currentGroup)||"[]");}
function openGroupInfo(e){if(e&&e.target.tagName==="BUTTON")return;
giName.textContent=(currentGroup||waChatName.textContent.replace(" ✔️",""));
giAvatar.textContent=currentGroup?"👥":"👤";
const d=giData();giNotif.textContent=d.notif||"All";giMedia.textContent=d.media||"Default";
giDisappear.textContent=d.disappear||"Off";giRestricted.textContent=d.restricted||"Off";
giLock.classList.toggle("on",!!d.lock);
const lists=localStorage.getItem("lists_"+currentGroup);
if(lists){giLists.textContent=lists;giListsTitle.textContent="Added to "+lists.split(",").length+" lists";}
drawMembers();giTab("settings");groupInfo.style.display="flex";}
function drawMembers(){const q=((document.getElementById("giSearch")||{}).value||"").toLowerCase();
const me=localStorage.getItem("profileName")||"You";
const list=[{n:"You",s:me,admin:true},...getMembers()];
giCount.textContent=list.length+" members";giMembers.innerHTML="";
list.filter(m=>m.n.toLowerCase().includes(q)).forEach(m=>{
giMembers.innerHTML+=`<div class="waRow"><div class="waAvatar">👤</div>
<div class="waRowText"><b>${m.n}</b><span>${m.s||""}</span></div>
${m.admin?'<span style="background:#f0f0f0;padding:7px 12px;border-radius:8px;color:#555">Group Admin</span>':""}</div>`;});}
function addMember(){const n=prompt("Member ka naam ya number");if(!n)return;
const l=getMembers();l.push({n,s:"",admin:false});
localStorage.setItem("members_"+currentGroup,JSON.stringify(l));drawMembers();}
function addMembersToContacts(){const c=getContacts();let added=0;
getMembers().forEach(m=>{let num=m.n.replace(/[^\d+]/g,"");
if(num&&!num.startsWith("+"))num="+91"+num.replace(/^0+/,"");
if(num.replace(/\D/g,"").length>=10&&!c.some(x=>x.num===num)){c.push({n:m.n,num});added++;}});
localStorage.setItem("contacts",JSON.stringify(c));drawWaChats();alert(added+" member contacts me gaye");}
function giTab(t){giMembersBox.style.display=t==="members"?"block":"none";
giSettings.style.display=t==="settings"?"block":"none";
giTabM.classList.toggle("on",t==="members");giTabS.classList.toggle("on",t==="settings");}
function giPick(key,title,opts){const c=prompt(title+"\n"+opts.map((o,i)=>i+1+". "+o).join("\n")+"\nNumber likho");
const v=opts[+c-1];if(!v)return;const d=giData();d[key]=v;giSave(d);openGroupInfo({target:{}});}
function giToggleLock(btn){const d=giData();
if(!d.lock){const pin=prompt("Chat lock PIN banao, 4 number");if(!pin)return;d.lock=pin;alert("🔐 Chat lock lag gaya");}
else{const pin=prompt("PIN daalo, lock khulega");if(pin!==d.lock)return alert("Galat PIN");d.lock="";}
giSave(d);btn.classList.toggle("on",!!d.lock);}
function giPermissions(){const c=prompt("Group permissions\n1. Sab message bheje\n2. Sirf admin bheje\nNumber likho");
if(c==="1"||c==="2"){const d=giData();d.onlyAdmin=c==="2";giSave(d);alert(c==="2"?"Sirf admin bhejega":"Sab bhej sakte hain");}}
function giSimilar(){const n=prompt("Naye group ka naam",giName.textContent+" 2");if(!n)return;
const l=getContacts();l.push({n,num:""});localStorage.setItem("contacts",JSON.stringify(l));
drawWaChats();groupInfo.style.display="none";alert("Group ban gaya");}
function editLists(){const l=prompt("Lists, comma laga ke",giLists.textContent);if(!l)return;
localStorage.setItem("lists_"+currentGroup,l);openGroupInfo({target:{}});}
function renameGroup(){const n=prompt("Naya group naam",currentGroup);if(!n)return;
const c=getContacts().map(x=>x.n===currentGroup&&!x.num?{...x,n}:x);
localStorage.setItem("contacts",JSON.stringify(c));currentGroup=n;
waChatName.textContent=n+" ✔️";drawWaChats();openGroupInfo({target:{}});}
function shareGroup(){const link=location.href+"#group_"+(currentGroup||"").replace(/\s/g,"_");
if(navigator.share)navigator.share({title:currentGroup,text:"Mere group me aao",url:link});
else prompt("Link copy karo",link);}
function leaveGroup(){if(!confirm("Group chhod du?"))return;
localStorage.setItem("contacts",JSON.stringify(getContacts().filter(x=>x.n!==currentGroup)));
groupInfo.style.display="none";waChatScreen.style.display="none";drawWaChats();}
function toggleChatMenu(e){e.stopPropagation();
const d=giData();muteBtn.textContent=d.mute?"Unmute notifications":"Mute notifications";
chatMenu.style.display=chatMenu.style.display==="block"?"none":"block";}
document.addEventListener("click",e=>{if(!chatMenu.contains(e.target))chatMenu.style.display="none";});
function drawShortcuts(){const list=JSON.parse(localStorage.getItem("shortcuts")||"[]");
let box=document.getElementById("shortcutRow");
if(!box){box=document.createElement("div");box.id="shortcutRow";
box.style.cssText="display:flex;gap:10px;overflow-x:auto;padding:10px 16px";waChatList.before(box);}
box.innerHTML=list.map(n=>`<button onclick="openWaChat('','${n}')"
style="border:0;background:#d9fdd3;border-radius:20px;padding:10px 16px;white-space:nowrap">📌 ${n}</button>`).join("");}
function menuDo(what){if(what!=="more")chatMenu.style.display="none";const d=giData();
if(what==="info")openGroupInfo({target:{}});
if(what==="media"){const imgs=[...waMessages.querySelectorAll("img")];
if(!imgs.length)return alert("Is chat me photo nahi hai");
alert("🖼️ Group media: "+imgs.length+" photo");imgs[0].scrollIntoView({behavior:"smooth"});}
if(what==="search"){const q=prompt("Chat me kya dhundna hai?");if(!q)return;let found=0;
[...waMessages.querySelectorAll(".waBubble")].forEach(b=>{
const hit=b.textContent.toLowerCase().includes(q.toLowerCase());
b.style.outline=hit?"3px solid #f59e0b":"";if(hit){found++;b.scrollIntoView({behavior:"smooth"});}});
alert(found?found+" message mile":"Kuch nahi mila");}
if(what==="mute"){d.mute=!d.mute;giSave(d);alert(d.mute?"🔕 Notifications band":"🔔 Notifications chalu");}
if(what==="disappear")giPick("disappear","Disappearing messages",["Off","24 hours","7 days","90 days"]);
if(what==="theme")openAppearance();
if(what==="more")moreMenu.style.display=moreMenu.style.display==="block"?"none":"block";
if(what==="clear"){if(confirm("Chat saaf karu? Sirf tumhare phone se udegi"))waMessages.innerHTML="";}
if(what==="export"){const a=document.createElement("a");
a.href=URL.createObjectURL(new Blob([waMessages.innerText],{type:"text/plain"}));a.download="chat.txt";a.click();}
if(what==="shortcut"){const list=JSON.parse(localStorage.getItem("shortcuts")||"[]");
const name=currentGroup||waChatName.textContent.replace(" ✔️","");
if(!list.includes(name))list.push(name);localStorage.setItem("shortcuts",JSON.stringify(list));
alert("📌 Shortcut ban gaya: "+name);drawShortcuts();}
if(what==="report"){const why=prompt("Report kyun kar rahe ho?\n1. Spam\n2. Galat message\n3. Dhokha\nNumber ya wajah likho");
if(!why)return;if(window.reportToAdmin)reportToAdmin(currentGroup||currentNum,why);
alert("🚩 Report admin ko chali gayi");}
if(what==="leave")leaveGroup();}
drawWaChats();