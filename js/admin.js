profilePage.insertAdjacentHTML("beforeend", `
<style>
.adminGrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.adminTile{padding:20px 6px;border:0;border-radius:18px;background:#1f2c34;color:#fff;font-size:16px}
.userRow{background:#1f2c34;border-radius:14px;padding:12px;margin:8px 0;color:#fff}
.userRow button{border:0;border-radius:10px;padding:9px 12px;margin:6px 4px 0 0;color:#fff}
</style>
<div class="card" id="adminPanel" style="display:none;border:2px solid #f59e0b">
<h3>👑 Admin Panel</h3><p id="adminStats"></p>
<div class="card"><h4>🔍 User Dhundo</h4>
<input id="adminSearch" placeholder="Naam, email ya number likho" oninput="drawAdminUsers()"></div>
<div class="card"><h4>👥 Saare User</h4><div id="adminUsers"></div></div>
<div class="card"><h4>🚫 Ban List</h4><div id="bannedUsers"></div></div>
<div class="card"><h4>🛡️ Block List</h4><div id="blockedUsers"></div></div>
<div class="card"><h4>📢 Admin Status, Sabko Jayega</h4>
<input id="adminStatusText" placeholder="Status likho, emoji bhi">
<label>🖼️ Photo Video GIF Audio <input id="adminStatusFile" type="file" accept="image/*,video/*,audio/*"></label>
<button class="bigbtn" onclick="adminStatusGif()">🎞️ GIF Link Se</button>
<button class="bigbtn" id="adminStatusVoice">🎤 Voice Status</button>
<button class="bigbtn" onclick="postAdminStatus()">📢 Sabko Bhejo</button></div>
<div class="adminGrid">
<button class="adminTile" onclick="adminSystemSend()">📢<br>System Ad</button>
<button class="adminTile" onclick="loadAdmin()">🔄<br>Ginti</button>
<button class="adminTile" onclick="adminClearChat()">🗑️<br>Chat Saaf</button>
<button class="adminTile" onclick="adminClearStatus()">⭕<br>Status Saaf</button>
<button class="adminTile" onclick="adminDeleteChannel()">📢<br>Channel Delete</button>
<button class="adminTile" onclick="adminSettings()">⚙️<br>Site Setting</button>
<button class="adminTile" onclick="adminGiftAll()">🎁<br>Sabko Coin</button>
<button class="adminTile" onclick="adminExport()">📥<br>Data Download</button>
</div></div>
`);