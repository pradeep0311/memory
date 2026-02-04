/* ========================================
   DEEPU & VARSHA - VALENTINE'S DAY 2026
   Our First Valentine's Day Together 💕
   ======================================== */

// ==========================================
// GAME STATE
// ==========================================
const gameState = {
    levelsCompleted: [false, false, false, false, false],
    currentLevel: 0
};

// ==========================================
// PERSONALIZED CONTENT FOR VARSHA
// ==========================================

// Quiz questions about Deepu
const quizQuestions = [
    {
        question: "What's my favorite thing about being with you, Varsha?",
        options: [
            "I feel completely at peace",
            "I can be my true self",
            "Every moment feels special",
            "All of the above"
        ],
        correct: 3,
        sweetMessage: "You make me feel all of these things and so much more 💕"
    },
    {
        question: "What happened on 21st January 2026 that changed my life?",
        options: [
            "We had our first call",
            "We held hands for the first time",
            "We met each other",
            "We said 'I love you'"
        ],
        correct: 1,
        sweetMessage: "That moment when our hands touched... I knew you were my life partner 🤝💕"
    },
    {
        question: "What do I love most when you look at me?",
        options: [
            "Your beautiful eyes",
            "How you look INTO me, not past me",
            "Your smile",
            "Everything about the way you look at me"
        ],
        correct: 1,
        sweetMessage: "Nobody has ever made me feel so seen. Your eyes see my soul ✨"
    },
    {
        question: "What kind of relationship do I promise to give you?",
        options: [
            "A fun relationship",
            "A safe, peaceful, and respectful one",
            "A dramatic romantic one",
            "A perfect one"
        ],
        correct: 1,
        sweetMessage: "I promise to protect your peace and always choose respect over ego 🤍"
    },
    {
        question: "Where did I give you the best hug of my life?",
        options: [
            "At Numaish",
            "At the pottery workshop",
            "At the Botanical Garden",
            "At the Deloitte office"
        ],
        correct: 2,
        sweetMessage: "1st February at the Botanical Garden... I never wanted to let go 🌿💕"
    }
];

// Sweet responses for wrong answers (no punishment, only warmth)
const wrongAnswerResponses = [
    "That's sweet, but there's something even more special... 💕",
    "Aww, close! Try again, my love 🌸",
    "You're adorable. One more guess? 💗",
    "I love you for trying! There's another answer though... ✨"
];

// 8 Reasons why Deepu loves Varsha
const loveReasons = [
    "Because when you look into my eyes, I feel like I finally exist.",
    "Because you make ordinary moments feel like the most beautiful memories.",
    "Because you make me want to be a better person every single day.",
    "Because when I'm with you, I feel safe in a way I've never felt before.",
    "Because your hand in mine feels like home.",
    "Because you listen to me like my words actually matter.",
    "Because you're kind, genuine, and beautifully real.",
    "Because loving you is the easiest and most natural thing I've ever done."
];

// Special memories - Real moments from your relationship
const specialMemories = [
    {
        icon: "🤝",
        memory: "21st January 2026 — The day we held hands for the first time. That moment, I knew. I just knew you were going to be my life partner."
    },
    {
        icon: "🎨",
        memory: "Our first friend-date at the pottery workshop. Watching you create something with your hands... I fell a little more that day."
    },
    {
        icon: "🎡",
        memory: "25th January — Walking together at Numaish (Nampally Exhibition). Just us, the lights, the crowd... but I only saw you."
    },
    {
        icon: "💼",
        memory: "27th January — The TDR room at the Deloitte office. Where I asked you the most important question of my life. And you said yes."
    },
    {
        icon: "🌿",
        memory: "1st February — The Botanical Garden. The best hug of my entire life. I held you and the world stopped."
    },
    {
        icon: "👀",
        memory: "The way you look into my eyes. Not through me. INTO me. You see me. The real me. And you still choose to stay."
    }
];

// What Varsha means to Deepu
const meaningfulWords = [
    {
        word: "Home",
        meaning: "You are my home, Varsha. Not a place with walls. A feeling. A person. Wherever you are, that's where I belong."
    },
    {
        word: "Calm",
        meaning: "When the world feels heavy, you are my peace. My quiet. My calm in every storm. You make chaos feel manageable."
    },
    {
        word: "Safety",
        meaning: "With you, I can be vulnerable. I can be scared. I can be imperfect. And I know you'll still hold my hand."
    },
    {
        word: "Strength",
        meaning: "You make me stronger, Varsha. Not because you demand it, but because I want to be worthy of you."
    },
    {
        word: "Happiness",
        meaning: "I didn't know what real happiness felt like until you. Now, I can't imagine life without this feeling."
    },
    {
        word: "Forever",
        meaning: "I don't use this word lightly. But when I think of forever, I only see your face. Only you, Varsha."
    }
];

