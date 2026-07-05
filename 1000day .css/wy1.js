window.onload = function () {

  const header = document.querySelector(".fullscreen-header");
  const titlePage = document.querySelector(".title-page"); // 
  const mainContent = document.querySelector(".main-content");
  const closeBtn = document.getElementById("closeHeaderBtn");
  const bgMusic = document.getElementById("bgMusic");
  closeBtn.onclick = function () {
    header.style.display = "none";
    titlePage.style.display = "flex";
    setTimeout(function () {
      titlePage.style.display = "none";
      mainContent.style.display = "block";
    }, 5000);
    bgMusic.play().catch(err => {
      console.log("播放失败（浏览器限制）：", err);
    });
  };
  const nextPageBtn = document.getElementById("nextPageBtn");
  const imgContainer = document.getElementById("imgContainer");
  if (nextPageBtn && imgContainer) {
    nextPageBtn.addEventListener("click", () => {
      mainContent.style.display = "none";
      imgContainer.style.display = "grid";
    });
  }
  const bgText = document.querySelector(".fullscreen-bg-text");
  function resizeBgText() {
    if (bgText) {
      const textWidth = bgText.offsetWidth;
      const screenWidth = window.innerWidth;
      let scale = screenWidth / textWidth;
      scale = Math.min(scale, 1.12);
      bgText.style.transform = `translate(-50%, -50%) scale(${scale})`;
    }
  }
  resizeBgText();
  window.addEventListener("resize", resizeBgText);
}
const starBg = document.querySelector(".star-bg");
const floatBox = document.querySelector(".floating-bg");
if (starBg) {
  for (let i = 10; i < 20; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDuration = `${8 + Math.random() * 8}s`;
    star.textContent = "★";
    starBg.appendChild(star);
  }
  for (let i = 14; i < 23; i++) {
    const heart = document.createElement("div");
    heart.classList.add("heart-item");
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${7 + Math.random() * 9}s`;
    heart.style.fontSize = `${24 + Math.random() * 24}px`;
    heart.textContent = "♥";
    starBg.appendChild(heart);
  }
}


