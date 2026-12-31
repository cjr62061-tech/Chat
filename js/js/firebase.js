import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, doc, setDoc, getDoc, onSnapshot,
  query, orderBy, limit, serverTimestamp, updateDoc, arrayUnion }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD0BXoIeF29TusiIgRqwc7zy92sg8rIknU",
  authDomain: "chat-cb031.firebaseapp.com",
  databaseURL: "https://chat-cb031-default-rtdb.firebaseio.com",
  projectId: "chat-cb031",
  storageBucket: "chat-cb031.firebasestorage.app",
  messagingSenderId: "34048269113",
  appId: "1:34048269113:web:87242585fe0eb1346026e8",
  measurementId: "G-YP2M6X0FJV"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
let me = null, currentRoom = "public", unsubChat = null, unsubPrivate = null;

window.loginGoogle = async () => {
  try { await signInWithPopup(auth, new GoogleAuthProvider()); }
  catch(e){ alert("Login nahi hua: " + e.message); }
};
window.logoutGoogle = () => signOut(auth);

onAuthStateChanged(auth, user => {
  me = user;
  if (user) {
    localStorage.setItem("uid", user.uid);
    if (!localStorage.getItem("profileName"))
      localStorage.setItem("profileName", user.displayName || "Naam");
    loginBtn.textContent = "🚪 Logout";
    loginBtn.onclick = logoutGoogle;
    pName.value = localStorage.getItem("profileName") || "";
    pEmail.value = user.email || "";
    if (user.photoURL && !localStorage.getItem("profilePic")) {
      profilePic.src = user.photoURL;
      myStatusPic.innerHTML = `<img src="${user.photoURL}">`;
    }
    saveProfileToFirebase();
  } else {
    loginBtn.textContent = "🔐 Google Login";
    loginBtn.onclick = loginGoogle;
  }
  watchPublic();
  watchStatus();
  watchChannels();
  watchBoard();
  watchSettings();
});

window.saveProfileToFirebase = async () => {
  if (!me) return;
  await setDoc(doc(db, "users", me.uid), {
    name: localStorage.getItem("profileName") || me.displayName || "",
    email: me.email || "",
    phone: localStorage.getItem("myPhone") || "",
    pic: localStorage.getItem("profilePic") || me.photoURL || "",
    coins: +localStorage.getItem("coins") || 0,
    xp: +localStorage.getItem("xp") || 0,
    time: serverTimestamp()
  }, { merge: true });
};

function bubbleHTML(m) {
  const mine = me && m.uid === me.uid;
  let body = "";
  if (m.type === "image") body = `<img src="${m.url}" style="max-width:230px;border-radius:10px">`;
  else if (m.type === "audio") body = `<audio controls src="${m.url}"></audio>`;
  else if (m.type === "big") body = `<span style="font-size:72px">${m.text}</span>`;
  else body = m.text || "";
  const time = m.time?.toDate ? m.time.toDate().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}) : "";
  return `<div class="waBubble ${mine ? "mine" : "other"}">
    ${mine ? "" : `<b style="color:#128c7e">${m.name || "Dost"}</b><br>`}
    ${body}<span class="waTick">${time} ${mine ? "✔️✔️" : ""}</span></div><div style="clear:both"></div>`;
}

async function sendMsg(room, data) {
  if (!me) { alert("Pehle Google Login karo"); return; }
  await addDoc(collection(db, "rooms", room, "messages"), {
    ...data,
    uid: me.uid,
    name: localStorage.getItem("profileName") || me.displayName || "Naam",
    time: serverTimestamp()
  });
}

window.sendToRoom = (room, text) => sendMsg(room, { type: "text", text });
window.setRoom = room => currentRoom = room;
window.sendPrivate = text => sendMsg(currentRoom, { type: "text", text });
window.sendBigEmoji = e => { sendMsg("public", { type: "big", text: e }); showPage("chatPage"); };
window.sendPhoto = url => sendMsg(currentRoom === "public" ? "public" : currentRoom, { type: "image", url });

function watchRoom(room, box, isPrivate) {
  const q = query(collection(db, "rooms", room, "messages"), orderBy("time"), limit(100));
  return onSnapshot(q, snap => {
    let html = isPrivate
      ? `<div class="datePill">Aaj</div>
         <div class="lockNotice">🔒 Messages and calls are end-to-end encrypted. Sirf is chat wale padh sakte hain.</div>`
      : "";
    snap.forEach(d => {
      const m = d.data();
      html += bubbleHTML(m);
      if (isPrivate && me && m.uid !== me.uid && typeof m.text === "string" && m.text.includes("CALL:")) {
        const code = m.text.split("CALL:")[1].trim();
        if (code && localStorage.getItem("lastCallCode") !== code) {
          localStorage.setItem("lastCallCode", code);
          showIncoming(m.name || "Dost", code, m.text.includes("📹"));
        }
      }
    });
    box.innerHTML = html;
    box.scrollTop = box.scrollHeight;
  });
}

