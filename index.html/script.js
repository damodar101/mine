const openGift = document.getElementById("openGift");
const videoScreen = document.getElementById("videoScreen");
const closeVideo = document.getElementById("closeVideo");
const giftVideo = document.getElementById("giftVideo");

openGift.addEventListener("click", async () => {
  videoScreen.classList.add("open");
  videoScreen.setAttribute("aria-hidden", "false");
  try {
    await giftVideo.play(); // Starts video and its embedded audio after the user's click.
  } catch (error) {
    // If the browser blocks playback, the visible controls let the visitor press Play.
    console.info("Press Play on the video controls to start the surprise.");
  }
});

function hideVideo() {
  giftVideo.pause();
  videoScreen.classList.remove("open");
  videoScreen.setAttribute("aria-hidden", "true");
}

closeVideo.addEventListener("click", hideVideo);
videoScreen.addEventListener("click", (event) => {
  if (event.target === videoScreen) hideVideo();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && videoScreen.classList.contains("open")) hideVideo();
});
