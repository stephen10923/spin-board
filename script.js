/* =========================================================
   Spin-the-Wheel — script.js
   ========================================================= */

// ── All 60 register IDs ──
const ALL_IDS = [
    "24091A3202", "24091A3203", "24091A3205", "24091A3210", "24091A3211",
    "24091A3217", "24091A3220", "24091A3224", "24091A3227", "24091A3231",
    "24091A3232", "24091A3238", "24091A3239", "24091A3242", "24091A3251",
    "24091A3252", "24091A3254", "24091A3256", "24091A3259", "24091A3260",
    "24091A3263", "24091A3267", "24091A3276", "24091A3283", "24091A3284",
    "24091A3290", "24091A3291", "24091A3298", "24091A3299", "24091A32A1",
    "24091A32A3", "24091A32A4", "24091A32A6", "24091A32A7", "24091A32A8",
    "24091A32B1", "24091A32B2", "24091A32D1", "24091A32E9", "24091A32F1",
    "24091A32F5", "24091A32G3", "24091A32G8", "24091A32J0", "24091A32K0",
    "24091A32K7", "24091A32K8", "25095A3205", "25095A3206", "25095A3208",
    "25095A3209", "25095A3210", "25095A3212", "25095A3214", "25095A3215",
    "25095A3216", "25095A3217", "25095A3218", "25095A3219", "25095A3221"
];

// ── Mapping from register ID to student name ──
const NAME_MAP = {
    "24091A3202": "K.Abhinav",
    "24091A3203": "Soleghe Abhinay",
    "24091A3205": "Afrid hussain",
    "24091A3210": "Anil Kumar",
    "24091A3211": "H.Anjali",
    "24091A3217": "Vangoori Benjamin Raj",
    "24091A3220": "A Bhupal Reddy",
    "24091A3224": "C.Charan",
    "24091A3227": "Sagala Charan",
    "24091A3231": "S.Dedeepya",
    "24091A3232": "M Deekshitha",
    "24091A3238": "M.Dinesh Maruthi",
    "24091A3239": "D.Dinesh Raj",
    "24091A3242": "Sattakari Gangothri",
    "24091A3251": "Harshithabeduduri",
    "24091A3252": "Dagudu Harshitha",
    "24091A3254": "Shaik Hazidada",
    "24091A3256": "P.Hemanth",
    "24091A3259": "S.Imam Roshan",
    "24091A3260": "Mulla Irshad",
    "24091A3263": "Jaleena Kadiyam",
    "24091A3267": "Kandula Jerdev Jayanth Kumar",
    "24091A3276": "Shaik Khadarbee",
    "24091A3283": "Dasari.Guru Maha Lakshmi",
    "24091A3284": "K.Mahammed Rafi",
    "24091A3290": "Perikala Manasa",
    "24091A3291": "Muvva Mani Sankar",
    "24091A3298": "Maschandra",
    "24091A3299": "Shaik Mohammad Ashraf Naik",
    "24091A32A1": "Tadimarri Mohammad Shoaib",
    "24091A32A3": "Reddy Mohammed Saad",
    "24091A32A4": "Shaik Shahid",
    "24091A32A6": "Sake Mukesh",
    "24091A32A7": "R.Mukunda",
    "24091A32A8": "Shaik Musfira",
    "24091A32B1": "Naga Vardhan Reddy",
    "24091A32B2": "Sampangi Narendra",
    "24091A32D1": "N.Ramaswamy",
    "24091A32E9": "Shaik Sameera Naureen",
    "24091A32F1": "S Md Sami",
    "24091A32F5": "Bojala Shaik Mahammad Hassan",
    "24091A32G3": "Somesh Kanike",
    "24091A32G8": "P.Stephen",
    "24091A32J0": "G.Uday Kumar",
    "24091A32K0": "Velpula Venkata Sravani",
    "24091A32K7": "Mitta Vishunu Vardhan Reddy",
    "24091A32K8": "Y. Vyshnavi",
    "25095A3205": "Uppara Bharath",
    "25095A3206": "T.Bhavani",
    "25095A3208": "B.Eswar",
    "25095A3209": "B.Ganesh",
    "25095A3210": "M.Guru Rahul Reddy",
    "25095A3212": "G. Jeevitha",
    "25095A3214": "T. Kavitha",
    "25095A3215": "S.Mahammad Ali",
    "25095A3216": "M.Md Gulam Rasool",
    "25095A3217": "S.Mohammad Hussain",
    "25095A3218": "A.Mohammed Shakil",
    "25095A3219": "Y.Mohan Sai",
    "25095A3221": "Howdekari Nikhil"
};