function watchPublic() {
  if (unsubChat) unsubChat();
  unsubChat = watchRoom("public", messages, false);
}
window.watchPrivate = (room, box) => {
  if (unsubPrivate) unsubPrivate();
  unsubPrivate = watchRoom(room, box, true);
};

sendBtn.onclick = () => {
  const t = msgInput.value.trim(); if (!t) return;
  msgInput.value = ""; sendMsg("public", { type: "text", text: t });
};
msgInput.onkeydown = e => { if (e.key === "Enter") sendBtn.onclick(); };
photo.onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => sendPhoto(r.result);
  r.readAsDataURL(f);
};

let voiceRec = null, voiceChunks = [];
window.toggleVoice = async (where, btn) => {
  if (voiceRec && voiceRec.state === "recording") { voiceRec.stop(); return; }
  const s = await navigator.mediaDevices.getUserMedia({ audio: true });
  voiceChunks = [];
  voiceRec = new MediaRecorder(s);
  voiceRec.ondataavailable = e => voiceChunks.push(e.data);
  voiceRec.onstop = () => {
    const r = new FileReader();
    r.onload = () => sendMsg(where === "private" ? currentRoom : "public", { type: "audio", url: r.result });
    r.readAsDataURL(new Blob(voiceChunks, { type: "audio/webm" }));
    btn.textContent = "🎤";
    s.getTracks().forEach(t => t.stop());
  };
  voiceRec.start();
  btn.textContent = "⏹️";
};
voiceBtn.onclick = () => toggleVoice("public", voiceBtn);
window.saveStatus = async (text, data) => {
  if (!me) return alert("Pehle Google Login karo");
  await addDoc(collection(db, "status"), {
    uid: me.uid,
    name: localStorage.getItem("profileName") || me.displayName || "Naam",
    pic: localStorage.getItem("profilePic") || me.photoURL || "",
    text: text || "",
    type: data ? data.type : "text",
    url: data ? data.url : "",
    time: serverTimestamp()
  });
  alert("⭕ Status lag gaya");
};

let unsubStatus = null;
function watchStatus() {
  if (unsubStatus) unsubStatus();
  const q = query(collection(db, "status"), orderBy("time", "desc"), limit(50));
  unsubStatus = onSnapshot(q, snap => {
    const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
    statusRow.innerHTML = "";
    snap.forEach(d => {
      const s = d.data();
      const t = s.time?.toDate ? s.time.toDate().getTime() : Date.now();
      if (t < dayAgo) return;
      const div = document.createElement("div");
      div.className = "statusDot";
      div.innerHTML = `${s.pic ? `<img src="${s.pic}">` : `<div class="waAvatar" style="margin:auto">👤</div>`}<br>${s.name || "Dost"}`;
      div.onclick = () => showStatus(s);
      statusRow.appendChild(div);
    });
  });
}

function showStatus(s) {
  let box = document.getElementById("statusView");
  if (!box) {
    box = document.createElement("div");
    box.id = "statusView";
    box.style.cssText = "display:none;position:fixed;inset:0;z-index:500;background:#000;color:#fff;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center";
    document.body.appendChild(box);
  }
  let body = "";
  if (s.type === "image") body = `<img src="${s.url}" style="max-width:100%;max-height:70vh;border-radius:16px">`;
  else if (s.type === "video") body = `<video src="${s.url}" controls autoplay style="max-width:100%;max-height:70vh;border-radius:16px"></video>`;
  else if (s.type === "audio") body = `<div style="font-size:80px">🎵</div><audio controls autoplay src="${s.url}"></audio>`;
  box.innerHTML = `<b>${s.name || "Dost"}</b>${body}
    <h2>${s.text || ""}</h2>
    <button class="bigbtn" style="max-width:320px" onclick="document.getElementById('statusView').style.display='none'">✖️ Band Karo</button>`;
  box.style.display = "flex";
}

window.saveChannel = async name => {
  if (!me) return alert("Pehle Google Login karo");
  await setDoc(doc(db, "channels", name.replace(/\s/g, "_")), {
    name,
    owner: me.uid,
    ownerName: localStorage.getItem("profileName") || me.displayName || "",
    followers: [],
    time: serverTimestamp()
  }, { merge: true });
  alert("📢 Channel ban gaya: " + name);
  openChannel(name);
};

let unsubChannels = null;
function watchChannels() {
  if (unsubChannels) unsubChannels();
  unsubChannels = onSnapshot(collection(db, "channels"), snap => {
    channelList.innerHTML = "";
    snap.forEach(d => {
      const c = d.data();
      channelList.innerHTML += `<div class="waRow" onclick="openChannel('${c.name}')">
        <div class="waAvatar">📢</div>
        <div class="waRowText"><b>${c.name}</b>
        <span>${(c.followers || []).length} followers</span></div></div>`;
    });
  });
}

