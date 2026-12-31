profileBox.innerHTML = `
<section id="profilePage"><h2>👤 Profile</h2>
<img id="profilePic" style="width:110px;height:110px;border-radius:50%;object-fit:cover;background:#1f2c34">
<input id="pName" placeholder="Naam"><input id="pEmail" placeholder="Email">
<select id="countryCode">
<option value="91">🇮🇳 India +91</option><option value="1">🇺🇸 America +1</option>
<option value="44">🇬🇧 England +44</option><option value="971">🇦🇪 Dubai +971</option>
<option value="92">🇵🇰 Pakistan +92</option><option value="880">🇧🇩 Bangladesh +880</option>
<option value="977">🇳🇵 Nepal +977</option><option value="94">🇱🇰 Sri Lanka +94</option></select>
<input id="pPhone" placeholder="Apna number, bina code ke">
<label>🖼️ Photo <input id="pPhoto" type="file" accept="image/*"></label>
<button class="bigbtn" onclick="saveProfile()">💾 Save</button>
<p>🪙 <span id="coinBox">0</span> ⭐ Level <span id="levelBox">1</span></p>
<button class="bigbtn" onclick="openSettings()">⚙️ Settings</button>
<button class="bigbtn" onclick="openAppearance()">🎨 Appearance</button>
<div class="card"><h3>📱 Number Login</h3><input id="phoneInput" placeholder="+919876543210"><div id="recaptchaBox"></div>
<button class="bigbtn" id="otpBtn">OTP Bhejo</button><input id="otpInput" placeholder="OTP">
<button class="bigbtn" id="otpVerifyBtn">OTP Check</button></div>
<div class="card"><h3>🔐 Login / Register</h3><input id="authEmail" placeholder="Email">
<input id="authPass" type="password" placeholder="Password">
<button class="bigbtn" id="signupBtn">📝 Register</button><button class="bigbtn" id="loginBtn">🔐 Login</button>
<button class="bigbtn" id="googleBtn">🔵 Google Se Login</button>
<button class="bigbtn" id="logoutBtn">Logout</button><p id="authMsg"></p></div>
</section>
`;