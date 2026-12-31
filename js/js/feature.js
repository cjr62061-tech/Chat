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