// ── Color palette for slices ──
const COLORS = [
    "#e94560", "#f5c518", "#0f3460", "#16213e", "#533483",
    "#e07c24", "#2d6a4f", "#1b9aaa", "#d62828", "#6a0572",
    "#f72585", "#3a0ca3", "#7209b7", "#4361ee", "#4cc9f0",
    "#06d6a0", "#ffd166", "#ef476f", "#118ab2", "#073b4c",
    "#e76f51", "#2a9d8f", "#264653", "#e9c46a", "#f4a261",
    "#a8dadc", "#457b9d", "#1d3557", "#b5838d", "#6d6875"
];

// ── State ──
let activeIDs = [...ALL_IDS];
let history = [];
let currentAngle = 0;
let isSpinning = false;

// ── DOM refs ──
const canvas = document.getElementById("wheel-canvas");
const ctx = canvas.getContext("2d");
const spinBtn = document.getElementById("spin-btn");
const restartBtn = document.getElementById("restart-btn");
const remainingEl = document.getElementById("remaining");
const totalEl = document.getElementById("total");
const centerText = document.getElementById("center-text");
const winnerPopup = document.getElementById("winner-popup");
const winnerId = document.getElementById("winner-id");
const closePopup = document.getElementById("close-popup");
const historyList = document.getElementById("history-list");
const historyEmpty = document.getElementById("history-empty");
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
const currentSelectionEl = document.getElementById("current-selection");

// ── Confetti ──
let confettiPieces = [];
let confettiAnimId = null;

function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfetti);
resizeConfetti();

function createConfetti() {
    confettiPieces = [];
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 6 + 3,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            speed: Math.random() * 3 + 2,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.2
        });
    }
}

function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    let alive = false;
    confettiPieces.forEach(p => {
        p.y += p.speed;
        p.x += Math.sin(p.angle) * 1.2;
        p.angle += p.spin;
        if (p.y < confettiCanvas.height + 20) alive = true;
        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate(p.angle);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        confettiCtx.restore();
    });
    if (alive) {
        confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
}

function launchConfetti() {
    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
    createConfetti();
    animateConfetti();
}

// ── Tick sound (Web Audio API) ──
let audioCtx = null;
function playTick() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = 1200 + Math.random() * 400;
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.06);
}

function playWinSound() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.12 + 0.3);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + i * 0.12);
        osc.stop(audioCtx.currentTime + i * 0.12 + 0.3);
    });
}