// ==========================================
// SCREEN MANAGEMENT
// ==========================================

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function startGame() {
    showScreen('levelSelect');
    updateLevelCards();
}

function goToLevelSelect() {
    showScreen('levelSelect');
    updateLevelCards();
}

function updateLevelCards() {
    for (let i = 1; i <= 5; i++) {
        const card = document.getElementById(`level${i}Card`);
        const status = document.getElementById(`level${i}Status`);

        if (i === 1 || gameState.levelsCompleted[i - 2]) {
            card.classList.remove('locked');
            if (gameState.levelsCompleted[i - 1]) {
                card.classList.add('completed');
                status.textContent = '✅ Completed';
            } else {
                status.textContent = '🔓 Unlocked';
            }
        } else if (i === 5) {
            if (gameState.levelsCompleted.slice(0, 4).every(c => c)) {
                card.classList.remove('locked');
                status.textContent = '💌 Ready to read';
            } else {
                status.textContent = '🔒 Complete all chapters first';
            }
        }
    }
}

function loadLevel(levelNum) {
    if (levelNum > 1 && !gameState.levelsCompleted[levelNum - 2]) {
        return;
    }
    if (levelNum === 5 && !gameState.levelsCompleted.slice(0, 4).every(c => c)) {
        return;
    }

    gameState.currentLevel = levelNum;
    showScreen(`level${levelNum}Screen`);

    switch (levelNum) {
        case 1:
            initQuizLevel();
            break;
        case 2:
            initHeartsLevel();
            break;
        case 3:
            initMemoryLevel();
            break;
        case 4:
            initWordsLevel();
            break;
        case 5:
            break;
    }
}

function completeLevel(levelNum) {
    gameState.levelsCompleted[levelNum - 1] = true;
    goToLevelSelect();
}

// ==========================================
// LEVEL 1: QUIZ GAME
// ==========================================

let currentQuestion = 0;

function initQuizLevel() {
    currentQuestion = 0;
    document.getElementById('quizComplete').classList.add('hidden');
    document.getElementById('quizContainer').classList.remove('hidden');
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestion >= quizQuestions.length) {
        showQuizComplete();
        return;
    }

    const q = quizQuestions[currentQuestion];
    document.getElementById('questionBox').innerHTML = `<p>${q.question}</p>`;

    const optionsBox = document.getElementById('optionsBox');
    optionsBox.innerHTML = '';

    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => selectAnswer(index);
        optionsBox.appendChild(btn);
    });

    const progress = ((currentQuestion) / quizQuestions.length) * 100;
    document.getElementById('quizProgress').style.width = `${progress}%`;

    document.getElementById('sweetMessage').classList.add('hidden');
}

function selectAnswer(index) {
    const q = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll('.option-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (index === q.correct) {
        buttons[index].classList.add('correct');
        showSweetMessage(q.sweetMessage);
    } else {
        buttons[index].classList.add('sweet');
        const randomResponse = wrongAnswerResponses[Math.floor(Math.random() * wrongAnswerResponses.length)];
        showSweetMessage(randomResponse);
    }

    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 2500);
}

function showSweetMessage(message) {
    const sweetMsg = document.getElementById('sweetMessage');
    sweetMsg.innerHTML = `<p>💕 ${message}</p>`;
    sweetMsg.classList.remove('hidden');
}

function showQuizComplete() {
    document.getElementById('quizContainer').classList.add('hidden');
    document.getElementById('quizComplete').classList.remove('hidden');
    document.getElementById('quizFinalMessage').textContent =
        "You know my heart so well, Varsha. That's why I trust you with it completely.";
}

// ==========================================
// LEVEL 2: HEARTS COLLECTION
// ==========================================

let heartsCollected = 0;

function initHeartsLevel() {
    heartsCollected = 0;
    document.getElementById('heartsCollected').textContent = '0';
    document.getElementById('heartsTotal').textContent = loveReasons.length;
    document.getElementById('level2Complete').classList.add('hidden');
    document.getElementById('loveReason').classList.add('hidden');

    spawnHearts();
}

function spawnHearts() {
    const gameArea = document.getElementById('gameArea');
    gameArea.innerHTML = '';

    const heartEmojis = ['💖', '💕', '💗', '💓', '💝', '💘', '❤️', '💞'];

    for (let i = 0; i < loveReasons.length; i++) {
        const heart = document.createElement('div');
        heart.className = 'collectible-heart';
        heart.textContent = heartEmojis[i % heartEmojis.length];
        heart.style.left = `${10 + Math.random() * 75}%`;
        heart.style.top = `${10 + Math.random() * 70}%`;
        heart.style.animationDelay = `${Math.random() * 2}s`;
        heart.onclick = () => collectHeart(heart, i);
        gameArea.appendChild(heart);
    }
}

