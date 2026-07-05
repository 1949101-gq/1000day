window.onload = function () {
  const header = document.querySelector('.fullscreen-header');
  const titlePage = document.querySelector('.title-page');
  const mainContent = document.querySelector('.main-content');
  const closeBtn = document.getElementById('closeHeaderBtn');
  const bgMusic = document.getElementById('bgMusic');
  closeBtn.onclick = function () {
    header.style.display = 'none';
    titlePage.style.display = 'flex';
    setTimeout(function () {
      titlePage.style.display = 'none';
      mainContent.style.display = 'block';
    }, 5000);
    bgMusic.play().catch(err => {
      console.log('播放失败（浏览器限制）：', err);
    });
  };
};