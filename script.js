const lessonsData = [
    { id: 1, title: "Урок 1: Основи граматики", duration: "15 хв" },
    { id: 2, title: "Урок 2: Часи дієслів", duration: "20 хв" },
    { id: 3, title: "Урок 3: Побудова речень", duration: "25 хв" },
    { id: 4, title: "Урок 4: Фразові дієслова", duration: "30 хв" }
];

const container = document.getElementById('lessonsContainer');

for (let i = 0; i < lessonsData.length; i++) {
    const lesson = lessonsData[i];
    const card = document.createElement('div');
    card.className = 'lesson-card';
    card.id = `lesson-${lesson.id}`;
    
    const isCompleted = localStorage.getItem(`lesson-${lesson.id}`) === 'true';
    if (isCompleted) card.classList.add('completed');

    card.innerHTML = `
        <div class="lesson-info">
            <h3>${lesson.title}</h3>
            <p>Тривалість: ${lesson.duration}</p>
        </div>
        <button class="btn-done" onclick="markAsDone(${lesson.id})">
            ${isCompleted ? 'Пройдено ✓' : 'Завершити'}
        </button>
    `;
    container.appendChild(card);
}

function markAsDone(id) {
    const element = document.getElementById(`lesson-${id}`);
    const btn = element.querySelector('button');
    
    element.classList.toggle('completed');
    const isNowDone = element.classList.contains('completed');
    
    localStorage.setItem(`lesson-${id}`, isNowDone);
    
    btn.textContent = isNowDone ? 'Пройдено ✓' : 'Завершити';
}


let seconds = 0;
let timerInterval = null;

const display = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');

function updateTimer() {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    display.textContent = `${hrs}:${mins}:${secs}`;
}


startBtn.addEventListener('click', () => {
    startBtn.disabled = true;
    stopBtn.disabled = false;
    
    timerInterval = setInterval(() => {
        seconds++;
        updateTimer();
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    startBtn.disabled = false;
    stopBtn.disabled = true;
    clearInterval(timerInterval);
});