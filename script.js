// 58개 기초 만주어 자모 데이터
const ALPHABET_DATA = [
  // 1. 모음 (6개)
  { id: 1, group: "vowels", groupName: "모음", manchu: "ᠠ", translit: "a" },
  { id: 2, group: "vowels", groupName: "모음", manchu: "ᡝ", translit: "e" },
  { id: 3, group: "vowels", groupName: "모음", manchu: "ᡳ", translit: "i" },
  { id: 4, group: "vowels", groupName: "모음", manchu: "ᠣ", translit: "o" },
  { id: 5, group: "vowels", groupName: "모음", manchu: "ᡠ", translit: "u" },
  { id: 6, group: "vowels", groupName: "모음", manchu: "ᡡ", translit: "ū" },

  // 2. n 그룹 (6개)
  { id: 7, group: "n", groupName: "n 그룹", manchu: "ᠨᠠ", translit: "na" },
  { id: 8, group: "n", groupName: "n 그룹", manchu: "ᠨᡝ", translit: "ne" },
  { id: 9, group: "n", groupName: "n 그룹", manchu: "ᠨᡳ", translit: "ni" },
  { id: 10, group: "n", groupName: "n 그룹", manchu: "ᠨᠣ", translit: "no" },
  { id: 11, group: "n", groupName: "n 그룹", manchu: "ᠨᡠ", translit: "nu" },
  { id: 12, group: "n", groupName: "n 그룹", manchu: "ᠨᡡ", translit: "nū" },

  // 3. k / g / h 그룹 (양성) (9개)
  { id: 13, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡴᠠ", translit: "ka" },
  { id: 14, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡤᠠ", translit: "ga" },
  { id: 15, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡥᠠ", translit: "ha" },
  { id: 16, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡴᠣ", translit: "ko" },
  { id: 17, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡤᠣ", translit: "go" },
  { id: 18, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡥᠣ", translit: "ho" },
  { id: 19, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡴᡡ", translit: "kū" },
  { id: 20, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡤᡡ", translit: "gū" },
  { id: 21, group: "kgh-yang", groupName: "k / g / h 그룹 (양성)", manchu: "ᡥᡡ", translit: "hū" },

  // 4. b / p 그룹 (12개)
  { id: 22, group: "bp", groupName: "b / p 그룹", manchu: "ᠪᠠ", translit: "ba" },
  { id: 23, group: "bp", groupName: "b / p 그룹", manchu: "ᠪᡝ", translit: "be" },
  { id: 24, group: "bp", groupName: "b / p 그룹", manchu: "ᠪᡳ", translit: "bi" },
  { id: 25, group: "bp", groupName: "b / p 그룹", manchu: "ᠪᠣ", translit: "bo" },
  { id: 26, group: "bp", groupName: "b / p 그룹", manchu: "ᠪᡠ", translit: "bu" },
  { id: 27, group: "bp", groupName: "b / p 그룹", manchu: "ᠪᡡ", translit: "bū" },
  { id: 28, group: "bp", groupName: "b / p 그룹", manchu: "ᡦᠠ", translit: "pa" },
  { id: 29, group: "bp", groupName: "b / p 그룹", manchu: "ᡦᡝ", translit: "pe" },
  { id: 30, group: "bp", groupName: "b / p 그룹", manchu: "ᡦᡳ", translit: "pi" },
  { id: 31, group: "bp", groupName: "b / p 그룹", manchu: "ᡦᠣ", translit: "po" },
  { id: 32, group: "bp", groupName: "b / p 그룹", manchu: "ᡦᡠ", translit: "pu" },
  { id: 33, group: "bp", groupName: "b / p 그룹", manchu: "ᡦᡡ", translit: "pū" },

  // 5. s / š 그룹 (12개)
  { id: 34, group: "sss", groupName: "s / š 그룹", manchu: "ᠰᠠ", translit: "sa" },
  { id: 35, group: "sss", groupName: "s / š 그룹", manchu: "ᠰᡝ", translit: "se" },
  { id: 36, group: "sss", groupName: "s / š 그룹", manchu: "ᠰᡳ", translit: "si" },
  { id: 37, group: "sss", groupName: "s / š 그룹", manchu: "ᠰᠣ", translit: "so" },
  { id: 38, group: "sss", groupName: "s / š 그룹", manchu: "ᠰᡠ", translit: "su" },
  { id: 39, group: "sss", groupName: "s / š 그룹", manchu: "ᠰᡡ", translit: "sū" },
  { id: 40, group: "sss", groupName: "s / š 그룹", manchu: "ᡧᠠ", translit: "ša (xa)" },
  { id: 41, group: "sss", groupName: "s / š 그룹", manchu: "ᡧᡝ", translit: "še (xe)" },
  { id: 42, group: "sss", groupName: "s / š 그룹", manchu: "ᡧᡳ", translit: "ši (xi)" },
  { id: 43, group: "sss", groupName: "s / š 그룹", manchu: "ᡧᠣ", translit: "šo (xo)" },
  { id: 44, group: "sss", groupName: "s / š 그룹", manchu: "ᡧᡠ", translit: "šu (xu)" },
  { id: 45, group: "sss", groupName: "s / š 그룹", manchu: "ᡧᡡ", translit: "šū (xv)" },

  // 6. t / d 그룹 (10개)
  { id: 46, group: "td", groupName: "t / d 그룹", manchu: "ᡨᠠ", translit: "ta" },
  { id: 47, group: "td", groupName: "t / d 그룹", manchu: "ᡩᠠ", translit: "da" },
  { id: 48, group: "td", groupName: "t / d 그룹", manchu: "ᡨᡝ", translit: "te" },
  { id: 49, group: "td", groupName: "t / d 그룹", manchu: "ᡩᡝ", translit: "de" },
  { id: 50, group: "td", groupName: "t / d 그룹", manchu: "ᡨᡳ", translit: "ti" },
  { id: 51, group: "td", groupName: "t / d 그룹", manchu: "ᡩᡳ", translit: "di" },
  { id: 52, group: "td", groupName: "t / d 그룹", manchu: "ᡨᠣ", translit: "to" },
  { id: 53, group: "td", groupName: "t / d 그룹", manchu: "ᡩᠣ", translit: "do" },
  { id: 54, group: "td", groupName: "t / d 그룹", manchu: "ᡨᡠ", translit: "tu" },
  { id: 55, group: "td", groupName: "t / d 그룹", manchu: "ᡩᡠ", translit: "du" },

  // 7. l / m 그룹 (12개)
  { id: 56, group: "lm", groupName: "l / m 그룹", manchu: "ᠯᠠ", translit: "la" },
  { id: 57, group: "lm", groupName: "l / m 그룹", manchu: "ᠯᡝ", translit: "le" },
  { id: 58, group: "lm", groupName: "l / m 그룹", manchu: "ᠯᡳ", translit: "li" },
  { id: 59, group: "lm", groupName: "l / m 그룹", manchu: "ᠯᠣ", translit: "lo" },
  { id: 60, group: "lm", groupName: "l / m 그룹", manchu: "ᠯᡠ", translit: "lu" },
  { id: 61, group: "lm", groupName: "l / m 그룹", manchu: "ᠯᡡ", translit: "lū" },
  { id: 62, group: "lm", groupName: "l / m 그룹", manchu: "ᠮᠠ", translit: "ma" },
  { id: 63, group: "lm", groupName: "l / m 그룹", manchu: "ᠮᡝ", translit: "me" },
  { id: 64, group: "lm", groupName: "l / m 그룹", manchu: "ᠮᡳ", translit: "mi" },
  { id: 65, group: "lm", groupName: "l / m 그룹", manchu: "ᠮᠣ", translit: "mo" },
  { id: 66, group: "lm", groupName: "l / m 그룹", manchu: "ᠮᡠ", translit: "mu" },
  { id: 67, group: "lm", groupName: "l / m 그룹", manchu: "ᠮᡡ", translit: "mū" },

  // 8. c / j 그룹 (12개)
  { id: 68, group: "cj", groupName: "c / j 그룹", manchu: "ᠴᠠ", translit: "ca" },
  { id: 69, group: "cj", groupName: "c / j 그룹", manchu: "ᠴᡝ", translit: "ce" },
  { id: 70, group: "cj", groupName: "c / j 그룹", manchu: "ᠴᡳ", translit: "ci" },
  { id: 71, group: "cj", groupName: "c / j 그룹", manchu: "ᠴᠣ", translit: "co" },
  { id: 72, group: "cj", groupName: "c / j 그룹", manchu: "ᠴᡠ", translit: "cu" },
  { id: 73, group: "cj", groupName: "c / j 그룹", manchu: "ᠴᡡ", translit: "cū" },
  { id: 74, group: "cj", groupName: "c / j 그룹", manchu: "ᠵᠠ", translit: "ja" },
  { id: 75, group: "cj", groupName: "c / j 그룹", manchu: "ᠵᡝ", translit: "je" },
  { id: 76, group: "cj", groupName: "c / j 그룹", manchu: "ᠵᡳ", translit: "ji" },
  { id: 77, group: "cj", groupName: "c / j 그룹", manchu: "ᠵᠣ", translit: "jo" },
  { id: 78, group: "cj", groupName: "c / j 그룹", manchu: "ᠵᡠ", translit: "ju" },
  { id: 79, group: "cj", groupName: "c / j 그룹", manchu: "ᠵᡡ", translit: "jū" },

  // 9. y 그룹 (5개)
  { id: 80, group: "y", groupName: "y 그룹", manchu: "ᠶᠠ", translit: "ya" },
  { id: 81, group: "y", groupName: "y 그룹", manchu: "ᠶᡝ", translit: "ye" },
  { id: 82, group: "y", groupName: "y 그룹", manchu: "ᠶᠣ", translit: "yo" },
  { id: 83, group: "y", groupName: "y 그룹", manchu: "ᠶᡠ", translit: "yu" },
  { id: 84, group: "y", groupName: "y 그룹", manchu: "ᠶᡡ", translit: "yū" },

  // 10. k / g / h 그룹 (음성) (9개)
  { id: 85, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡴᡝ", translit: "ke" },
  { id: 86, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡤᡝ", translit: "ge" },
  { id: 87, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡥᡝ", translit: "he" },
  { id: 88, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡴᡳ", translit: "ki" },
  { id: 90, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡥᡳ", translit: "hi" },
  { id: 89, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡤᡳ", translit: "gi" },
  { id: 91, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡴᡠ", translit: "ku" },
  { id: 92, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡤᡠ", translit: "gu" },
  { id: 93, group: "kgh-eiu", groupName: "k / g / h 그룹 (음성)", manchu: "ᡥᡠ", translit: "hu" },

  // 11. r / f / w 그룹 (12개)
  { id: 94, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡵᠠ", translit: "ra" },
  { id: 95, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡵᡝ", translit: "re" },
  { id: 96, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡵᡳ", translit: "ri" },
  { id: 97, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡵᠣ", translit: "ro" },
  { id: 98, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡵᡠ", translit: "ru" },
  { id: 99, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡶᠠ", translit: "fa" },
  { id: 100, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡶᡝ", translit: "fe" },
  { id: 101, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡶᡳ", translit: "fi" },
  { id: 102, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡶᠣ", translit: "fo" },
  { id: 103, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᡶᡠ", translit: "fu" },
  { id: 104, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᠸᠠ", translit: "wa" },
  { id: 105, group: "rfw", groupName: "r / f / w 그룹", manchu: "ᠸᡝ", translit: "we" }
];

// 퀴즈 관련 상태
let quizMode = 1; // 1: 만문 -> 전사, 2: 전사 -> 만문
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let isAnswering = false;

// 초기화 및 구역 로드
window.addEventListener('DOMContentLoaded', () => {
  renderAlphabetChart();
  
  // URL 해시에 따라 초기 섹션 보여주기
  const hash = window.location.hash.replace('#', '');
  if (['intro', 'chart', 'practice'].includes(hash)) {
    switchSection(hash);
  }
});

// 구역(Section) 전환 로직
function switchSection(sectionId) {
  // 1. 모든 네비게이션 버튼 비활성화 및 활성화
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  const activeNavBtn = document.getElementById(`btn-nav-${sectionId}`);
  if (activeNavBtn) activeNavBtn.classList.add('active');

  // 2. 모든 섹션 닫고 타깃 섹션 오픈
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => {
    sec.classList.remove('active');
  });

  const targetSection = document.getElementById(`section-${sectionId}`);
  if (targetSection) {
    targetSection.classList.add('active');
    // 스크롤 탑
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // 해시 업데이트
    window.location.hash = sectionId;
  }
}

// 자모표 동적 렌더링
function renderAlphabetChart() {
  const chartContainer = document.getElementById('chart-container');
  if (!chartContainer) return;

  // 그룹명 및 그룹 순서대로 정리
  const groups = {};
  ALPHABET_DATA.forEach(item => {
    if (!groups[item.group]) {
      groups[item.group] = {
        name: item.groupName,
        items: []
      };
    }
    groups[item.group].items.push(item);
  });

  chartContainer.innerHTML = '';

  for (const groupKey in groups) {
    const group = groups[groupKey];
    const groupSection = document.createElement('section');
    groupSection.className = 'group-section';
    groupSection.setAttribute('aria-labelledby', `header-${groupKey}`);
    
    groupSection.innerHTML = `
      <div class="group-header">
        <h2 class="group-title" id="header-${groupKey}">${group.name}</h2>
        <span class="group-count">${group.items.length}개 음절</span>
      </div>
      <div class="group-grid" id="grid-${groupKey}"></div>
    `;
    
    chartContainer.appendChild(groupSection);

    const gridContainer = document.getElementById(`grid-${groupKey}`);
    group.items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'char-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `만주 문자 ${item.manchu}, 뮐렌도르프 전사 ${item.translit}`);
      
      card.innerHTML = `
        <div class="char-manchu" aria-hidden="true">${item.manchu}</div>
        <div class="char-translit">${item.translit}</div>
      `;
      
      // 접근성 지원 (엔터키/스페이스바 대응)
      card.addEventListener('keydown', (e) => {
        if(e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          showCardQuizPrompt(item);
        }
      });
      
      // 클릭 시 미니 연출
      card.addEventListener('click', (e) => {
        showCardQuizPrompt(item, e);
      });

      gridContainer.appendChild(card);
    });
  }
}

// 자모표 카드 클릭 시 연습 모드로 바로 가거나 가볍게 정보 노출
function showCardQuizPrompt(item, event) {
  if (!event) return;
  const target = event.currentTarget;
  const prevScale = target.style.transform;
  target.style.transform = 'scale(0.95)';
  setTimeout(() => {
    target.style.transform = prevScale;
  }, 150);
}

// 연습 모드 설정
function setPracticeMode(mode) {
  quizMode = mode;
  document.querySelectorAll('.mode-select-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`btn-mode-${mode}`).classList.add('active');

  // 로비 화면으로 전환
  document.getElementById('quiz-lobby').style.display = 'block';
  document.getElementById('quiz-play').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'none';
}

function toggleModeAndRestart() {
  const nextMode = quizMode === 1 ? 2 : 1;
  setPracticeMode(nextMode);
  startQuiz();
}

// 무작위로 배열 섞기 (Fisher-Yates)
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// 퀴즈 시작 로직
function startQuiz() {
  // 1. 전체 자모 중 10개 랜덤 선택 (중복 제거)
  const shuffledAll = shuffleArray(ALPHABET_DATA);
  currentQuestions = shuffledAll.slice(0, 10);
  currentQuestionIndex = 0;
  score = 0;
  isAnswering = false;

  // 2. 화면 전환
  document.getElementById('quiz-lobby').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('quiz-play').style.display = 'block';

  // 3. 문제 제시
  showQuestion();
}

// 문제 노출
function showQuestion() {
  isAnswering = false;
  const currentItem = currentQuestions[currentQuestionIndex];

  // 1. 헤더 갱신
  document.getElementById('quiz-step-text').innerText = `문제 ${currentQuestionIndex + 1} / 10`;
  document.getElementById('quiz-score-text').innerText = `맞춘 개수: ${score}`;
  
  // 프로그레스바 갱신
  const percent = (currentQuestionIndex / 10) * 100;
  document.getElementById('quiz-progressbar').style.width = `${percent}%`;

  // 2. 질문 영역 렌더링
  const questionContainer = document.getElementById('question-container');
  questionContainer.innerHTML = '';
  questionContainer.style.animation = 'none';
  // 리플로우 유도
  void questionContainer.offsetWidth;
  questionContainer.style.animation = 'fadeIn 0.4s ease';

  if (quizMode === 1) {
    // 모드 1: 만문 보고 전사 고르기
    questionContainer.innerHTML = `
      <div class="question-manchu" aria-hidden="true">${currentItem.manchu}</div>
      <div class="question-instruction">위 만주 문자(음절)에 대응하는 뮐렌도르프 전사는 무엇일까요?</div>
    `;
  } else {
    // 모드 2: 전사 보고 만문 고르기
    questionContainer.innerHTML = `
      <div class="question-translit">${currentItem.translit}</div>
      <div class="question-instruction">위 뮐렌도르프 전사에 해당하는 만주 문자(음절)를 고르세요.</div>
    `;
  }

  // 3. 선택지 생성 (오답 3개는 같은 그룹에서 최우선 추출)
  const options = generateOptions(currentItem);
  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = `option-btn ${quizMode === 1 ? 'option-translit' : 'option-manchu'}`;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', 'false');
    
    if (quizMode === 1) {
      btn.innerText = opt.translit;
    } else {
      btn.innerText = opt.manchu;
      btn.setAttribute('aria-label', `만문 보기`);
    }

    btn.addEventListener('click', () => handleOptionClick(btn, opt, currentItem));
    optionsContainer.appendChild(btn);
  });
}

// 선택지 생성 로직
function generateOptions(targetItem) {
  // 1. 같은 그룹 자모들 찾기
  let sameGroupItems = ALPHABET_DATA.filter(item => item.group === targetItem.group && item.id !== targetItem.id);
  
  // 2. 만약 같은 그룹 자모들이 부족하다면, 인접 그룹 혹은 전체에서 보충
  if (sameGroupItems.length < 3) {
    const otherItems = ALPHABET_DATA.filter(item => item.group !== targetItem.group && item.id !== targetItem.id);
    const shuffledOthers = shuffleArray(otherItems);
    sameGroupItems = sameGroupItems.concat(shuffledOthers.slice(0, 3 - sameGroupItems.length));
  } else {
    sameGroupItems = shuffleArray(sameGroupItems).slice(0, 3);
  }

  // 3. 정답 합체 및 셔플
  const finalOptions = [targetItem, ...sameGroupItems];
  return shuffleArray(finalOptions);
}

// 선택지 클릭 판정
function handleOptionClick(clickedBtn, selectedOption, correctOption) {
  if (isAnswering) return;
  isAnswering = true;

  const allButtons = document.querySelectorAll('.option-btn');
  allButtons.forEach(btn => {
    btn.disabled = true;
    btn.setAttribute('aria-checked', 'false');
  });
  clickedBtn.setAttribute('aria-checked', 'true');

  const isCorrect = selectedOption.id === correctOption.id;

  if (isCorrect) {
    clickedBtn.classList.add('correct');
    score++;
    document.getElementById('quiz-score-text').innerText = `맞춘 개수: ${score}`;
  } else {
    clickedBtn.classList.add('incorrect');
    // 정답 버튼도 녹색으로 함께 노출
    allButtons.forEach(btn => {
      if (quizMode === 1) {
        if (btn.innerText === correctOption.translit) {
          btn.classList.add('correct');
        }
      } else {
        if (btn.innerText === correctOption.manchu) {
          btn.classList.add('correct');
        }
      }
    });
  }

  // 1.2초 후 다음 문제 혹은 결과
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < 10) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

// 결과 출력
function showResult() {
  document.getElementById('quiz-play').style.display = 'none';
  
  const resultContainer = document.getElementById('quiz-result');
  resultContainer.style.display = 'block';

  // 최종 프로그레스바 100% 채우기
  document.getElementById('quiz-progressbar').style.width = '100%';

  // 점수 바인딩
  document.getElementById('result-score-val').innerHTML = `<span>${score}</span> / 10`;

  // 평가 데이터 매핑
  const emojiBadge = document.getElementById('result-emoji');
  const manchuMsg = document.getElementById('result-manchu-msg');
  const koreanMsg = document.getElementById('result-korean-msg');

  if (score === 10) {
    emojiBadge.innerText = '🏆';
    manchuMsg.innerText = 'ᠮᠠᡩᠠ';
    koreanMsg.innerText = '만점! 정말 대단한 실력입니다!';
  } else if (score >= 7) {
    emojiBadge.innerText = '✨';
    manchuMsg.innerText = 'ᠰᠠᡳᠨ';
    koreanMsg.innerText = '훌륭합니다! 조금만 더 하면 만점이에요!';
  } else if (score >= 4) {
    emojiBadge.innerText = '🌱';
    manchuMsg.innerText = 'ᡳᠴᡳ'; // ici (적절한, 알맞은 뜻)
    koreanMsg.innerText = '자모표를 한 번 더 훑어보고 복습해 볼까요?';
  } else {
    emojiBadge.innerText = '🔥';
    manchuMsg.innerText = 'ᡤᡠᠨᡳᡥᠠ'; // guniha (생각했다, 공부에 뜻을 품음)
    koreanMsg.innerText = '포기하지 말고 차근차근 다시 공부해보세요!';
  }
}
