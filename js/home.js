homeBox.innerHTML = `
<style>
#msgs{height:52vh;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--card);border-radius:14px;padding:12px;scroll-behavior:smooth}
.bubble{background:var(--bubble);padding:9px 12px;border-radius:12px;margin:8px 0;max-width:85%;word-break:break-word}
.systemMsg{background:linear-gradient(135deg,#f59e0b,#ef4444);padding:16px;border-radius:16px;margin:12px 0;text-align:center;font-size:18px;border:2px dashed #fff}
.bigEmoji{font-size:84px}.inputRow{display:flex;gap:6px;align-items:center;margin-top:8px}.inputRow input{flex:1;margin:0}
.roundBtn{width:52px;height:52px;border:0;border-radius:50%;background:#1f2c34;color:#fff;font-size:22px;flex:none}
.sendBtn{background:#25d366;color:#000}
</style>
<section id="chatPage" class="active"><h2>🌍 International Chat</h2>
<div id="adminSendBox" style="display:none" class="card"><h3>👑 Admin System Message</h3>
<input id="adminMsgInput" placeholder="Advertisement ya imp message">
<input id="adminLinkInput" placeholder="Link, khaali bhi chalega">
<button class="bigbtn" onclick="adminSystemSend()">📢 Sabko Bhejo, 40 Second</button></div>
<div id="msgs"></div>
<div id="camMenu" style="display:none"><button class="bigbtn" onclick="photo.click()">🖼️ Upload</button>
<button class="bigbtn" onclick="openInputCamera()">📸 Camera Se Kheecho</button></div>
<div id="emojiShop" style="display:none" class="card"><b>⭐ Special Emoji</b><br><span id="emojiList"></span></div>
<div class="inputRow"><button class="roundBtn" onclick="toggleBox('camMenu')">📷</button>
<input id="msgInput" placeholder="Message, emoji, GIF, photo paste">
<button class="roundBtn" onclick="toggleBox('emojiShop')">⭐</button>
<button class="roundBtn" id="voiceBtn">🎤</button><button class="roundBtn sendBtn" id="sendBtn">➤</button></div>
<input id="photo" type="file" accept="image/*,image/gif" hidden>
<video id="inputCam" autoplay playsinline style="display:none"></video>
<button class="bigbtn" id="inputCamBtn" style="display:none" onclick="snapInputCamera()">📸 Photo Bhejo</button>
<button class="bigbtn" onclick="askNotification()">🔔 Notification Chalu Karo</button>
<button class="bigbtn" id="installBtn" style="display:none; width:100%; margin-top:10px;">
  📲 App Install Karo
</button> </section>
`;