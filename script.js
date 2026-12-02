// ===== 番茄钟逻辑 =====
const WORK_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;
const RING_LENGTH = 2 * Math.PI * 90; // 圆环周长 2πr ≈ 565

const display = document.getElementById("display");
const ring = document.getElementById("ring");
const status = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const workBtn = document.getElementById("workBtn");
const breakBtn = document.getElementById("breakBtn");

let totalSeconds = WORK_SECONDS;
let remaining = WORK_SECONDS;
let timerId = null;
let isRunning = false;
let mode = "work";

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function render() {
  display.textContent = formatTime(remaining);
  const progress = remaining / totalSeconds;
  ring.style.strokeDashoffset = RING_LENGTH * (1 - progress);
}

function setMode(newMode) {
  stop();
  mode = newMode;
  totalSeconds = newMode === "work" ? WORK_SECONDS : BREAK_SECONDS;
  remaining = totalSeconds;
  workBtn.classList.toggle("active", newMode === "work");
  breakBtn.classList.toggle("active", newMode === "break");
  ring.style.stroke = newMode === "work" ? "#f38ba8" : "#a6e3a1";
  status.textContent = newMode === "work" ? "专注模式，准备好了就开始！" : "休息模式，放松一下~";
  render();
}

function stop() {
  clearInterval(timerId);
  timerId = null;
  isRunning = false;
  startBtn.textContent = "开始";
}

function tick() {
  remaining--;
  if (remaining <= 0) {
    stop();
    status.textContent = mode === "work" ? "🎉 专注完成！休息一下吧" : "☀️ 休息结束，继续加油！";
    remaining = 0;
    document.title = "⏰ 时间到！";
  }
  render();
}

startBtn.addEventListener("click", () => {
  if (isRunning) {
    stop();
    status.textContent = "已暂停";
  } else {
    timerId = setInterval(tick, 1000);
    isRunning = true;
    startBtn.textContent = "暂停";
    status.textContent = "正在计时...";
  }
});

resetBtn.addEventListener("click", () => {
  setMode(mode);
});

workBtn.addEventListener("click", () => setMode("work"));
breakBtn.addEventListener("click", () => setMode("break"));

render();
