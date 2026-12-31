whatsappBox.innerHTML = `
<style>
#waPage{background:#fff;color:#111;padding:0;margin:-16px;min-height:100vh}
.waHead{display:flex;align-items:center;padding:18px 16px 8px}.waHead h2{flex:1;margin:0;font-size:30px}
.waHead button{background:none;border:0;font-size:26px;margin-left:14px}
.waSearch{margin:10px 16px;background:#f0f0f0;border-radius:28px;padding:13px 18px;display:flex;gap:10px}
.waSearch input{flex:1;border:0;background:none;margin:0;padding:0;outline:none;color:#111}
.waRow{display:flex;gap:14px;align-items:center;padding:13px 16px;cursor:pointer}
.waAvatar{width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;flex:none;overflow:hidden}
.waAvatar img{width:100%;height:100%;object-fit:cover}
.waRowText{flex:1;min-width:0}.waRowText b{display:block;font-size:18px}.waRowText span{color:#666;display:block}
.waFab{position:fixed;right:18px;bottom:96px;width:64px;height:64px;border:0;border-radius:20px;background:#111;color:#fff;font-size:28px;z-index:8}
.waBottom{display:flex;background:#fff;border-top:1px solid #eee;position:sticky;bottom:0;z-index:7;padding:8px 0}
.waBottom button{flex:1;background:none;border:0;font-size:15px;color:#111}
.waBottom .on span{background:#d9fdd3;border-radius:18px;padding:4px 22px}
.waTab{display:none;padding-bottom:20px}.waTab.on{display:block}
#waPage .card{background:#f7f7f7;color:#111;margin:12px 16px}#waPage input{background:#fff;color:#111;border:1px solid #ddd}
.statusCards{display:flex;gap:12px;overflow-x:auto;padding:6px 16px}
.statusCard{min-width:128px;height:190px;background:#f7f7f7;border:1px solid #eee;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:14px;text-align:center;position:relative}
.statusCard .waAvatar{width:76px;height:76px;margin-bottom:auto;margin-top:26px}
.plusBadge{position:absolute;right:22px;top:82px;width:34px;height:34px;border-radius:50%;background:#111;color:#fff;font-size:24px}
.statusRow{display:flex;gap:12px;overflow-x:auto;padding:10px 16px}.statusDot{text-align:center;min-width:80px;color:#111}
.statusDot img{width:66px;height:66px;border-radius:50%;border:3px solid #25d366;object-fit:cover}
.featureGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 16px}
.featureGrid button{padding:16px 6px;border:0;border-radius:14px;background:#f0f2f5;color:#111}
canvas{background:var(--card);border-radius:16px;width:100%}
</style>
<section id="waPage">
<div id="waChats" class="waTab on">
<div class="waHead"><h2>WhatsApp</h2><button onclick="showPage('cameraPage')">📷</button><button onclick="openSettings()">⋮</button></div>
<div class="waSearch">🔍<input id="waSearchInput" placeholder="Search..." oninput="drawWaChats()"></div>
<div id="waChatList"></div>
<div class="card"><h3>👨‍👩‍👧 Number / Group Save</h3>
<input id="contactName" placeholder="Naam"><input id="contactNumber" placeholder="+91 ke saath number, group me khaali">
<button class="bigbtn" onclick="saveContact()">💾 Save</button></div></div>
<div id="waCalls" class="waTab"><div class="waHead"><h2>Calls</h2></div><div id="waCallList"></div>
<div class="card"><video id="remoteVideo" autoplay playsinline></video><video id="localVideo" autoplay playsinline muted></video>
<input id="callCode" placeholder="Call code">
<button class="bigbtn" onclick="createCall(true)">📹 Video Call Banao</button>
<button class="bigbtn" onclick="createCall(false)">📞 Voice Call Banao</button>
<button class="bigbtn" onclick="joinCall()">✅ Join</button><button class="bigbtn" onclick="endCall()">❌ Kato</button><p id="callMsg"></p></div></div>
<div id="waUpdates" class="waTab">
<div class="waHead"><h2>Updates</h2><button>🔍</button><button onclick="openSettings()">⋮</button></div>
<h3 style="padding:0 16px;font-size:24px">Status</h3>
<div class="statusCards">
<div class="statusCard" onclick="createChannel()"><div class="waAvatar" style="background:#eee">💬</div>Add channel status</div>
<div class="statusCard" onclick="statusFile.click()"><div class="waAvatar" id="myStatusPic">👤</div><div class="plusBadge">＋</div>Add status</div>
<div class="statusCard"><div class="waAvatar" style="background:#eee">🙈</div>Hidden</div></div>
<div class="statusRow" id="statusRow"></div>
<button class="bigbtn" style="margin:16px;width:calc(100% - 32px)" onclick="boostStatus()">📢 Boost status</button>
<div class="card"><input id="statusText" placeholder="Status text emoji">
<label>🖼️ Photo Video GIF Sound <input id="statusFile" type="file" accept="image/*,video/*,audio/*"></label>
<button class="bigbtn" onclick="statusGif()">🎞️ GIF Link</button>
<button class="bigbtn" id="statusVoiceBtn">🎤 Sound Status</button>
<button class="bigbtn" onclick="boostStatus()">📢 Boost status</button>
<div class="card"><input id="statusText" placeholder="Status text emoji">
<label>🖼️ Photo Video GIF Sound <input id="statusFile" type="file" accept="image/*,video/*,audio/*"></label>
<button class="bigbtn" onclick="statusGif()">🎞️ GIF Link</button>
<button class="bigbtn" id="statusVoiceBtn">🎤 Sound Status</button>
<button class="bigbtn" id="statusBtn">Status Lagao</button></div>
<h3 style="padding:0 16px;font-size:24px">Channels</h3><div id="channelList"></div>
<button class="bigbtn" style="margin:16px;width:calc(100% - 32px)" onclick="createChannel()">📢 Apna Channel Banao</button></div>
<div id="waTools" class="waTab"><div class="waHead"><h2>Tools</h2></div>
<div class="card"><button class="bigbtn" onclick="openSettings()">⚙️ Settings</button>
<button class="bigbtn" onclick="openAppearance()">🎨 Appearance</button>
<button class="bigbtn" onclick="dailyReward()">🎁 Roz Coin</button></div>
<h3 style="padding:0 16px">⭐ 200 Feature</h3><div class="featureGrid" id="featureGrid"></div></div>
<button class="waFab" onclick="openSelect()">💬＋</button>
<div class="waBottom">
<button class="on" onclick="showWaTab('waChats',this)"><span>💬</span><br>Chats</button>
<button onclick="showWaTab('waCalls',this)"><span>📞</span><br>Calls</button>
<button onclick="showWaTab('waUpdates',this)"><span>⭕</span><br>Updates</button>
<button onclick="showWaTab('waTools',this)"><span>🏪</span><br>Tools</button></div></section>
`;