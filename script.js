// Store Application State
const state = {
    userEmail: '',
    activeSubject: 'matematika',
    activeTab: 'sertifikat',
    // Default Questions Database
    questions: {
        matematika: [
            {
                question: "Agar f(x) = x^2 + 3x - 5 bo'lsa, f'(2) hosilani toping (Milliy sertifikat darajasi).",
                options: ["7", "5", "9"],
                correct: 0
            },
            {
                question: "Tenglamani yeching: log2(x) + log2(x-2) = 3",
                options: ["4", "2", "6"],
                correct: 0
            }
        ],
        fizika: [
            {
                question: "Jism 5 m/s tezlanish bilan harakatlanmoqda. 10 kg massali jismga ta'sir etuvchi kuchni toping.",
                options: ["2 N", "50 N", "15 N"],
                correct: 1
            }
        ],
        'ona-tili': [
            {
                question: "'Baland' so'ziga ma'nodosh bo'lgan so'zni belgilang.",
                options: ["Yuksak", "Poyon", "Chuqur"],
                correct: 0
            }
        ],
        tarix: [
            {
                question: "Amir Temur nechanchi yilda tug'ilgan?",
                options: ["1336-yil", "1405-yil", "1221-yil"],
                correct: 0
            }
        ]
    }
};

// DOM Elements
const welcomeCurtain = document.getElementById('welcome-curtain');
const loginForm = document.getElementById('login-form');
const userEmailInput = document.getElementById('user-email');
const displayUserEmail = document.getElementById('display-user-email');

const subjectCards = document.querySelectorAll('.subject-card');
const tabBtns = document.querySelectorAll('.tab-btn');
const viewPanels = document.querySelectorAll('.view-panel');
const questionsWrapper = document.getElementById('questions-wrapper');
const questionCounter = document.getElementById('question-counter');

const adminModal = document.getElementById('admin-modal');
const openAdminBtn = document.getElementById('open-admin-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const addQuestionForm = document.getElementById('add-question-form');

// --- 1. LOGIN & CURTAIN OPEN ANIMATION ---
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = userEmailInput.value.trim();
    if (email) {
        state.userEmail = email;
        displayUserEmail.textContent = email;
        
        // Slide curtain up
        welcomeCurtain.classList.add('slide-up');
        
        // Allow interactions after curtain slides up
        setTimeout(() => {
            document.body.style.overflow = 'hidden'; 
        }, 800);
    }
});

// --- 2. PREVENT SCROLL / SWIPE BETWEEN MENUS VIA MOUSE/TOUCH ---
// Block external mouse wheel/swipe attempts to switch panels unintentionally
window.addEventListener('wheel', (e) => {
    // Prevent default global scroll jumping between categories
    // Only allow normal scrolling inside scrollable containers
    const isScrollable = e.target.closest('.main-content, .sidebar');
    if (!isScrollable) {
        e.preventDefault();
    }
}, { passive: false });

// --- 3. SUBJECT SWITCHING ---
subjectCards.forEach(card => {
    card.addEventListener('click', () => {
        subjectCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        
        state.activeSubject = card.getAttribute('data-subject');
        updateSubjectView();
    });
});

// --- 4. SUB-MENU TABS SWITCHING ---
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        state.activeTab = btn.getAttribute('data-tab');
        updateTabPanels();
    });
});

function updateTabPanels() {
    viewPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `${state.activeTab}-panel`) {
            panel.classList.add('active');
        }
    });

    if (state.activeTab === 'testlar') {
        renderQuestions();
    }
}

function updateSubjectView() {
    const subjectName = getSubjectName(state.activeSubject);
    document.getElementById('subject-title-cert').textContent = `${subjectName} - Milliy Sertifikat`;
    
    if (state.activeTab === 'testlar') {
        renderQuestions();
    }
}

function getSubjectName(key) {
    const names = {
        'matematika': 'Matematika',
        'fizika': 'Fizika',
        'ona-tili': 'Ona Tili va Adabiyot',
        'tarix': "O'zbekiston Tarixi"
    };
    return names[key] || 'Fan';
}

// --- 5. RENDER TEST QUESTIONS ---
function renderQuestions() {
    const list = state.questions[state.activeSubject] || [];
    questionCounter.textContent = `${list.length} ta savol`;

    if (list.length === 0) {
        questionsWrapper.innerHTML = `<p style="color: var(--text-muted);">Hozircha bu fandan testlar qo'shilmadi.</p>`;
        return;
    }

    questionsWrapper.innerHTML = list.map((q, qIndex) => `
        <div class="question-box">
            <div class="question-title">${qIndex + 1}. ${q.question}</div>
            <div class="options-list">
                ${q.options.map((opt, optIndex) => `
                    <div class="option-item" onclick="checkAnswer(this, ${qIndex}, ${optIndex})">
                        <i class="fa-regular fa-circle"></i>
                        <span>${opt}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// --- 6. CHECK ANSWER INTERACTION ---
window.checkAnswer = function(element, qIndex, selectedOpt) {
    const currentQuestions = state.questions[state.activeSubject];
    const q = currentQuestions[qIndex];
    const parent = element.parentElement;
    
    // Disable re-selection for this question
    const allOptions = parent.querySelectorAll('.option-item');
    allOptions.forEach(opt => opt.style.pointerEvents = 'none');

    if (selectedOpt === q.correct) {
        element.classList.add('correct');
        element.querySelector('i').className = 'fa-solid fa-circle-check';
    } else {
        element.classList.add('wrong');
        element.querySelector('i').className = 'fa-solid fa-circle-xmark';
        
        // Show correct answer
        allOptions[q.correct].classList.add('correct');
    }
};

// --- 7. ADMIN MODAL & ADDING QUESTIONS ---
openAdminBtn.addEventListener('click', () => adminModal.classList.add('active'));
closeModalBtn.addEventListener('click', () => adminModal.classList.remove('active'));

addQuestionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const subj = document.getElementById('modal-subject-select').value;
    const qText = document.getElementById('modal-q-text').value;
    const optA = document.getElementById('modal-opt-a').value;
    const optB = document.getElementById('modal-opt-b').value;
    const optC = document.getElementById('modal-opt-c').value;
    const correctIdx = parseInt(document.getElementById('modal-correct-idx').value);

    const newQuestion = {
        question: qText,
        options: [optA, optB, optC],
        correct: correctIdx
    };

    if (!state.questions[subj]) {
        state.questions[subj] = [];
    }

    state.questions[subj].push(newQuestion);
    
    // Reset & Close
    addQuestionForm.reset();
    adminModal.classList.remove('active');

    // If we added to current subject and tab, refresh
    if (subj === state.activeSubject && state.activeTab === 'testlar') {
        renderQuestions();
    }

    alert("Savol muvaffaqiyatli qo'shildi!");
});

// Initialize view
updateSubjectView();