// IT Eğitim Platformu - Ana Uygulama

// State
let currentModule = null;
let currentSlide = 0;
let currentQuestion = 0;
let score = 0;
let answered = false;

// DOM Elements
const pages = {
    home: document.getElementById('home-page'),
    slide: document.getElementById('slide-page'),
    quiz: document.getElementById('quiz-page'),
    result: document.getElementById('result-page')
};

// Sayfa Değiştirme
function showPage(pageName) {
    Object.values(pages).forEach(page => page.classList.remove('active'));
    pages[pageName].classList.add('active');
    window.scrollTo(0, 0);
}

// Modül Açma
function openModule(moduleId) {
    currentModule = moduleId;
    currentSlide = 0;
    loadProgress();

    const module = modules[moduleId];
    document.getElementById('current-module-badge').textContent = module.icon;
    document.getElementById('current-module-title').textContent = module.title;
    document.getElementById('total-slides').textContent = module.slides.length;

    renderSlide();
    showPage('slide');
}

// Slayt Render
function renderSlide() {
    const module = modules[currentModule];
    const slide = module.slides[currentSlide];

    document.getElementById('current-slide').textContent = currentSlide + 1;
    document.getElementById('slide-content').innerHTML = `
        <h2>${slide.title}</h2>
        ${slide.content}
    `;

    // Progress bar güncelle
    const progress = ((currentSlide + 1) / module.slides.length) * 100;
    document.getElementById('slide-progress-fill').style.width = progress + '%';

    // Notları yükle
    loadNotes();

    // İlerlemeyi kaydet
    saveSlideProgress();
}

// Sonraki Slayt
function nextSlide() {
    const module = modules[currentModule];
    if (currentSlide < module.slides.length - 1) {
        currentSlide++;
        renderSlide();
    }
}

// Önceki Slayt
function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        renderSlide();
    }
}

// Klavye Navigasyonu
document.addEventListener('keydown', (e) => {
    if (pages.slide.classList.contains('active')) {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
    }
    if (pages.quiz.classList.contains('active')) {
        if (e.key >= '1' && e.key <= '4' && !answered) {
            selectOption(parseInt(e.key) - 1);
        }
    }
});

// Notes Panel
function toggleNotes() {
    document.getElementById('notes-panel').classList.toggle('open');
}

function loadNotes() {
    const key = `notes_${currentModule}_${currentSlide}`;
    const notes = localStorage.getItem(key) || '';
    document.getElementById('user-notes').value = notes;
}

function saveNotes() {
    const key = `notes_${currentModule}_${currentSlide}`;
    const notes = document.getElementById('user-notes').value;
    localStorage.setItem(key, notes);

    // Görsel feedback
    const btn = document.querySelector('.save-notes-btn');
    btn.textContent = '✅ Kaydedildi!';
    setTimeout(() => {
        btn.textContent = '💾 Notları Kaydet';
    }, 1500);
}

// Quiz Başlat
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;

    const module = modules[currentModule];
    document.getElementById('quiz-module-name').textContent = module.title;
    document.getElementById('total-questions').textContent = module.quiz.length;

    renderQuestion();
    showPage('quiz');
}

// Soru Render
function renderQuestion() {
    const module = modules[currentModule];
    const question = module.quiz[currentQuestion];

    document.getElementById('current-question').textContent = currentQuestion + 1;
    document.getElementById('question-number').textContent = `Soru ${currentQuestion + 1}`;
    document.getElementById('question-text').textContent = question.q;

    const letters = ['A', 'B', 'C', 'D'];
    let optionsHTML = '';
    question.options.forEach((opt, idx) => {
        optionsHTML += `
            <div class="option" onclick="selectOption(${idx})" data-index="${idx}">
                <span class="option-letter">${letters[idx]}</span>
                <span class="option-text">${opt}</span>
            </div>
        `;
    });
    document.getElementById('options-list').innerHTML = optionsHTML;

    // Progress bar
    const progress = ((currentQuestion + 1) / module.quiz.length) * 100;
    document.getElementById('quiz-progress-fill').style.width = progress + '%';

    // Reset
    document.getElementById('quiz-feedback').className = 'quiz-feedback';
    document.getElementById('quiz-feedback').textContent = '';
    document.getElementById('next-question-btn').disabled = true;
    answered = false;
}

// Seçenek Seç
function selectOption(index) {
    if (answered) return;
    answered = true;

    const module = modules[currentModule];
    const question = module.quiz[currentQuestion];
    const options = document.querySelectorAll('.option');

    options.forEach(opt => opt.classList.add('disabled'));

    const selectedOption = options[index];
    const correctOption = options[question.answer];

    if (index === question.answer) {
        score++;
        selectedOption.classList.add('correct');
        document.getElementById('quiz-feedback').className = 'quiz-feedback correct';
        document.getElementById('quiz-feedback').textContent = '✅ Doğru cevap!';
    } else {
        selectedOption.classList.add('wrong');
        correctOption.classList.add('correct');
        document.getElementById('quiz-feedback').className = 'quiz-feedback wrong';
        document.getElementById('quiz-feedback').textContent = '❌ Yanlış. Doğru cevap: ' + question.options[question.answer];
    }

    document.getElementById('next-question-btn').disabled = false;

    // Son soru ise buton metnini değiştir
    const module2 = modules[currentModule];
    if (currentQuestion === module2.quiz.length - 1) {
        document.getElementById('next-question-btn').textContent = 'Sonuçları Gör →';
    }
}

