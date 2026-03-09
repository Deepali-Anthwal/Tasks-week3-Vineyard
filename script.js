/* Task 4: Timer Logic */
let timeLeft = 3600; 
let timerInterval = null;

const display = document.getElementById('display');
const msg = document.getElementById('message');

function updateUI() {
    let m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
    let s = (timeLeft % 60).toString().padStart(2, '0');
    display.textContent = `${m}:${s}`;
}

document.getElementById('startBtn').onclick = () => {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateUI();
        } else {
            clearInterval(timerInterval);
            msg.textContent = "Time is up!";
        }
    }, 1000);
};

document.getElementById('pauseBtn').onclick = () => {
    clearInterval(timerInterval);
    timerInterval = null;
};

document.getElementById('resetBtn').onclick = () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 3600;
    msg.textContent = "";
    updateUI();
};