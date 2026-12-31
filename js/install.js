let installPrompt = null;
const installBtnEl = document.getElementById("installBtn");
addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installPrompt = e;
  installBtnEl.style.display = "block";
});
async function installApp(){
  if (installPrompt) { installPrompt.prompt(); await installPrompt.userChoice; }
  else alert("⋮ menu > Install app / Add to Home screen");
}
installBtnEl.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBtnEl.style.display = "none";
});
addEventListener("appinstalled", () => installBtnEl.style.display = "none");
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").then(reg => {
    setInterval(() => reg.update(), 60 * 1000);
  }).catch(() => {});
  let refreshed = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshed) return;
    refreshed = true;
    location.reload();
  });
}