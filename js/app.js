// Bg Tutor (bgtutor.com) - Interactive Logic

const SUBJECTS = [
    {
        id: 'algebra',
        category: 'math',
        tag: 'Mathematics',
        icon: '📐',
        title: 'Algebra I & II',
        desc: 'Linear equations, polynomials, quadratics, functions, and logarithms.',
        topics: ['Linear Systems & Inequalities', 'Quadratic Formula & Factoring', 'Exponential & Logarithmic Functions', 'Sequences & Series']
    },
    {
        id: 'geometry',
        category: 'math',
        tag: 'Mathematics',
        icon: '📏',
        title: 'Geometry & Trigonometry',
        desc: 'Euclidean proofs, triangles, circles, unit circle, and trig identities.',
        topics: ['Congruence & Similarity Proofs', 'Right Triangles & Sine/Cosine Laws', 'Circle Theorems & Area', 'Trigonometric Identities & Graphs']
    },
    {
        id: 'calculus',
        category: 'math',
        tag: 'Mathematics',
        icon: '∫',
        title: 'Pre-Calculus & Calculus',
        desc: 'Limits, derivatives, integrals, and AP Calculus AB/BC exam preparation.',
        topics: ['Limits & Continuity', 'Differentiation Rules & Optimization', 'Definite & Indefinite Integrals', 'Differential Equations']
    },
    {
        id: 'statistics',
        category: 'math',
        tag: 'Mathematics',
        icon: '📊',
        title: 'Statistics & Probability',
        desc: 'Data distributions, combinatorics, hypothesis testing, and regression.',
        topics: ['Descriptive Statistics & Z-Scores', 'Probability Rules & Distributions', 'Confidence Intervals', 'Chi-Square & Linear Regression']
    },
    {
        id: 'physics',
        category: 'science',
        tag: 'Sciences',
        icon: '⚡',
        title: 'High School Physics',
        desc: 'Kinematics, Newton’s laws, energy, waves, electricity, and magnetism.',
        topics: ['1D & 2D Kinematics', 'Forces, Momentum & Energy', 'Circuits & Electromagnetism', 'Optics & Wave Mechanics']
    },
    {
        id: 'chemistry',
        category: 'science',
        tag: 'Sciences',
        icon: '🧪',
        title: 'General Chemistry',
        desc: 'Atomic structure, stoichiometry, chemical bonding, acids/bases, and kinetics.',
        topics: ['Periodic Trends & Bonding', 'Moles & Stoichiometry', 'Thermochemistry & Equilibrium', 'Acids, Bases & Redox Reactions']
    },
    {
        id: 'biology',
        category: 'science',
        tag: 'Sciences',
        icon: '🧬',
        title: 'High School Biology',
        desc: 'Cell biology, genetics, evolution, human anatomy, and ecology.',
        topics: ['Cell Structure & Respiration', 'DNA Replication & Genetics', 'Natural Selection & Evolution', 'Ecosystems & Human Systems']
    },
    {
        id: 'english',
        category: 'humanities',
        tag: 'Humanities & Tech',
        icon: '📚',
        title: 'English Literature & Writing',
        desc: 'Rhetorical analysis, thesis-driven essays, grammar, and SAT/ACT reading.',
        topics: ['Analytical Essay Structure', 'Rhetorical Devices & Tone', 'Grammar & Punctuation Mastery', 'Critical Reading Strategies']
    },
    {
        id: 'cs',
        category: 'humanities',
        tag: 'Humanities & Tech',
        icon: '💻',
        title: 'Computer Science',
        desc: 'Python & Java fundamentals, algorithms, data structures, and AP CS.',
        topics: ['Variables, Loops & Conditionals', 'Functions & Recursion', 'Arrays, Lists & Dictionaries', 'Object-Oriented Programming']
    }
];