function collectHeart(heartElement, index) {
    heartElement.style.transform = 'scale(2)';
    heartElement.style.opacity = '0';
    setTimeout(() => heartElement.remove(), 300);

    heartsCollected++;
    document.getElementById('heartsCollected').textContent = heartsCollected;

    const reasonBox = document.getElementById('loveReason');
    document.getElementById('reasonText').textContent = `"${loveReasons[index]}"`;
    reasonBox.classList.remove('hidden');

    setTimeout(() => {
        reasonBox.classList.add('hidden');
    }, 2500);

    if (heartsCollected >= loveReasons.length) {
        setTimeout(() => {
            document.getElementById('level2Complete').classList.remove('hidden');
        }, 3000);
    }
}

// ==========================================
// LEVEL 3: MEMORY CARDS
// ==========================================

let memoriesRevealed = 0;

function initMemoryLevel() {
    memoriesRevealed = 0;
    document.getElementById('level3Complete').classList.add('hidden');
    document.getElementById('memoryReveal').classList.add('hidden');

    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';

    specialMemories.forEach((mem, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.innerHTML = '❓';
        card.onclick = () => flipCard(card, index);
        grid.appendChild(card);
    });
}

function flipCard(card, index) {
    if (card.classList.contains('revealed')) return;

    card.classList.add('flipped', 'revealed');
    card.innerHTML = specialMemories[index].icon;

    memoriesRevealed++;

    const revealBox = document.getElementById('memoryReveal');
    document.getElementById('memoryText').textContent = specialMemories[index].memory;
    revealBox.classList.remove('hidden');

    if (memoriesRevealed >= specialMemories.length) {
        setTimeout(() => {
            document.getElementById('memoryReveal').classList.add('hidden');
            document.getElementById('level3Complete').classList.remove('hidden');
        }, 3500);
    }
}

function closeMemory() {
    document.getElementById('memoryReveal').classList.add('hidden');
}

// ==========================================
// LEVEL 4: WORD UNLOCK
// ==========================================

let wordsUnlocked = 0;

function initWordsLevel() {
    wordsUnlocked = 0;
    document.getElementById('level4Complete').classList.add('hidden');
    document.getElementById('wordMeaning').classList.add('hidden');

    const grid = document.getElementById('wordsGrid');
    grid.innerHTML = '';

    meaningfulWords.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'word-card';
        card.textContent = item.word;
        card.onclick = () => unlockWord(card, index);
        grid.appendChild(card);
    });
}

function unlockWord(card, index) {
    if (card.classList.contains('unlocked')) return;

    card.classList.add('unlocked');
    wordsUnlocked++;

    const meaningBox = document.getElementById('wordMeaning');
    document.getElementById('wordTitle').textContent = meaningfulWords[index].word;
    document.getElementById('wordDescription').textContent = meaningfulWords[index].meaning;
    meaningBox.classList.remove('hidden');

    if (wordsUnlocked >= meaningfulWords.length) {
        setTimeout(() => {
            document.getElementById('wordMeaning').classList.add('hidden');
            document.getElementById('level4Complete').classList.remove('hidden');
        }, 4000);
    } else {
        setTimeout(() => {
            meaningBox.classList.add('hidden');
        }, 3500);
    }
}

// ==========================================
// FINAL CELEBRATION
// ==========================================

function showFinalCelebration() {
    showScreen('celebrationScreen');
    createConfetti();
}

function createConfetti() {
    const container = document.getElementById('confettiCanvas');
    const shapes = ['❤️', '💕', '💖', '✨', '💗', '🌸', '💝', '💞'];

    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.fontSize = `${15 + Math.random() * 25}px`;
            confetti.style.animationDuration = `${3 + Math.random() * 2}s`;
            container.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }, i * 80);
    }
}

function restartGame() {
    gameState.levelsCompleted = [false, false, false, false, false];
    showScreen('welcomeScreen');
}

// ==========================================
// FLOATING HEARTS BACKGROUND
// ==========================================

function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['💕', '💗', '💖', '💓', '❤️', '🤍', '💜', '💞'];

    setInterval(() => {
        if (document.querySelectorAll('.floating-heart').length < 15) {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.animationDuration = `${6 + Math.random() * 4}s`;
            container.appendChild(heart);

            setTimeout(() => heart.remove(), 10000);
        }
    }, 1200);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', createFloatingHearts);
