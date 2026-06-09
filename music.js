const music = new Audio("music/song.mp3");

music.loop = true;
music.volume = 0.4;

// Restore playback position
const savedTime = localStorage.getItem("musicTime");

if (savedTime) {
    music.currentTime = parseFloat(savedTime);
}

// Play after first interaction
document.addEventListener("click", () => {
    music.play().catch(() => {});
}, { once: true });

// Save current position frequently
setInterval(() => {
    if (!music.paused) {
        localStorage.setItem("musicTime", music.currentTime);
    }
}, 500);

// Save position before leaving page
window.addEventListener("beforeunload", () => {
    localStorage.setItem("musicTime", music.currentTime);
});

function showPage(pageId){

    document
    .querySelectorAll(".page")
    .forEach(page => {

        page.classList.remove("active");

    });

    document
    .getElementById(pageId)
    .classList.add("active");

}