// ── Draw Wheel ──
function drawWheel(ids, angle) {
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.min(cx, cy) - 6;

    ctx.clearRect(0, 0, W, H);

    if (ids.length === 0) {
        ctx.fillStyle = "#1a1a2e";
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#8892a4";
        ctx.font = "700 18px 'Outfit'";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("No IDs left — Restart!", cx, cy);
        return;
    }

    const sliceAngle = (2 * Math.PI) / ids.length;

    ids.forEach((id, i) => {
        const start = angle + i * sliceAngle;
        const end = start + sliceAngle;

        // Slice
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R, start, end);
        ctx.closePath();
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.fill();

        // Subtle border
        ctx.strokeStyle = "rgba(0,0,0,0.25)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // ── Label ──
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + sliceAngle / 2);

        // Dynamic font size based on number of slices
        let fontSize;
        if (ids.length <= 10) fontSize = 13;
        else if (ids.length <= 20) fontSize = 11;
        else if (ids.length <= 40) fontSize = 9;
        else fontSize = 7.5;

        ctx.font = `700 ${fontSize}px 'Outfit'`;
        ctx.fillStyle = "#fff";
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(0,0,0,0.6)";
        ctx.shadowBlur = 3;
        // show name if available, otherwise fall back to id
        const label = NAME_MAP[id] || id;
        ctx.fillText(label, R - 14, 0);
        ctx.restore();
    });

    // Outer ring decoration dots
    for (let i = 0; i < ids.length; i++) {
        const dotAngle = angle + i * sliceAngle;
        const dx = cx + Math.cos(dotAngle) * (R - 4);
        const dy = cy + Math.sin(dotAngle) * (R - 4);
        ctx.beginPath();
        ctx.arc(dx, dy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.globalAlpha = 0.6;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// ── Update UI counters ──
function updateCounters() {
    remainingEl.textContent = activeIDs.length;
    totalEl.textContent = ALL_IDS.length;
}

// ── Add to history ──
function addToHistory(id) {
    const name = NAME_MAP[id] || "";
    history.push(id);
    historyEmpty.style.display = "none";
    const li = document.createElement("li");
    li.innerHTML = `<span class="order">${history.length}</span><span class="id-text">${id}</span><span class="name-text"> - ${name}</span>`;
    historyList.prepend(li);
}

// ── Get winning index from angle ──
function getWinnerIndex(angle, count) {
    // The pointer is at the top (–π/2 = 270°). We need to find which slice is there.
    const sliceAngle = (2 * Math.PI) / count;
    // Normalize angle into [0, 2π)
    let normalized = (-angle - Math.PI / 2) % (2 * Math.PI);
    if (normalized < 0) normalized += 2 * Math.PI;
    return Math.floor(normalized / sliceAngle) % count;
}

// ── Spin! ──
function spin() {
    if (isSpinning || activeIDs.length === 0) return;
    isSpinning = true;
    spinBtn.disabled = true;
    canvas.classList.add("spinning");
    centerText.textContent = "...";

    // Random total rotation: 5–10 full turns + random offset
    const extraTurns = (5 + Math.random() * 5) * Math.PI * 2;
    const randomOffset = Math.random() * Math.PI * 2;
    const targetAngle = currentAngle + extraTurns + randomOffset;

    const duration = 5000; // ms
    const startAngle = currentAngle;
    const startTime = performance.now();

    // Track last slice index for tick sound
    let lastSliceIndex = -1;

    function animate(now) {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);

        // Cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        currentAngle = startAngle + (targetAngle - startAngle) * eased;

        drawWheel(activeIDs, currentAngle);

        // Tick sound on slice change
        const currentSlice = getWinnerIndex(currentAngle, activeIDs.length);
        if (currentSlice !== lastSliceIndex) {
            lastSliceIndex = currentSlice;
            playTick();
        }

        if (t < 1) {
            requestAnimationFrame(animate);
        } else {
            // Done!
            isSpinning = false;
            canvas.classList.remove("spinning");

            const winnerIdx = getWinnerIndex(currentAngle, activeIDs.length);
            const selectedId = activeIDs[winnerIdx];
            const selectedName = NAME_MAP[selectedId] || "";

            // Show winner (name centered, popup shows both)
            centerText.textContent = selectedName || selectedId;
            const displayText = `${selectedId} - ${selectedName}`;
            currentSelectionEl.textContent = displayText;
            winnerId.textContent = selectedId;
            // set name div (created in HTML)
            const winnerNameEl = document.getElementById("winner-name");
            if (winnerNameEl) winnerNameEl.textContent = selectedName;
            winnerPopup.classList.remove("hidden");

            playWinSound();
            launchConfetti();

            // Remove from active
            activeIDs.splice(winnerIdx, 1);
            addToHistory(selectedId);
            updateCounters();

            // Redraw without the removed ID
            drawWheel(activeIDs, currentAngle);

            if (activeIDs.length > 0) {
                spinBtn.disabled = false;
            } else {
                centerText.textContent = "DONE";
            }
        }
    }

    requestAnimationFrame(animate);
}

// ── Restart ──
function restart() {
    activeIDs = [...ALL_IDS];
    history = [];
    currentAngle = 0;
    isSpinning = false;
    spinBtn.disabled = false;
    centerText.textContent = "SPIN";
    currentSelectionEl.textContent = "";
    historyList.innerHTML = "";
    historyEmpty.style.display = "block";
    updateCounters();
    drawWheel(activeIDs, currentAngle);

    // Quick flash animation
    canvas.style.transition = "transform 0.4s";
    canvas.style.transform = "rotate(360deg)";
    setTimeout(() => {
        canvas.style.transition = "none";
        canvas.style.transform = "none";
    }, 450);
}

// ── Events ──
spinBtn.addEventListener("click", spin);
restartBtn.addEventListener("click", restart);
closePopup.addEventListener("click", () => {
    winnerPopup.classList.add("hidden");
});

// Close popup on outside click
winnerPopup.addEventListener("click", (e) => {
    if (e.target === winnerPopup) winnerPopup.classList.add("hidden");
});

// Keyboard: Enter to spin, Escape to close popup
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !isSpinning && winnerPopup.classList.contains("hidden")) {
        spin();
    }
    if (e.key === "Escape") {
        winnerPopup.classList.add("hidden");
    }
});

// ── Initial draw ──
updateCounters();
drawWheel(activeIDs, currentAngle);
