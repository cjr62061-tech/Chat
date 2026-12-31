screensBox.innerHTML = `
<style>
.waChatHead{display:flex;align-items:center;gap:10px;background:#f0f2f5;padding:10px 12px}
.waChatHead button{background:none;border:0;font-size:24px}.waChatHead .waAvatar{width:44px;height:44px}
.waChatHead div{flex:1}.waChatHead b{display:block}.waChatHead span{color:#666;font-size:13px}
#waMessages,#channelMsgs{flex:1;overflow-y:auto;padding:14px;background-size:cover}
.waBubble{max-width:78%;padding:9px 12px;border-radius:12px;margin:7px 0;box-shadow:0 1px 2px #0002;clear:both;word-break:break-word}
.waBubble.mine{background:#d9fdd3;float:right}.waBubble.other{background:#fff;float:left}
.waTick{color:#53bdeb;font-size:12px;float:right;margin-left:10px}
.datePill{width:max-content;margin:12px auto;background:#fff;padding:7px 16px;border-radius:10px;color:#555}
.lockNotice{max-width:92%;margin:12px auto;background:#fdf3c6;color:#333;text-align:center;padding:12px 16px;border-radius:12px}
.waInputBar{display:flex;gap:8px;align-items:center;padding:8px}
.waPill{flex:1;display:flex;align-items:center;gap:8px;background:#fff;border-radius:28px;padding:6px 14px}
.waPill input{flex:1;border:0;margin:0;outline:none;color:#111}.waPill button{background:none;border:0;font-size:23px}
.waMic{width:54px;height:54px;border:0;border-radius:50%;background:#111b21;color:#fff;font-size:24px}
#appearance,#settingsPage,#groupInfo{background:#fff}
.apHead{display:flex;align-items:center;gap:18px;padding:18px;font-size:26px;border-bottom:1px solid #eee}
.apHead button{background:none;border:0;font-size:28px}
.apRow{display:flex;align-items:center;gap:22px;padding:24px 22px;font-size:21px;cursor:pointer}
.apRow span{flex:1}.themeDots{display:none;padding:0 22px 20px;gap:14px;flex-wrap:wrap}
.themeDots button{width:58px;height:58px;border-radius:50%;border:3px solid #eee;font-size:26px}
.giTabs{display:flex;border-bottom:1px solid #eee}
.giTabs button{flex:1;background:none;border:0;padding:16px;font-size:18px;color:#666}
.giTabs button.on{color:#111;border-bottom:3px solid #111}
.giRow{display:flex;gap:22px;align-items:center;padding:20px 22px;font-size:19px;cursor:pointer}
.giRow div{flex:1}.giRow span{display:block;color:#666;font-size:15px;margin-top:4px}
.giIcon{font-size:26px;width:34px;text-align:center}
.switch{width:58px;height:34px;border-radius:20px;background:#ccc;border:0;position:relative;flex:none}
.switch::after{content:"";position:absolute;left:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#fff;transition:.2s}
.switch.on{background:#25d366}.switch.on::after{left:28px}
#chatMenu{position:absolute;right:10px;top:64px;background:#fff;color:#111;border-radius:18px;box-shadow:0 6px 28px #0004;z-index:60;width:min(86vw,340px);padding:10px 0;display:none}
#chatMenu button{display:block;width:100%;text-align:left;background:none;border:0;padding:17px 24px;font-size:19px;color:#111}
#chatMenu hr{border:0;border-top:1px solid #eee;margin:6px 0}
#featureScreen{inset:0;width:100%;height:100dvh;overflow-y:auto}
body:has(#featureScreen[style*="flex"]) .waFab,body:has(#featureScreen[style*="flex"]) #navBtns{display:none!important}
</style>

<div id="settingsPage" class="screen">
<div class="apHead"><button onclick="settingsPage.style.display='none'">⬅️</button>Settings <span style="flex:1"></span>🔍</div>
<div style="text-align:center;padding:22px"><div class="waAvatar" style="width:120px;height:120px;margin:auto;font-size:56px" id="setPic">👤</div>
<h2 id="setName">Naam ✔️</h2><p style="color:#666" id="setUser">@username</p></div>
<div class="apRow" onclick="alert('Premium jald aayega')"><span>💲 Subscriptions</span>›</div>
<div class="apRow" onclick="alert('Ye phone juda hai')"><span>💻 Linked devices</span>›</div>
<div class="apRow" onclick="settingsPage.style.display='none';showPage('profilePage')"><span>🔑 Account</span>›</div>
<div class="apRow" onclick="alert('Privacy: number sirf call ke liye')"><span>🔒 Privacy</span>›</div>
<div class="apRow" onclick="alert('Lists: Family, Lead, Important')"><span>📋 Lists</span>›</div>
<div class="apRow" onclick="openAppearance()"><span>💬 Chats</span>›</div>
<div class="apRow" onclick="openAppearance()"><span>🎨 Appearance</span>›</div>
<div class="apRow" onclick="newEvent()"><span>📅 Events</span>›</div>
<div class="apRow" onclick="askNotification()"><span>🔔 Notifications</span>›</div></div>

<div id="appearance" class="screen">
<div class="apHead"><button onclick="appearance.style.display='none'">⬅️</button>Appearance</div>
<div class="apRow" onclick="toggleDots('chatThemeDots')"><span>▭ Default chat theme</span>🖼️</div>
<div class="themeDots" id="chatThemeDots">
<button style="background:#005c4b" onclick="setTheme('#005c4b','#128c7e','#0b141a')"></button>
<button style="background:#7c3aed" onclick="setTheme('#7c3aed','#7c3aed','#17102b')"></button>
<button style="background:#2563eb" onclick="setTheme('#2563eb','#2563eb','#0b1220')"></button>
<button style="background:#db2777" onclick="setTheme('#db2777','#db2777','#220a16')"></button>
<button style="background:#fff" onclick="setTheme('#d9fdd3','#128c7e','#ffffff')"></button></div>
<div class="apRow" onclick="toggleDots('iconDots')"><span>⊞ App icon</span><span id="appIconShow" style="flex:none">🟢</span></div>
<div class="themeDots" id="iconDots"><button onclick="setIcon('🟢')">🟢</button><button onclick="setIcon('💬')">💬</button>
<button onclick="setIcon('👑')">👑</button><button onclick="setIcon('🔥')">🔥</button></div>
<div class="apRow" onclick="toggleDots('appThemeDots')"><span>🎨 App theme</span>🟢</div>
<div class="themeDots" id="appThemeDots">
<button style="background:#d9fdd3" onclick="setTheme('#005c4b','#128c7e','#0b141a')"></button>
<button style="background:#bfdbfe" onclick="setTheme('#1d4ed8','#2563eb','#eff6ff')"></button>
<button style="background:#111" onclick="setTheme('#333','#111','#000')"></button></div></div>

<div id="waChatScreen" class="screen">
<div class="waChatHead" onclick="openGroupInfo(event)"><button onclick="waChatScreen.style.display='none'">⬅️</button>
<div class="waAvatar" id="waChatAvatar">👤</div><div><b id="waChatName">Naam ✔️</b><span id="waChatSub">online</span></div>
<button onclick="setWallpaper()">🖼️</button><button onclick="directCall(currentNum,true)">📹</button>
<button onclick="directCall(currentNum,false)">📞</button><button onclick="toggleChatMenu(event)">⋮</button></div>
<div id="chatMenu">
<button onclick="menuDo('info')">Group info</button>
<button onclick="menuDo('media')">Group media</button>
<button onclick="menuDo('search')">Search</button>
<button onclick="menuDo('mute')" id="muteBtn">Mute notifications</button>
<button onclick="menuDo('disappear')">Disappearing messages</button>
<button onclick="menuDo('theme')">Chat theme</button><hr>
<button onclick="menuDo('more')">More <span style="float:right">▸</span></button>
<div id="moreMenu" style="display:none">
<button onclick="menuDo('clear')">Clear chat</button>
<button onclick="menuDo('export')">Export chat</button>
<button onclick="menuDo('shortcut')">Add shortcut</button><hr>
<button onclick="menuDo('report')">Report</button>
<button onclick="menuDo('leave')">Leave group</button>
</div></div>
<div id="waMessages"></div>
<div class="waInputBar"><div class="waPill"><button onclick="waMsgInput.value+='😀'">😀</button>
<input id="waMsgInput" placeholder="Message"><button onclick="photo.click()">📎</button>
<button onclick="waChatScreen.style.display='none';showPage('cameraPage')">📷</button></div>
<button class="waMic" id="waMicBtn" onclick="waMicOrSend()">🎤</button></div></div>
<div id="groupInfo" class="screen">
<div class="waChatHead" style="background:#fff">
<button onclick="groupInfo.style.display='none'">⬅️</button>
<div class="waAvatar" id="giAvatar">👥</div><div><b id="giName">Group</b></div>
<button onclick="alert('Media, links aur docs')">🖼️</button><button onclick="shareGroup()">▦</button><button>⋮</button></div>
<div style="display:flex;text-align:center;padding:18px 10px">
<div style="flex:1" onclick="directCall(currentNum,true)"><div class="waAvatar" style="margin:auto;background:#f0f0f0">📹</div>Call</div>
<div style="flex:1" onclick="groupInfo.style.display='none';showPage('waPage');showWaTab('waUpdates',document.querySelectorAll('.waBottom button')[2])"><div class="waAvatar" style="margin:auto;background:#f0f0f0">⭕</div>Status</div>
<div style="flex:1" onclick="shareGroup()"><div class="waAvatar" style="margin:auto;background:#f0f0f0">🔗</div>Share</div>
<div style="flex:1" onclick="giSearch.focus()"><div class="waAvatar" style="margin:auto;background:#f0f0f0">🔍</div>Search</div></div>
<div class="waRow" onclick="editLists()"><div style="font-size:28px">🗂️</div>
<div class="waRowText"><b id="giListsTitle">Added to 8 lists</b>
<span id="giLists">Lead, Follow up, Important, Order complete, Paid, Pending payment, New order, New customer</span></div></div>
<div class="giTabs"><button id="giTabM" onclick="giTab('members')">Members</button>
<button id="giTabS" class="on" onclick="giTab('settings')">Settings</button></div>
<div id="giMembersBox" style="display:none">
<div style="display:flex;align-items:center;padding:16px"><span style="flex:1;color:#666" id="giCount">1 member</span>🔍
<input id="giSearch" placeholder="Search" style="flex:1;margin:0 0 0 10px" oninput="drawMembers()"></div>
<div class="waRow" onclick="addMember()"><div class="waAvatar" style="background:#111">👤＋</div>Add members</div>
<div class="waRow" onclick="addMembersToContacts()"><div class="waAvatar" style="background:#111">🗂️</div>Add members to contacts</div>
<div id="giMembers"></div></div>
<div id="giSettings">
<p style="padding:16px 22px 0;color:#666">Settings</p>
<div class="giRow" onclick="giPermissions()"><div class="giIcon">⚙️</div><div>Group permissions</div></div>
<div class="giRow" onclick="giPick('notif','Notifications',['All','Mentions only','Off'])"><div class="giIcon">🔔</div><div>Notifications<span id="giNotif">All</span></div></div>
<div class="giRow" onclick="giPick('media','Media visibility',['Default','Yes','No'])"><div class="giIcon">🖼️</div><div>Media visibility<span id="giMedia">Default</span></div></div>
<div class="giRow" onclick="alert('🔒 Messages and calls are end-to-end encrypted. Learn more')"><div class="giIcon">🔒</div><div>Encryption<span>Messages and calls are end-to-end encrypted. Learn more</span></div></div>
<div class="giRow" onclick="giPick('disappear','Disappearing messages',['Off','24 hours','7 days','90 days'])"><div class="giIcon">🕐</div><div>Disappearing messages<span id="giDisappear">Off</span></div></div>
<div class="giRow"><div class="giIcon">🔐</div><div>Chat lock<span>Lock and hide this chat on this device.</span></div>
<button class="switch" id="giLock" onclick="giToggleLock(this)"></button></div>
<div class="giRow" onclick="giPick('restricted','Restricted chat',['Off','On'])"><div class="giIcon">🛡️</div><div>Restricted chat<span id="giRestricted">Off</span></div></div>
<div class="giRow" onclick="renameGroup()"><div class="giIcon">✏️</div><div>Group naam badlo</div></div>
<div class="giRow" onclick="giSimilar()" style="border-top:8px solid #f0f0f0">
<div class="waAvatar" style="background:#111">👥</div>
<div>Create a similar group<span>Start with the same members that you can add or remove.</span></div></div>
<div class="giRow" onclick="leaveGroup()"><div class="giIcon">🚪</div><div style="color:#ef4444">Leave group</div></div>
</div></div>

<div id="selectContact" class="screen" style="background:#fff">
<div class="waChatHead" style="background:#fff"><button onclick="selectContact.style.display='none'">⬅️</button>
<div><b>Select contact</b><span id="scCount">0 contacts</span></div><button>🔍</button><button>⋮</button></div>
<div class="waRow" onclick="newGroup()"><div class="waAvatar" style="background:#111">👥</div>New group</div>
<div class="waRow" onclick="newContact()"><div class="waAvatar" style="background:#111">👤</div><span style="flex:1">New contact</span>▦</div>
<div class="waRow" onclick="newEvent()"><div class="waAvatar" style="background:#111">📅</div>New event</div>
<div class="waRow" onclick="newBroadcast()"><div class="waAvatar" style="background:#111">📢</div>New business broadcast</div>
<p style="padding:16px;color:#666">Contacts on WhatsApp</p><div id="scContacts"></div></div>

<div id="channelScreen" class="screen">
<div class="waChatHead"><button onclick="channelScreen.style.display='none'">⬅️</button><div class="waAvatar">📢</div>
<div><b id="channelTitle">Channel</b><span>channel</span></div>
<button id="followBtn" onclick="followChannel()" style="font-size:15px;background:#d9fdd3;border-radius:18px;padding:8px 12px">Follow</button></div>
<div id="channelMsgs"></div>
<div class="waInputBar" id="channelPostBar"><div class="waPill"><input id="channelInput" placeholder="Channel post"></div>
<button class="waMic" onclick="postChannel()">➤</button></div></div>

<div id="incomingCall" style="display:none;position:fixed;inset:0;z-index:99;background:#111b21;color:#fff;flex-direction:column;align-items:center;justify-content:center;gap:16px">
<div style="font-size:90px">👤</div><h1 id="incomingName" style="margin:0">Naam</h1>
<p id="incomingType">📞 Call aa rahi hai</p>
<div style="display:flex;gap:40px;margin-top:30px">
<button onclick="rejectCall()" style="width:76px;height:76px;border:0;border-radius:50%;background:#ef4444;color:#fff;font-size:34px">📞</button>
<button onclick="acceptCall()" style="width:76px;height:76px;border:0;border-radius:50%;background:#25d366;color:#fff;font-size:34px">📞</button>
</div><p>Laal kato, hara uthao</p></div>

<div id="featureScreen" class="screen" style="background:#fff;z-index:300">
<div class="waChatHead" style="background:#fff">
<button onclick="featureScreen.style.display='none'">⬅️</button>
<div><b id="featureTitle">Feature</b><span>andar ke feature</span></div>
<button onclick="featureScreen.style.display='none'">✖️</button></div>
<div style="padding:18px">
<div id="featureBody" class="card" style="background:#f7f7f7;color:#111"></div>
<h3>➕ Aur feature</h3>
<div class="featureGrid" id="featureMore" style="padding:0"></div>
</div></div>

<div id="subScreen" class="screen" style="background:#fff;z-index:400">
<div class="waChatHead" style="background:#fff">
<button onclick="subBack()">⬅️</button>
<div><b id="subTitle">Feature</b><span>andar ka div</span></div>
<button onclick="subForward()">➡️</button>
<button onclick="subCloseAll()">✖️</button></div>
<div style="padding:18px">
<div class="card" style="background:#f7f7f7;color:#111;text-align:center">
<div style="font-size:64px" id="subEmoji">⭐</div>
<h2 id="subResult">Chalu karne ke liye neeche dabao</h2>
<button class="bigbtn" id="subRun">▶️ Chalu Karo</button>
<button class="bigbtn" onclick="subBack()">⬅️ Peeche, feature pe</button></div>
<h3>➕ Isi ke aur feature</h3>
<div class="featureGrid" id="subMore" style="padding:0"></div>
</div></div>
`;