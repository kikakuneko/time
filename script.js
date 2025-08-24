let time = 20 * 60; // 20分＝1200秒
let timerId = null;

const timerElement = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');

// 秒を「分:秒」に変換して表示する関数
function updateDisplay(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  timerElement.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// 初期表示
updateDisplay(time);

// スタートボタン
startBtn.addEventListener('click', () => {
  if (timerId !== null) return;

  timerId = setInterval(() => {
    time--;
    updateDisplay(time);

    if (time <= 0) {
      clearInterval(timerId);
      timerId = null;
      alert("Time's up! おつかれさま〜☆");
    }
  }, 1000);
});

// リセットボタン
resetBtn.addEventListener('click', () => {
  clearInterval(timerId);
  timerId = null;
  time = 20 * 60;
  updateDisplay(time);
});