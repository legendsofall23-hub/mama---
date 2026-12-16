
/* Floating stars */
const starArea = document.getElementById('stars');

for (let i = 0; i < 35; i++) {
  const star = document.createElement('span');
  star.className = 'star';
  star.textContent = Math.random() > 0.5 ? '✦' : '·';
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.fontSize = (8 + Math.random() * 14) + 'px';
  star.style.animationDelay = Math.random() * 8 + 's';
  starArea.appendChild(star);
}

/* Age counter: 21 December 2008 */
function updateAge() {
  const now = new Date();
  const birth = new Date(2008, 11, 21, 0, 0, 0);

  if (now < birth) return;

  let years = now.getFullYear() - birth.getFullYear();
  let anchor = new Date(2008 + years, 11, 21);

  if (anchor > now) {
    years--;
    anchor = new Date(2008 + years, 11, 21);
  }

  let months =
    (now.getFullYear() - anchor.getFullYear()) * 12 +
    now.getMonth() - anchor.getMonth();

  let monthAnchor = new Date(
    anchor.getFullYear(),
    anchor.getMonth() + months,
    21
  );

  if (monthAnchor > now) {
    months--;
    monthAnchor = new Date(
      anchor.getFullYear(),
      anchor.getMonth() + months,
      21
    );
  }

  let remaining = now - monthAnchor;

  const days = Math.floor(remaining / 86400000);
  remaining -= days * 86400000;

  const hours = Math.floor(remaining / 3600000);
  remaining -= hours * 3600000;

  const minutes = Math.floor(remaining / 60000);
  remaining -= minutes * 60000;

  const seconds = Math.floor(remaining / 1000);

  document.getElementById('years').textContent = years;
  document.getElementById('months').textContent = months;
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateAge();
setInterval(updateAge, 1000);

/* Memory photos */
const memoryGrid = document.getElementById('memoryGrid');

for (let i = 1; i <= 12; i++) {
  const item = document.createElement('div');
  item.className = 'memory-item';

  const img = document.createElement('img');
  img.src = `Assets/Photos/memory-${String(i).padStart(2, '0')}.jpg`;
  img.alt = `Memory ${i}`;

  const caption = document.createElement('p');
  caption.textContent = `Memory ${String(i).padStart(2, '0')}`;

  item.append(img, caption);
  memoryGrid.appendChild(item);
}

/* Friendship quiz */
const questions = [
  {
    q: "What is the special nickname used here?",
    answers: ["Mama", "Princess", "Boss", "Queen"],
    correct: 0
  },
  {
    q: "What makes a friendship special?",
    answers: ["Trust", "Expensive gifts", "Competition", "Nothing"],
    correct: 0
  },
  {
    q: "Who is this little website made for?",
    answers: ["Raksha", "A stranger", "Nobody", "Everyone"],
    correct: 0
  },
  {
    q: "What should we collect more of?",
    answers: ["Memories", "Arguments", "Problems", "Excuses"],
    correct: 0
  },
  {
    q: "What is the best part of friendship?",
    answers: ["Being there", "Showing off", "Keeping score", "Ignoring"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const countEl = document.getElementById('questionCount');
const feedbackEl = document.getElementById('quizFeedback');
const nextBtn = document.getElementById('nextQuestion');

function showQuestion() {
  const q = questions[currentQuestion];
  answered = false;
  countEl.textContent = `QUESTION ${currentQuestion + 1} / ${questions.length}`;
  questionEl.textContent = q.q;
  feedbackEl.textContent = '';
  nextBtn.hidden = true;
  answersEl.innerHTML = '';

  q.answers.forEach((answer, index) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = answer;

    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      if (index === q.correct) {
        score++;
        feedbackEl.textContent = 'Correct! ✨';
      } else {
        feedbackEl.textContent = 'Nice try! Keep going. 💛';
      }

      [...answersEl.children].forEach((button, i) => {
        button.disabled = true;
        if (i === q.correct) button.classList.add('selected');
      });

      nextBtn.hidden = false;
      nextBtn.textContent =
        currentQuestion === questions.length - 1
          ? 'See My Result'
          : 'Next Question →';
    });

    answersEl.appendChild(btn);
  });
}

nextBtn.addEventListener('click', () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    countEl.textContent = 'QUIZ COMPLETED';
    questionEl.textContent = `You scored ${score} / ${questions.length}!`;
    answersEl.innerHTML = '';
    feedbackEl.textContent = 'Thanks for playing! 💛';
    nextBtn.hidden = true;
  }
});

showQuestion();

/* Secret password */
const unlockBtn = document.getElementById('unlockBtn');

unlockBtn.addEventListener('click', unlockSecret);

document.getElementById('secretPassword').addEventListener('keydown', event => {
  if (event.key === 'Enter') unlockSecret();
});

function unlockSecret() {
  const password = document.getElementById('secretPassword').value
    .trim()
    .toLowerCase();

  const feedback = document.getElementById('passwordFeedback');
  const content = document.getElementById('secretContent');

  if (password === 'mama') {
    feedback.textContent = 'Unlocked! Welcome to your secret place. ✨';
    content.hidden = false;
    createSecretGallery();
  } else {
    feedback.textContent = 'Ahaa u are Wrong !!! Try again.';
  }
}

/* Secret gallery: one main photo + fourteen surrounding photos */
function createSecretGallery() {
  const gallery = document.getElementById('secretGallery');

  if (gallery.dataset.created === 'true') return;
  gallery.dataset.created = 'true';

  const positions = [
    'tile-1', 'tile-2', 'tile-3', 'tile-4', 'tile-5',
    'tile-6', 'main-tile',
    'tile-8', 'tile-9', 'tile-10', 'tile-11', 'tile-12',
    'tile-13', 'tile-14', 'tile-15'
  ];

  positions.forEach((position, index) => {
    const tile = document.createElement('div');
    tile.className = `tile ${position}`;

    const isMain = index === 6;
    const photoNumber = index < 6 ? index + 1 : index;

    const img = document.createElement('img');
    img.src = isMain
      ? 'Assets/Secret-Gallery/main.jpg'
      : `Assets/Secret-Gallery/photo-${String(photoNumber).padStart(2, '0')}.jpg`;
    img.alt = isMain ? 'Main memory' : `Secret memory ${photoNumber}`;

    const placeholder = document.createElement('div');
    placeholder.className = 'placeholder';
    placeholder.textContent = isMain ? 'MAIN PHOTO' : `PHOTO ${String(photoNumber).padStart(2, '0')}`;

    img.onerror = () => {
      img.style.display = 'none';
      placeholder.style.display = 'grid';
    };

    img.onload = () => {
      placeholder.style.display = 'none';
    };

    tile.append(img, placeholder);
    gallery.appendChild(tile);
  });
}