const FLASHCARD_DECKS = {
    math: [
        { q: 'What is the Quadratic Formula?', a: 'x = (-b ± √(b² - 4ac)) / (2a)' },
        { q: 'Pythagorean Identity in Trigonometry?', a: 'sin²(θ) + cos²(θ) = 1' },
        { q: 'Slope-Intercept Form of a Line?', a: 'y = mx + b (where m is slope and b is y-intercept)' },
        { q: 'Derivative of sin(x)?', a: 'cos(x)' }
    ],
    physics: [
        { q: 'Newton’s Second Law of Motion?', a: 'F = m · a (Net Force = mass × acceleration)' },
        { q: 'Formula for Kinetic Energy?', a: 'KE = ½mv²' },
        { q: 'Ohm’s Law relating Voltage, Current, and Resistance?', a: 'V = I · R' },
        { q: 'Acceleration due to gravity near Earth’s surface?', a: 'g ≈ 9.8 m/s² downward' }
    ],
    chemistry: [
        { q: 'Avogadro’s Number?', a: '6.022 × 10²³ particles per mole' },
        { q: 'Ideal Gas Law equation?', a: 'PV = nRT' },
        { q: 'What defines an acid in Brønsted-Lowry theory?', a: 'A proton (H⁺ ion) donor' },
        { q: 'pH of a neutral aqueous solution at 25°C?', a: 'pH = 7.0' }
    ],
    english: [
        { q: 'What is a Thesis Statement?', a: 'A clear, arguable central claim that guides an analytical or persuasive essay.' },
        { q: 'Difference between Metaphor and Simile?', a: 'A simile compares using "like" or "as"; a metaphor states one thing IS another.' },
        { q: 'What is Ethos in rhetoric?', a: 'An appeal to the speaker’s credibility, authority, or trustworthiness.' },
        { q: 'When do you use a semicolon (;)?', a: 'To join two closely related independent clauses without a coordinating conjunction.' }
    ]
};

const QUIZ_DATA = {
    math: [
        {
            q: 'Solve for x: 3x - 7 = 14',
            options: ['x = 5', 'x = 7', 'x = 21', 'x = 3'],
            answer: 1,
            explanation: 'Add 7 to both sides (3x = 21), then divide by 3 to get x = 7.'
        },
        {
            q: 'What is the slope of the line passing through (2, 3) and (6, 11)?',
            options: ['2', '4', '0.5', '8'],
            answer: 0,
            explanation: 'Slope m = (11 - 3) / (6 - 2) = 8 / 4 = 2.'
        },
        {
            q: 'If f(x) = x² + 2x, what is f(3)?',
            options: ['11', '15', '9', '12'],
            answer: 1,
            explanation: 'Substitute x = 3: 3² + 2(3) = 9 + 6 = 15.'
        }
    ],
    science: [
        {
            q: 'A 5 kg object accelerates at 4 m/s². What is the net force acting on it?',
            options: ['9 N', '1.25 N', '20 N', '40 N'],
            answer: 2,
            explanation: 'Using F = ma: 5 kg × 4 m/s² = 20 N.'
        },
        {
            q: 'Which subatomic particle determines the atomic number of an element?',
            options: ['Neutron', 'Proton', 'Electron', 'Photon'],
            answer: 1,
            explanation: 'The number of protons in the nucleus defines the element’s atomic number.'
        },
        {
            q: 'During which cellular process is glucose broken down to produce ATP?',
            options: ['Photosynthesis', 'Cellular Respiration', 'Mitosis', 'Osmosis'],
            answer: 1,
            explanation: 'Cellular respiration converts glucose and oxygen into usable ATP energy.'
        }
    ],
    english: [
        {
            q: 'Identify the figure of speech: "The wind whispered secrets through the trees."',
            options: ['Hyperbole', 'Personification', 'Alliteration', 'Oxymoron'],
            answer: 1,
            explanation: 'Giving human qualities ("whispered secrets") to wind is personification.'
        },
        {
            q: 'Choose the grammatically correct sentence:',
            options: [
                'Neither the students nor the teacher were ready.',
                'Neither the students nor the teacher was ready.',
                'Neither the students or the teacher was ready.',
                'Neither the student nor the teachers was ready.'
            ],
            answer: 1,
            explanation: 'With "neither/nor", the verb agrees with the closer subject ("teacher" -> singular "was").'
        },
        {
            q: 'Which rhetorical appeal relies on logic, statistics, and evidence?',
            options: ['Pathos', 'Ethos', 'Logos', 'Kairos'],
            answer: 2,
            explanation: 'Logos appeals to reason, logic, and factual evidence.'
        }
    ]
};

