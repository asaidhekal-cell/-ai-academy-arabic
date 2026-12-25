const menu=document.querySelector('.menu');const nav=document.querySelector('nav');if(menu&&nav){menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

// Register the Academy progressive web app.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.warn("AI Academy offline support could not be registered:", error);
    });
  });
}

// Show the native install prompt when the browser makes it available.
let academyInstallPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  academyInstallPrompt = event;
  const installButton = document.getElementById("installApp");
  if (installButton) installButton.hidden = false;
});

window.addEventListener("appinstalled", () => {
  academyInstallPrompt = null;
  const installButton = document.getElementById("installApp");
  if (installButton) installButton.hidden = true;
});

const academyInstallButton = document.getElementById("installApp");
if (academyInstallButton) {
  academyInstallButton.addEventListener("click", async () => {
    if (!academyInstallPrompt) return;
    academyInstallPrompt.prompt();
    await academyInstallPrompt.userChoice;
    academyInstallPrompt = null;
    academyInstallButton.hidden = true;
  });
}
