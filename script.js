const questions = [
  {
    text: "太陽系で最も大きな惑星はどれですか？",
    choices: ["土星", "木星", "天王星", "海王星"],
    correct: 1,
    explanation: "木星は直径が地球の約11倍で、太陽系最大の惑星です。",
  },
  {
    text: "人体の中で最も大きな臓器はどれですか？",
    choices: ["肝臓", "肺", "皮膚", "小腸"],
    correct: 2,
    explanation: "皮膚は体表面全体を覆う臓器で、面積は約1.5〜2㎡にもなります。",
  },
  {
    text: "日本で最も長い川はどれですか？",
    choices: ["利根川", "信濃川", "阿賀野川", "石狩川"],
    correct: 1,
    explanation: "信濃川は全長367kmで、日本最長の川です。",
  },
  {
    text: "「モナ・リザ」を描いたのは誰ですか？",
    choices: ["ミケランジェロ", "ラファエロ", "ボッティチェリ", "レオナルド・ダ・ヴィンチ"],
    correct: 3,
    explanation: "モナ・リザはレオナルド・ダ・ヴィンチが16世紀初頭に描いた油彩画です。",
  },
  {
    text: "日本の国鳥はどれですか？",
    choices: ["タンチョウ", "ウグイス", "キジ", "ハクチョウ"],
    correct: 2,
    explanation: "キジは1947年に日本の国鳥に定められました。雄は鮮やかな羽色が特徴です。",
  },
  {
    text: "水の化学式はどれですか？",
    choices: ["CO₂", "H₂O", "NaCl", "O₂"],
    correct: 1,
    explanation: "水（H₂O）は水素原子2つと酸素原子1つが結合した化合物です。",
  },
  {
    text: "世界で最も面積の大きい国はどれですか？",
    choices: ["カナダ", "中国", "アメリカ", "ロシア"],
    correct: 3,
    explanation: "ロシアの国土面積は約1,710万㎢で、世界最大です。日本の約45倍にあたります。",
  },
  {
    text: "光が1秒間に進む距離はおよそどれですか？",
    choices: ["約3万km", "約30万km", "約300万km", "約3,000万km"],
    correct: 1,
    explanation: "光速は秒速約30万km（正確には299,792,458 m/s）です。",
  },
  {
    text: "「ハリー・ポッター」シリーズの作者は誰ですか？",
    choices: ["J.R.R.トールキン", "C.S.ルイス", "J.K.ローリング", "ロアルド・ダール"],
    correct: 2,
    explanation: "J.K.ローリングが1997年に第1作を発表し、世界的なベストセラーとなりました。",
  },
  {
    text: "血液中で酸素を運ぶ役割を担うものはどれですか？",
    choices: ["白血球", "血小板", "血漿", "赤血球"],
    correct: 3,
    explanation: "赤血球に含まれるヘモグロビンが酸素と結合し、全身に酸素を届けます。",
  },
];

const scoreComments = [
  "まだまだ伸びしろがあります！",
  "もう少し勉強してみましょう！",
  "惜しい！復習してみましょう。",
  "まずまずの成績です！",
  "なかなか優秀です！",
  "半分以上正解！この調子で頑張りましょう。",
  "かなり知識がありますね！",
  "なかなか優秀です！",
  "素晴らしい成績です！",
  "あと一歩でパーフェクト！",
  "完璧です！全問正解おめでとう！",
];

let currentIndex = 0;
let score = 0;
let answered = false;

const startScreen  = document.getElementById("start-screen");
const quizScreen   = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");
const scoreCounter   = document.getElementById("score-counter");
const progressFill   = document.getElementById("progress-fill");
const questionText   = document.getElementById("question-text");
const choicesEl      = document.getElementById("choices");
const feedbackEl     = document.getElementById("feedback");
const feedbackIcon   = document.getElementById("feedback-icon");
const feedbackText   = document.getElementById("feedback-text");
const nextBtn        = document.getElementById("next-btn");

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("retry-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", goNext);

function startQuiz() {
  currentIndex = 0;
  score = 0;
  showScreen(quizScreen);
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = questions[currentIndex];

  questionNumber.textContent = `問題 ${currentIndex + 1} / ${questions.length}`;
  scoreCounter.textContent   = `${score} / ${currentIndex} 正解`;
  progressFill.style.width   = `${(currentIndex / questions.length) * 100}%`;

  questionText.textContent = q.text;

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => selectAnswer(i));
    choicesEl.appendChild(btn);
  });

  feedbackEl.className = "feedback hidden";
  nextBtn.classList.add("hidden");
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll(".choice-btn");

  buttons.forEach((btn) => (btn.disabled = true));
  buttons[q.correct].classList.add("correct");

  if (selectedIndex === q.correct) {
    score++;
    feedbackEl.className = "feedback correct";
    feedbackIcon.textContent = "✓";
    feedbackText.textContent = `正解！　${q.explanation}`;
  } else {
    buttons[selectedIndex].classList.add("wrong");
    feedbackEl.className = "feedback wrong";
    feedbackIcon.textContent = "✗";
    feedbackText.textContent = `不正解。　${q.explanation}`;
  }

  const isLast = currentIndex === questions.length - 1;
  nextBtn.textContent = isLast ? "結果を見る" : "次の問題へ →";
  nextBtn.classList.remove("hidden");
}

function goNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  progressFill.style.width = "100%";

  document.getElementById("score-number").textContent = score;
  document.getElementById("score-comment").textContent =
    `${questions.length}問中${score}問正解！　${scoreComments[score]}`;

  showScreen(resultScreen);
}

function showScreen(target) {
  [startScreen, quizScreen, resultScreen].forEach((s) => s.classList.add("hidden"));
  target.classList.remove("hidden");
}
