cameraBox.innerHTML = `
<style>
video{width:100%;border-radius:16px;background:#000;margin:6px 0}
</style>
<section id="cameraPage"><h2>📷 Camera</h2><video id="cam" autoplay playsinline></video>
<button class="bigbtn" onclick="startCamera()">▶️ Chalao</button>
<button class="bigbtn" onclick="takePhoto()">📸 Chat Me Bhejo</button>
<button class="bigbtn" onclick="stopCamera()">⏹️ Band</button></section>
`;