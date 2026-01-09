let timer;
let totalSeconds = 0;
let running = false;
const sessionGoalInput = document.getElementById("goalMinutes");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const goRewardBtn = document.getElementById("goReward");
const rewardText = document.getElementById("reward");
const sessionsDisplay = document.getElementById("sessions");
const motivationText = document.getElementById("motivation");

let sessionCount = 0;
let goalSeconds = 0;

// Motivational quotes in English
const motivationQuotes = [
  "📚 Every minute of focus brings you closer to your dream!",
  "💡 Every small step in studying makes a big difference!",
  "🔥 Focus now, earn your time and reward!",
  "🎯 True success comes from consistent effort!"
];

function updateTime() {
  totalSeconds++;
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  timeDisplay.textContent = `${minutes}:${seconds}`;
  if (goalSeconds > 0 && totalSeconds >= goalSeconds) {
    completeSession(true);
  }
}

startBtn.addEventListener("click", () => {
  if (!running) {
    const goalInputValue = parseInt(sessionGoalInput?.value);
    if (goalInputValue && goalInputValue > 0) {
      goalSeconds = goalInputValue * 60;
      totalSeconds = 0;
      timeDisplay.textContent = "00:00";
    }
    // Random motivational quote when pressing Start
    motivationText.textContent = motivationQuotes[Math.floor(Math.random() * motivationQuotes.length)];

    timer = setInterval(updateTime, 1000);
    running = true;
    rewardText.textContent = "";
    goRewardBtn.style.display = "none";
  }
});

stopBtn.addEventListener("click", () => {
  if (running) {
    clearInterval(timer);
    running = false;
    totalSeconds = 0;
    timeDisplay.textContent = "00:00";
    rewardText.textContent = "⏹ Session stopped. No reward this time.";
    goRewardBtn.style.display = "none";
  }
});

function completeSession(isNaturalEnd) {
  if (running) clearInterval(timer);
  running = false;
  totalSeconds = 0;
  timeDisplay.textContent = "00:00";
  sessionCount++;
  sessionsDisplay.textContent = `Sessions Completed: ${sessionCount}`;
  if (isNaturalEnd) {
    rewardText.textContent = "🎉 Session Completed! You can claim your reward.";
    goRewardBtn.style.display = "inline-block";
  } else {
    rewardText.textContent = "⏹ Session stopped. No reward this time.";
    goRewardBtn.style.display = "none";
  }
}

goRewardBtn.addEventListener("click", () => {
  window.location.href = "reward.html";
});