// Sonraki Soru
function nextQuestion() {
    const module = modules[currentModule];

    if (currentQuestion < module.quiz.length - 1) {
        currentQuestion++;
        document.getElementById('next-question-btn').textContent = 'Sonraki Soru →';
        renderQuestion();
    } else {
        showResults();
    }
}

// Sonuçları Göster
function showResults() {
    const module = modules[currentModule];
    const total = module.quiz.length;
    const percentage = Math.round((score / total) * 100);

    // Sonuç görselini belirle
    let icon, title, message;
    if (percentage >= 80) {
        icon = '🎉';
        title = 'Tebrikler!';
        message = 'Harika bir performans gösterdiniz!';
    } else if (percentage >= 60) {
        icon = '👍';
        title = 'İyi İş!';
        message = 'Biraz daha çalışmayla mükemmel olabilirsiniz.';
    } else {
        icon = '📚';
        title = 'Tekrar Gerekli';
        message = 'Slaytları tekrar gözden geçirmenizi öneririz.';
    }

    document.getElementById('result-icon').textContent = icon;
    document.getElementById('result-title').textContent = title;
    document.getElementById('result-message').textContent = message;
    document.getElementById('score-value').textContent = score;
    document.querySelector('.score-total').textContent = `/ ${total}`;
    document.getElementById('correct-count').textContent = score;
    document.getElementById('wrong-count').textContent = total - score;
    document.getElementById('percentage-score').textContent = percentage + '%';

    // Quiz sonucunu kaydet
    saveQuizResult(percentage);

    showPage('result');
}

// Quiz'i Tekrar Dene
function retryQuiz() {
    startQuiz();
}

// Slaytlara Dön
function backToSlides() {
    showPage('slide');
}

// Ana Sayfaya Git
function goHome() {
    updateHomeProgress();
    showPage('home');
}

// İlerleme Kaydetme/Yükleme
function saveSlideProgress() {
    const key = `progress_${currentModule}`;
    const module = modules[currentModule];
    const maxSlide = parseInt(localStorage.getItem(key) || 0);

    if (currentSlide + 1 > maxSlide) {
        localStorage.setItem(key, currentSlide + 1);
    }
}

function loadProgress() {
    const key = `progress_${currentModule}`;
    return parseInt(localStorage.getItem(key) || 0);
}

function saveQuizResult(percentage) {
    const key = `quiz_${currentModule}`;
    localStorage.setItem(key, percentage);
}

function getQuizResult(moduleId) {
    const key = `quiz_${moduleId}`;
    return parseInt(localStorage.getItem(key) || 0);
}

function getModuleProgress(moduleId) {
    const module = modules[moduleId];
    if (!module) return 0;

    const slideProgress = parseInt(localStorage.getItem(`progress_${moduleId}`) || 0);
    const quizResult = parseInt(localStorage.getItem(`quiz_${moduleId}`) || 0);

    // Slayt ilerlemesi %70, Quiz %30 ağırlık
    const slidePercent = (slideProgress / module.slides.length) * 100;
    const totalPercent = (slidePercent * 0.7) + (quizResult * 0.3);

    return Math.round(totalPercent);
}

function updateHomeProgress() {
    const moduleIds = ['firewall', 'windows', 'ad', 'gpo', 'extras'];
    let totalProgress = 0;

    moduleIds.forEach(id => {
        const progress = getModuleProgress(id);

        // Modül kartlarındaki progress bar
        const progressBar = document.getElementById(`${id}-progress`);
        if (progressBar) {
            progressBar.style.width = progress + '%';
        }

        // Progress detayları
        const pctElement = document.getElementById(`${id}-pct`);
        if (pctElement) {
            pctElement.textContent = progress + '%';
        }

        totalProgress += progress;
    });

    // Toplam ilerleme
    const averageProgress = Math.round(totalProgress / moduleIds.length);
    document.getElementById('overall-percentage').textContent = averageProgress + '%';

    // Ring animasyonu
    const ring = document.getElementById('overall-progress-ring');
    if (ring) {
        const circumference = 2 * Math.PI * 45; // r=45
        const offset = circumference - (averageProgress / 100) * circumference;
        ring.style.strokeDashoffset = offset;
    }
}

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', () => {
    // SVG gradient oluştur
    const svg = document.querySelector('.progress-ring svg');
    if (svg) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style="stop-color:#6366f1"/>
                <stop offset="100%" style="stop-color:#a855f7"/>
            </linearGradient>
        `;
        svg.insertBefore(defs, svg.firstChild);
    }

    updateHomeProgress();
});
