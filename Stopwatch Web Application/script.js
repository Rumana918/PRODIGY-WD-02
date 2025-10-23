// Stopwatch logic with lap recording
let startTime, updatedTime, difference = 0, tInterval;
let running = false;
let lapCounter = 1;

const display = document.querySelector('.display');
const lapsList = document.querySelector('.laps');

const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');

// Helper: format time
function formatTime(ms) {
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const seconds = Math.floor((ms / 1000) % 60);
  const centis = Math.floor((ms % 1000) / 10);

  const hStr = hours < 10 ? '0' + hours : hours;
  const mStr = minutes < 10 ? '0' + minutes : minutes;
  const sStr = seconds < 10 ? '0' + seconds : seconds;
  const cStr = centis < 10 ? '0' + centis : centis;

  return `${hStr}:${mStr}:${sStr}.${cStr}`;
}

// Update display periodically
function updateTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;
  display.textContent = formatTime(difference);
}

// Start button handler
startBtn.addEventListener('click', () => {
  if (!running) {
    startTime = new Date().getTime() - difference;
    tInterval = setInterval(updateTime, 10);
    running = true;
    startBtn.textContent = 'Running';
    startBtn.setAttribute('aria-pressed', 'true');
  }
});

// Pause button handler
pauseBtn.addEventListener('click', () => {
  if (running) {
    clearInterval(tInterval);
    running = false;
    startBtn.textContent = 'Start';
    startBtn.setAttribute('aria-pressed', 'false');
  }
});

// Reset button handler
resetBtn.addEventListener('click', () => {
  clearInterval(tInterval);
  difference = 0;
  running = false;
  lapCounter = 1;
  display.textContent = "00:00:00.00";
  lapsList.innerHTML = '';
  startBtn.textContent = 'Start';
  startBtn.setAttribute('aria-pressed', 'false');
});

// Lap button handler
lapBtn.addEventListener('click', () => {
  if (!running && difference === 0) return; // no lap when timer hasn't been started
  const li = document.createElement('li');

  // two span elements: label and time
  const label = document.createElement('span');
  label.className = 'label';
  label.textContent = `Lap ${lapCounter}`;

  const time = document.createElement('span');
  time.className = 'time';
  time.textContent = formatTime(difference);

  li.appendChild(label);
  li.appendChild(time);

  lapsList.prepend(li); // newest on top
  lapCounter++;
});