let unsubChannelMsgs = null;
window.watchChannel = name => {
  if (unsubChannelMsgs) unsubChannelMsgs();
  const room = "channel_" + name.replace(/\s/g, "_");
  const q = query(collection(db, "rooms", room, "messages"), orderBy("time"), limit(100));
  unsubChannelMsgs = onSnapshot(q, snap => {
    channelMsgs.innerHTML = "";
    snap.forEach(d => channelMsgs.innerHTML += bubbleHTML(d.data()));
    channelMsgs.scrollTop = channelMsgs.scrollHeight;
  });
  getDoc(doc(db, "channels", name.replace(/\s/g, "_"))).then(snap => {
    const c = snap.data() || {};
    const mine = me && c.owner === me.uid;
    channelPostBar.style.display = mine ? "flex" : "none";
    const following = me && (c.followers || []).includes(me.uid);
    followBtn.textContent = following ? "Following ✔️" : "Follow";
  });
};

window.sendChannel = (name, text) =>
  sendMsg("channel_" + name.replace(/\s/g, "_"), { type: "text", text });

const oldFollow = window.followChannel;
window.followChannel = async () => {
  if (!me) return alert("Pehle Google Login karo");
  await updateDoc(doc(db, "channels", currentChannel.replace(/\s/g, "_")), {
    followers: arrayUnion(me.uid)
  }).catch(() => {});
  followBtn.textContent = "Following ✔️";
  addCoin(5);
};

window.saveCall = async (code, offer) => {
  await setDoc(doc(db, "calls", code), {
    offer: { type: offer.type, sdp: offer.sdp },
    from: me ? me.uid : "",
    fromName: localStorage.getItem("profileName") || "",
    time: serverTimestamp()
  });
};

window.getCall = async code => {
  const snap = await getDoc(doc(db, "calls", code));
  if (!snap.exists()) return null;
  return snap.data().offer || null;
};

window.saveAnswer = async (code, answer) => {
  await updateDoc(doc(db, "calls", code), {
    answer: { type: answer.type, sdp: answer.sdp }
  });
};

window.watchAnswer = (code, cb) => {
  return onSnapshot(doc(db, "calls", code), snap => {
    const d = snap.data();
    if (d && d.answer) cb(d.answer);
  });
};
window.saveScore = async (game, score) => {
  if (!me) return;
  await addDoc(collection(db, "scores"), {
    uid: me.uid,
    name: localStorage.getItem("profileName") || me.displayName || "Naam",
    game,
    score,
    time: serverTimestamp()
  });
  saveProfileToFirebase();
};

let unsubBoard = null;
function watchBoard() {
  if (unsubBoard) unsubBoard();
  const q = query(collection(db, "scores"), orderBy("score", "desc"), limit(20));
  unsubBoard = onSnapshot(q, snap => {
    board.innerHTML = "";
    let rank = 0;
    snap.forEach(d => {
      const s = d.data();
      rank++;
      const medal = rank === 1 ? "🥇" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : rank + ".";
      board.innerHTML += `<div class="waRow" style="padding:10px 4px">
        <div style="font-size:24px;width:44px">${medal}</div>
        <div class="waRowText"><b>${s.name || "Dost"}</b><span>${s.game || ""}</span></div>
        <b>${s.score}</b></div>`;
    });
    if (!rank) board.innerHTML = "Abhi koi score nahi, pehla tum banao 🎮";
  });
}

window.reportToAdmin = async (who, why) => {
  await addDoc(collection(db, "reports"), {
    who: who || "",
    why: why || "",
    by: me ? me.uid : "",
    byName: localStorage.getItem("profileName") || "",
    time: serverTimestamp()
  });
};

let unsubSettings = null;
function watchSettings() {
  if (unsubSettings) unsubSettings();
  unsubSettings = onSnapshot(doc(db, "site", "settings"), snap => {
    const s = snap.data();
    if (!s) return;
    siteSettings = { ...siteSettings, ...s };
    if (s.ticker) {
      ticker.textContent = s.ticker;
      ticker.style.display = "block";
    } else {
      ticker.style.display = "none";
    }
    if (s.maintenance) {
      document.body.innerHTML = `<div style="padding:60px 24px;text-align:center">
        <div style="font-size:80px">🛠️</div>
        <h1>Site band hai thodi der</h1>
        <p>Admin kuch sahi kar raha hai, thodi der me aao</p></div>`;
    }
    if (s.chatOpen === false) {
      msgInput.disabled = true;
      msgInput.placeholder = "Chat band hai admin ki taraf se";
      sendBtn.disabled = true;
    }
    if (s.photoOpen === false) {
      photo.disabled = true;
    }
  }, () => {});
}