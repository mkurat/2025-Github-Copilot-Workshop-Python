// タイマー初期値（25分）
const TIMER_DEFAULT = 25 * 60;
let timer = TIMER_DEFAULT;
let intervalId = null;
let running = false;

const timerElem = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const progressCircle = document.getElementById('progressCircle');

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function drawCircle(progress) {
    const ctx = progressCircle.getContext('2d');
    ctx.clearRect(0, 0, progressCircle.width, progressCircle.height);
    // 背景
    ctx.beginPath();
    ctx.arc(90, 90, 80, 0, 2 * Math.PI);
    ctx.strokeStyle = '#e5e6ef';
    ctx.lineWidth = 16;
    ctx.stroke();
    // 進捗
    ctx.beginPath();
    ctx.arc(90, 90, 80, -0.5 * Math.PI, (2 * Math.PI * progress) - 0.5 * Math.PI);
    ctx.strokeStyle = '#7b7bda';
    ctx.lineWidth = 16;
    ctx.stroke();
}

function updateUI() {
    timerElem.textContent = formatTime(timer);
    drawCircle((TIMER_DEFAULT - timer) / TIMER_DEFAULT);
}

function tick() {
    if (timer > 0) {
        timer--;
        updateUI();
    } else {
        clearInterval(intervalId);
        running = false;
        startBtn.disabled = false;
        // タイマー終了時の通知（画面表示のみ）
        alert('タイマー終了！');
    }
}

startBtn.onclick = function() {
    if (!running) {
        running = true;
        startBtn.disabled = true;
        intervalId = setInterval(tick, 1000);
    }
};

resetBtn.onclick = function() {
    clearInterval(intervalId);
    timer = TIMER_DEFAULT;
    running = false;
    startBtn.disabled = false;
    updateUI();
};

// 初期表示
updateUI();