// Render Subjects
function renderSubjects(filter = 'all') {
    const grid = document.getElementById('subjectsGrid');
    const filtered = filter === 'all' ? SUBJECTS : SUBJECTS.filter(s => s.category === filter);

    grid.innerHTML = filtered.map(subj => `
        <div class="subject-card">
            <div>
                <div class="subject-icon">${subj.icon}</div>
                <span class="subject-tag">${subj.tag}</span>
                <h3>${subj.title}</h3>
                <p>${subj.desc}</p>
            </div>
            <button class="btn btn-outline btn-block" onclick="openSyllabus('${subj.id}')">View Topics & Book</button>
        </div>
    `).join('');
}

// Subject Filter Event Listeners
document.getElementById('subjectFilters').addEventListener('click', (e) => {
    if (!e.target.classList.contains('tab')) return;
    document.querySelectorAll('.tab').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    renderSubjects(e.target.dataset.filter);
});

// Syllabus Modal
function openSyllabus(subjectId) {
    const subj = SUBJECTS.find(s => s.id === subjectId);
    if (!subj) return;
    document.getElementById('modalCategory').textContent = subj.tag;
    document.getElementById('modalTitle').textContent = subj.title;
    document.getElementById('modalDesc').textContent = subj.desc;
    document.getElementById('modalTopics').innerHTML = subj.topics.map(t => `<li>✔ ${t}</li>`).join('');
    openModal('syllabusModal');
}

// Step-by-Step Quadratic Solver
function solveQuadratic() {
    const a = parseFloat(document.getElementById('coefA').value);
    const b = parseFloat(document.getElementById('coefB').value);
    const c = parseFloat(document.getElementById('coefC').value);
    const out = document.getElementById('quadraticOutput');

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        out.innerHTML = '<strong>Error:</strong> Please enter valid numbers for a, b, and c.';
        return;
    }
    if (a === 0) {
        if (b === 0) {
            out.innerHTML = 'Not a valid equation (both a and b cannot be 0).';
        } else {
            const x = (-c / b).toFixed(4);
            out.innerHTML = `<strong>Linear Equation:</strong> ${b}x + (${c}) = 0<br><strong>Solution:</strong> x = ${parseFloat(x)}`;
        }
        return;
    }

    const discriminant = b * b - 4 * a * c;
    let steps = `<strong>Equation:</strong> ${a}x² + (${b})x + (${c}) = 0<br>`;
    steps += `<strong>Step 1 (Discriminant Δ = b² - 4ac):</strong> (${b})² - 4(${a})(${c}) = <strong>${discriminant}</strong><br>`;

    if (discriminant > 0) {
        const x1 = ((-b + Math.sqrt(discriminant)) / (2 * a)).toFixed(4);
        const x2 = ((-b - Math.sqrt(discriminant)) / (2 * a)).toFixed(4);
        steps += `<strong>Step 2 (Two Real Roots):</strong> Δ > 0, so there are two distinct real solutions.<br>`;
        steps += `<strong>Result:</strong> x₁ = <strong>${parseFloat(x1)}</strong>, x₂ = <strong>${parseFloat(x2)}</strong>`;
    } else if (discriminant === 0) {
        const x = (-b / (2 * a)).toFixed(4);
        steps += `<strong>Step 2 (One Real Root):</strong> Δ = 0, so there is one repeated root.<br>`;
        steps += `<strong>Result:</strong> x = <strong>${parseFloat(x)}</strong>`;
    } else {
        const realPart = (-b / (2 * a)).toFixed(3);
        const imagPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(3);
        steps += `<strong>Step 2 (Complex Roots):</strong> Δ < 0, yielding complex conjugate roots.<br>`;
        steps += `<strong>Result:</strong> x = <strong>${parseFloat(realPart)} ± ${parseFloat(imagPart)}i</strong>`;
    }

    out.innerHTML = steps;
}

// Flashcard Logic
let currentDeck = 'math';
let currentCardIndex = 0;

function loadFlashcardDeck() {
    currentDeck = document.getElementById('deckSelect').value;
    currentCardIndex = 0;
    updateFlashcardUI();
}

function updateFlashcardUI() {
    const deck = FLASHCARD_DECKS[currentDeck];
    const card = deck[currentCardIndex];
    const cardEl = document.getElementById('flashcard');
    cardEl.classList.remove('flipped');
    document.getElementById('cardQuestion').textContent = card.q;
    document.getElementById('cardAnswer').textContent = card.a;
    document.getElementById('cardCounter').textContent = `${currentCardIndex + 1} / ${deck.length}`;
}

function flipCard() {
    document.getElementById('flashcard').classList.toggle('flipped');
}

function nextCard() {
    const deck = FLASHCARD_DECKS[currentDeck];
    currentCardIndex = (currentCardIndex + 1) % deck.length;
    updateFlashcardUI();
}

function prevCard() {
    const deck = FLASHCARD_DECKS[currentDeck];
    currentCardIndex = (currentCardIndex - 1 + deck.length) % deck.length;
    updateFlashcardUI();
}

// Practice Quiz Engine
let currentQuizSubject = 'math';
let quizIndex = 0;
let quizScore = 0;

function startQuiz() {
    currentQuizSubject = document.getElementById('quizSubject').value;
    quizIndex = 0;
    quizScore = 0;
    document.getElementById('scoreDisplay').textContent = quizScore;
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const questions = QUIZ_DATA[currentQuizSubject];
    const qObj = questions[quizIndex];
    document.getElementById('quizQuestion').textContent = qObj.q;
    document.getElementById('quizFeedback').textContent = '';
    document.getElementById('quizProgress').textContent = `Question ${quizIndex + 1} of ${questions.length}`;
    document.getElementById('nextQuizBtn').disabled = true;

    const optionsDiv = document.getElementById('quizOptions');
    optionsDiv.innerHTML = qObj.options.map((opt, idx) =>
        `<button class="quiz-option" onclick="selectQuizOption(${idx})">${opt}</button>`
    ).join('');
}

function selectQuizOption(selectedIdx) {
    const questions = QUIZ_DATA[currentQuizSubject];
    const qObj = questions[quizIndex];
    const buttons = document.querySelectorAll('.quiz-option');

    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === qObj.answer) btn.classList.add('correct');
        if (idx === selectedIdx && idx !== qObj.answer) btn.classList.add('wrong');
    });

    const feedback = document.getElementById('quizFeedback');
    if (selectedIdx === qObj.answer) {
        quizScore++;
        document.getElementById('scoreDisplay').textContent = quizScore;
        feedback.innerHTML = `✅ <strong>Correct!</strong> ${qObj.explanation}`;
        feedback.style.color = '#15803d';
    } else {
        feedback.innerHTML = `❌ <strong>Not quite.</strong> ${qObj.explanation}`;
        feedback.style.color = '#b91c1c';
    }

    const nextBtn = document.getElementById('nextQuizBtn');
    nextBtn.disabled = false;
    nextBtn.textContent = quizIndex < questions.length - 1 ? 'Next Question' : 'Restart Quiz';
}

function nextQuizQuestion() {
    const questions = QUIZ_DATA[currentQuizSubject];
    if (quizIndex < questions.length - 1) {
        quizIndex++;
        renderQuizQuestion();
    } else {
        startQuiz();
    }
}

// Booking Form Handler
function handleBooking(e) {
    e.preventDefault();
    const name = document.getElementById('studentName').value;
    const grade = document.getElementById('gradeLevel').value;
    const subject = document.getElementById('bookSubject').value;
    const email = document.getElementById('studentEmail').value;

    const box = document.getElementById('bookingConfirmation');
    box.classList.remove('hidden');
    box.innerHTML = `🎉 Thank you, <strong>${name}</strong>! Your free 30-minute <strong>${subject}</strong> (${grade}) trial session request has been registered on <strong>bgtutor.com</strong>. Confirmation details sent to <em>${email}</em>.`;
    e.target.reset();
}

// Modal Helpers & Login
function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const status = document.getElementById('loginStatus');
    status.classList.remove('hidden');
    status.innerHTML = `Welcome back to <strong>Bg Tutor</strong>, ${email}! Loading your dashboard...`;
    setTimeout(() => {
        closeModal('loginModal');
        status.classList.add('hidden');
    }, 1500);
}

// Mobile Menu Toggle
document.getElementById('mobileToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
});

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    renderSubjects();
    solveQuadratic();
    loadFlashcardDeck();
    startQuiz();
});
  
