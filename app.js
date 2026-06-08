/* ==========================================
   Busan Coffee Road - App Logic
   ========================================== */

// Curated Cafes Data
const CAFES_DATABASE = [
  {
    id: 'momos-yeongdo',
    name: '모모스 로스터리 & 커피 바 영도점',
    category: 'yeongdo',
    location: '부산 영도구 봉래나루로 160',
    description: '월드 바리스타 챔피언십(WBC) 우승자인 전주연 바리스타가 이끄는 모모스커피의 영도 로스터리입니다. 선박 공업사를 개조한 인더스트리얼 뮤지엄 같은 공간에서 영도 앞바다를 바라보며 최고의 스페셜티 싱글 오리진을 맛볼 수 있습니다.',
    tags: ['스페셜티 커피', '오션뷰', '국가대표 바리스타', '대형 매장'],
    bgGradient: 'linear-gradient(135deg, #2b1f1d, #3c2a21)'
  },
  {
    id: 'werk-roasters',
    name: '베르크 로스터스 (WERK)',
    category: 'jeonpo',
    location: '부산 부산진구 서전로58번길 115',
    description: '전포 사잇길 골목에 위치한 미니멀하고 실험적인 로스터리 브랜드입니다. 지하의 어두운 예배당 같은 독특한 주문 공간과 지상의 감성적인 공간이 조화를 이룹니다. 트렌디한 블렌드와 탄탄한 약배전 필터 커피로 파워 유저들의 지지를 받습니다.',
    tags: ['전포 카페거리', '감성 공간', '약배전 전문', '자체 로스팅'],
    bgGradient: 'linear-gradient(135deg, #181c2b, #2b334d)'
  },
  {
    id: 'fm-coffee',
    name: 'FM 커피 (FM Coffee)',
    category: 'jeonpo',
    location: '부산 부산진구 전포대로199번길 26',
    description: '전포동 카페거리의 태동기부터 자리를 지켜온 1세대 스페셜티 브랜드입니다. 시그니처 메뉴인 투모로우(Tomorrow) 아인슈페너와 직접 로스팅하여 신선함이 살아있는 스페셜티 커피 라인업을 상시 운영하고 있습니다.',
    tags: ['1세대 터줏대감', '디저트 맛집', '투모로우 커피', '필터 커피'],
    bgGradient: 'linear-gradient(135deg, #3d2f23, #1f1710)'
  },
  {
    id: 'blackup-haeridan',
    name: '블랙업 커피 해운대점',
    category: 'gwangalli',
    location: '부산 해운대구 우동1로 37',
    description: '부산/경남 지역을 대표하는 또 하나의 스페셜티 공룡인 블랙업커피입니다. 달콤 짭조름한 단짠의 극치인 해운대 바다소금 커피가 시그니처이며, 계절별로 신중히 큐레이션된 에어로프레스 및 핸드드립 커피를 즐길 수 있습니다.',
    tags: ['해리단길', '해운대 소금커피', '에어로프레스', '베이커리'],
    bgGradient: 'linear-gradient(135deg, #213d3d, #101f1f)'
  },
  {
    id: 'momos-oncheon',
    name: '모모스커피 온천장 본점',
    category: 'etc',
    location: '부산 금정구 오시게로 20',
    description: '도심 속 대나무 정원과 울창한 한옥식 정원이 어우러진 모모스커피의 발상지입니다. 편안한 자연 속에서 숙련된 바리스타들이 내려주는 정교한 드립 커피와 모모스의 상징적인 에스프레소 블렌드를 맛보실 수 있습니다.',
    tags: ['한옥 정원', '온천장역', '원조 본점', '핸드드립 명소'],
    bgGradient: 'linear-gradient(135deg, #2b3d2b, #151f15)'
  },
  {
    id: 'scuro-gwangalli',
    name: '스쿠로 에스프레소 (Scuro)',
    category: 'gwangalli',
    location: '부산 수영구 민락로33번길 17',
    description: '광안리 해변 뒷골목에 위치한 이탈리안 스타일 에스프레소 바입니다. 스탠딩 석에서 서서 빠르게 들이키는 정통 에스프레소와 콘파냐를 맛볼 수 있습니다. 묵직하고 고소한 초콜릿 풍미를 선호하는 파워 유저에게 추천합니다.',
    tags: ['광안리 해변', '에스프레소 바', '이탈리안 감성', '가성비 우수'],
    bgGradient: 'linear-gradient(135deg, #3a1a3b, #1d0d1e)'
  }
];

// Quiz Data
const QUIZ_QUESTIONS = [
  {
    question: "Q1. 평소 가장 선호하는 커피 추출 방식은 무엇인가요?",
    options: [
      { text: "화사하고 투명한 맛의 필터/핸드드립", score: { light: 3, filter: 3 } },
      { text: "진하고 직관적인 에스프레소/아메리카노", score: { dark: 3, espresso: 3 } },
      { text: "달콤하고 부드러운 우유 첨가 음료 (라떼/아인슈페너)", score: { medium: 3, latte: 3 } }
    ]
  },
  {
    question: "Q2. 선호하시는 커피 원두의 로스팅 포인트(볶음 강도)는?",
    options: [
      { text: "과일 산미와 자스민 꽃 향의 라이트 로스팅 (약배전)", score: { light: 5 } },
      { text: "초콜릿 향과 단맛 밸런스가 좋은 미디엄 로스팅 (중배전)", score: { medium: 5 } },
      { text: "스모키하고 묵직한 바디감의 다크 로스팅 (강배전)", score: { dark: 5 } }
    ]
  },
  {
    question: "Q3. 카페를 고를 때 가장 중요하게 생각하시는 요소는?",
    options: [
      { text: "바다 전망이나 자연이 주는 탁 트인 공간", score: { space: 3, view: 3 } },
      { text: "원두 라인업이 화려하고 로스팅 전문성이 돋보이는 곳", score: { specialty: 4, light: 2 } },
      { text: "조용히 작업하거나 생각에 잠길 수 있는 아늑한 아지트", score: { powerUser: 4 } }
    ]
  },
  {
    question: "Q4. 당신의 평일 오후 커피 라이프스타일은?",
    options: [
      { text: "노트북을 켜고 로컬 커피 맛집을 분석하는 파워유저", score: { powerUser: 5, specialty: 3 } },
      { text: "바리스타와 대화하며 원두에 대한 상세한 가이드를 듣기", score: { specialty: 5 } },
      { text: "바다 향기를 맡으며 그냥 가볍게 힐링하고 휴식하기", score: { view: 5 } }
    ]
  }
];

// App State Variables
let currentTab = 'map';
let activeTimer = null;
let timerSeconds = 0;
let isTimerRunning = false;
let currentPhaseIndex = 0;
let quizStep = 0;
let quizScores = { light: 0, medium: 0, dark: 0, filter: 0, espresso: 0, latte: 0, powerUser: 0, view: 0, specialty: 0 };
let journals = [];

// Brewing Phases Definition
// Bloom: 40s (target 40g) | 1st: 40s (target 160g) | 2nd: 50s (target 300g)
const BREW_PHASES = [
  { name: '뜸들이기 (Blooming)', duration: 40, targetWater: '물 투입: 40g' },
  { name: '1차 푸어 (1st Pour)', duration: 40, targetWater: '누적 물: 160g' },
  { name: '2차 푸어 (2nd Pour)', duration: 50, targetWater: '누적 물: 300g (완료)' }
];

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  // Theme setup
  initTheme();
  
  // Render Cafes
  renderCafes('all');
  
  // Load Journals
  loadJournals();
  
  // Quiz Initialize
  resetQuiz();

  // Timer Buttons Action Listeners
  document.getElementById('timer-start-btn').addEventListener('click', toggleTimer);
  document.getElementById('timer-reset-btn').addEventListener('click', resetTimer);
});

/* ==========================================
   Theme & Navigation Functions
   ========================================== */
function initTheme() {
  const savedTheme = localStorage.getItem('busan-coffee-theme') || 'dark';
  const body = document.body;
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-icon');

  if (savedTheme === 'light') {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    themeIcon.innerText = 'dark_mode';
  } else {
    body.classList.add('dark-mode');
    body.classList.remove('light-mode');
    themeIcon.innerText = 'light_mode';
  }

  toggleBtn.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
      body.classList.remove('dark-mode');
      body.classList.add('light-mode');
      themeIcon.innerText = 'dark_mode';
      localStorage.setItem('busan-coffee-theme', 'light');
    } else {
      body.classList.add('dark-mode');
      body.classList.remove('light-mode');
      themeIcon.innerText = 'light_mode';
      localStorage.setItem('busan-coffee-theme', 'dark');
    }
  });
}

function switchTab(tabId) {
  // Reset previous active state
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  // Activate selected tab
  const activeBtn = document.getElementById(`btn-${tabId}`);
  const activeContent = document.getElementById(`tab-${tabId}`);
  
  if (activeBtn && activeContent) {
    activeBtn.classList.add('active');
    activeContent.classList.add('active');
    currentTab = tabId;
  }
}

/* ==========================================
   1. Coffee Map logic
   ========================================== */
function renderCafes(category) {
  const gridContainer = document.getElementById('cafe-grid-container');
  gridContainer.innerHTML = '';
  
  const filteredCafes = category === 'all' 
    ? CAFES_DATABASE 
    : CAFES_DATABASE.filter(cafe => cafe.category === category);
    
  filteredCafes.forEach(cafe => {
    const card = document.createElement('div');
    card.className = 'cafe-card';
    
    // Create feature tags HTML
    const featuresHTML = cafe.tags.map(tag => `<span class="feature-tag">${tag}</span>`).join('');
    
    card.innerHTML = `
      <div class="cafe-img-container" style="background-image: ${cafe.bgGradient};">
        <span class="cafe-tag">${categoryNameKorean(cafe.category)}</span>
      </div>
      <div class="cafe-info">
        <h4>${cafe.name}</h4>
        <div class="cafe-location">
          <span class="material-symbols-outlined">location_on</span>
          <span>${cafe.location}</span>
        </div>
        <p class="cafe-desc">${cafe.description}</p>
        <div class="cafe-features">
          ${featuresHTML}
        </div>
      </div>
    `;
    
    // Add click animation trigger or interaction
    card.addEventListener('click', () => {
      // Suggesting brewing timer for the user
      alert(`☕ [${cafe.name}] 브루잉 가이드 팁:\n필터 커피를 선호하신다면 '브루잉 타이머' 탭에서 3단 드립 추출을 직접 진행해 보세요!`);
    });
    
    gridContainer.appendChild(card);
  });
}

function filterCafes(category) {
  // Update active filter button
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => btn.classList.remove('active'));
  
  const activeBtn = event.target;
  activeBtn.classList.add('active');
  
  renderCafes(category);
}

function categoryNameKorean(category) {
  switch (category) {
    case 'jeonpo': return '전포 카페거리';
    case 'yeongdo': return '영도';
    case 'gwangalli': return '광안리/해운대';
    default: return '기타 부산지역';
  }
}

/* ==========================================
   2. Brewing Timer logic (Web Audio alert included)
   ========================================== */
// Web Audio Synthesizer for notifications (No external assets required!)
function playTone(freq, duration) {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.type = 'sine';
    oscillator.frequency.value = freq;
    
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
  } catch (e) {
    console.log("Audio API not allowed or supported yet: ", e);
  }
}

function toggleTimer() {
  const startBtn = document.getElementById('timer-start-btn');
  const resetBtn = document.getElementById('timer-reset-btn');
  
  if (isTimerRunning) {
    // Pause Timer
    clearInterval(activeTimer);
    isTimerRunning = false;
    startBtn.innerHTML = '<span class="material-symbols-outlined">play_arrow</span> 계속';
  } else {
    // Start/Resume Timer
    isTimerRunning = true;
    resetBtn.disabled = false;
    startBtn.innerHTML = '<span class="material-symbols-outlined">pause</span> 일시정지';
    
    playTone(587.33, 0.4); // Start sound (D5 key)
    
    activeTimer = setInterval(() => {
      timerSeconds++;
      updateTimerUI();
    }, 1000);
  }
}

function resetTimer() {
  clearInterval(activeTimer);
  isTimerRunning = false;
  timerSeconds = 0;
  currentPhaseIndex = 0;
  
  const startBtn = document.getElementById('timer-start-btn');
  const resetBtn = document.getElementById('timer-reset-btn');
  
  startBtn.innerHTML = '<span class="material-symbols-outlined">play_arrow</span> 시작';
  resetBtn.disabled = true;
  
  updateTimerUI();
  updateProgressCircle(0);
  
  // Reset guide highlight
  document.querySelectorAll('.guide-step').forEach(step => step.classList.remove('active'));
  document.getElementById('step-0').classList.add('active');
}

function updateTimerUI() {
  const timeVal = document.getElementById('timer-time-val');
  const phaseName = document.getElementById('timer-phase-name');
  const targetWater = document.getElementById('timer-target-water');
  
  // Calculate total time for currently defined phases
  let cumulativeSeconds = 0;
  let currentPhase = BREW_PHASES[0];
  let phaseLocalSeconds = 0;
  
  // Determine current phase based on absolute elapsed seconds
  for (let i = 0; i < BREW_PHASES.length; i++) {
    const nextLimit = cumulativeSeconds + BREW_PHASES[i].duration;
    if (timerSeconds <= nextLimit) {
      currentPhaseIndex = i;
      currentPhase = BREW_PHASES[i];
      phaseLocalSeconds = timerSeconds - cumulativeSeconds;
      break;
    }
    cumulativeSeconds = nextLimit;
  }
  
  // Handle Brew Completion
  const totalBrewTime = BREW_PHASES.reduce((acc, phase) => acc + phase.duration, 0);
  if (timerSeconds >= totalBrewTime) {
    clearInterval(activeTimer);
    isTimerRunning = false;
    timerSeconds = totalBrewTime;
    
    timeVal.innerText = formatTime(totalBrewTime);
    phaseName.innerText = "추출 완료! 🎉";
    targetWater.innerText = "서버에서 드립퍼를 제거하세요.";
    
    document.getElementById('timer-start-btn').innerHTML = '<span class="material-symbols-outlined">done</span> 완료';
    document.getElementById('timer-start-btn').disabled = true;
    
    // Play Success Melodic Tone
    playTone(523.25, 0.2); // C5
    setTimeout(() => playTone(659.25, 0.2), 150); // E5
    setTimeout(() => playTone(783.99, 0.4), 300); // G5
    
    updateProgressCircle(100);
    return;
  }
  
  // Highlight currently active phase in the guide list
  document.querySelectorAll('.guide-step').forEach((step, idx) => {
    if (idx === currentPhaseIndex) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
  
  // Play alert tone on transition between phases
  if (phaseLocalSeconds === 0 && timerSeconds > 0) {
    playTone(880.00, 0.3); // High A5 tone
  }
  
  // Display updates
  timeVal.innerText = formatTime(timerSeconds);
  phaseName.innerText = currentPhase.name;
  targetWater.innerText = currentPhase.targetWater;
  
  // Progress Ring Calculation
  const progressPercent = (phaseLocalSeconds / currentPhase.duration) * 100;
  updateProgressCircle(progressPercent);
}

function updateProgressCircle(percent) {
  const circle = document.getElementById('timer-progress');
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  
  const offset = circumference - (percent / 100) * circumference;
  circle.style.strokeDashoffset = offset;
}

function formatTime(totalSeconds) {
  const min = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/* ==========================================
   3. Coffee Preference Quiz logic
   ========================================== */
function resetQuiz() {
  quizStep = 0;
  quizScores = { light: 0, medium: 0, dark: 0, filter: 0, espresso: 0, latte: 0, powerUser: 0, view: 0, specialty: 0 };
  
  document.getElementById('quiz-card-element').classList.remove('hidden');
  document.getElementById('quiz-result-panel').classList.add('hidden');
  
  showQuizQuestion();
}

function showQuizQuestion() {
  const progressFill = document.getElementById('quiz-progress-indicator');
  const qNum = document.getElementById('quiz-q-num');
  const questionText = document.getElementById('quiz-question-text');
  const optionsContainer = document.getElementById('quiz-options-container');
  
  const progressVal = ((quizStep) / QUIZ_QUESTIONS.length) * 100;
  progressFill.style.width = `${progressVal || 10}%`;
  
  if (quizStep >= QUIZ_QUESTIONS.length) {
    showQuizResult();
    return;
  }
  
  const currentQ = QUIZ_QUESTIONS[quizStep];
  qNum.innerText = `Q${quizStep + 1}. ${currentQ.question.split('.')[0]}`;
  questionText.innerText = currentQ.question;
  
  optionsContainer.innerHTML = '';
  currentQ.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerText = opt.text;
    btn.addEventListener('click', () => {
      // Accumulate score
      for (const [key, val] of Object.entries(opt.score)) {
        quizScores[key] = (quizScores[key] || 0) + val;
      }
      quizStep++;
      showQuizQuestion();
    });
    optionsContainer.appendChild(btn);
  });
}

function showQuizResult() {
  document.getElementById('quiz-card-element').classList.add('hidden');
  
  const resultPanel = document.getElementById('quiz-result-panel');
  resultPanel.classList.remove('hidden');
  
  const profileTitle = document.getElementById('result-profile-title');
  const description = document.getElementById('result-description');
  const cafeName = document.getElementById('result-cafe-name');
  const dripFormula = document.getElementById('result-drip-formula');
  
  // Decide profile based on scores
  let profile = '';
  let desc = '';
  let cafe = '';
  let formula = '';
  
  const maxRoast = Math.max(quizScores.light, quizScores.medium, quizScores.dark);
  
  if (maxRoast === quizScores.light) {
    profile = "스페셜티 라이트 로스팅 마니아 🌾";
    desc = "과일 에센스의 청량하고 선명한 아로마와 꽃향기 넘치는 약배전 필터 커피를 최고로 꼽으시는군요! 원두가 자란 테루아의 개성을 그대로 만끽하는 전문가 타입입니다.";
    cafe = "베르크 로스터스 (WERK) - 전포동";
    formula = "원두 18g | 물 온도 93℃ | 하리오 V60 드리퍼 | 물 300g (추출 2분 00초)";
  } else if (maxRoast === quizScores.medium) {
    profile = "조화로운 단맛의 밸런스 헌터 🍯";
    desc = "지나친 산미나 스모키함보다는 묵직한 카라멜 단맛과 견과류의 고소함, 그리고 깔끔한 목 넘김의 미디엄 에스프레소를 좋아하시는 타입입니다. 누구나 만족할 수 있는 높은 균형감을 중시합니다.";
    cafe = "모모스 로스터리 & 커피 바 - 영도";
    formula = "원두 20g | 물 온도 90℃ | 칼리타 웨이브 드리퍼 | 물 280g (추출 2분 20초)";
  } else {
    profile = "정통 에스프레소 & 다크로스트 보스 🪵";
    desc = "스파이시한 아로마와 다크 초콜릿 같은 바디감, 깊고 풍부한 에스프레소를 좋아하시는 뚝심 있는 입맛의 소유자입니다. 우유와 만나 더 큰 시너지를 내는 블렌드에 끌립니다.";
    cafe = "스쿠로 에스프레소 (Scuro) - 광안리";
    formula = "원두 20g | 에스프레소 머신 | 1:2 추출비 (추출 시간 25초, 결과물 40g)";
  }
  
  // Special override for ocean view lovers
  if (quizScores.view > 6) {
    desc += " 추가로 부산의 광활한 바다 풍경을 감상하며 스페셜티 브루잉을 마실 때 최고의 만족감을 느끼시는 성향입니다.";
  }
  
  profileTitle.innerText = profile;
  description.innerText = desc;
  cafeName.innerText = cafe;
  dripFormula.innerText = formula;
}

/* ==========================================
   4. Coffee Journal logic (LocalStorage CRUD)
   ========================================== */
function updateSliderVal(sliderId) {
  const slider = document.getElementById(`slider-${sliderId}`);
  const display = document.getElementById(`val-${sliderId}`);
  display.innerText = slider.value;
}

function loadJournals() {
  const localData = localStorage.getItem('busan-coffee-journals');
  journals = localData ? JSON.parse(localData) : [];
  
  renderJournals();
  updateQuickStats();
}

function saveJournal(event) {
  event.preventDefault();
  
  const title = document.getElementById('journal-title').value.trim();
  const bean = document.getElementById('journal-bean').value.trim();
  const brew = document.getElementById('journal-brew').value;
  const roasting = document.getElementById('journal-roasting').value;
  
  const acidity = parseInt(document.getElementById('slider-acidity').value);
  const sweetness = parseInt(document.getElementById('slider-sweetness').value);
  const body = parseInt(document.getElementById('slider-body').value);
  const notes = document.getElementById('journal-notes').value.trim();
  
  const newJournal = {
    id: Date.now().toString(),
    title,
    bean,
    brew,
    roasting,
    acidity,
    sweetness,
    body,
    notes,
    date: new Date().toLocaleDateString('ko-KR')
  };
  
  journals.unshift(newJournal);
  localStorage.setItem('busan-coffee-journals', JSON.stringify(journals));
  
  // Reset Form
  document.getElementById('journal-form').reset();
  updateSliderVal('acidity');
  updateSliderVal('sweetness');
  updateSliderVal('body');
  
  renderJournals();
  updateQuickStats();
  
  // Notification Effect
  playTone(659.25, 0.15); // Clear confirmation sound
}

function deleteJournal(id) {
  if (confirm("정말 이 커피 저널을 삭제하시겠습니까?")) {
    journals = journals.filter(j => j.id !== id);
    localStorage.setItem('busan-coffee-journals', JSON.stringify(journals));
    renderJournals();
    updateQuickStats();
  }
}

function renderJournals() {
  const container = document.getElementById('journal-container');
  container.innerHTML = '';
  
  if (journals.length === 0) {
    container.innerHTML = `
      <div class="stat-card" style="align-items: center; justify-content: center; width: 100%; min-height: 120px; padding: 2rem;">
        <span class="material-symbols-outlined" style="font-size: 2.2rem; color: var(--text-muted); margin-bottom: 0.5rem;">post_add</span>
        <p style="font-size: 0.85rem; color: var(--text-muted);">아직 작성된 저널이 없습니다. 첫 커피 저널을 등록해 보세요!</p>
      </div>
    `;
    return;
  }
  
  journals.forEach(journal => {
    const card = document.createElement('div');
    card.className = 'journal-card';
    
    // Convert English terms to friendly Korean display tags
    const brewText = journal.brew === 'Filter' ? '필터 드립' : journal.brew === 'Espresso' ? '에스프레소' : journal.brew === 'Latte' ? '밀크 베리에이션' : '콜드브루';
    const roastText = journal.roasting === 'Light' ? '약배전' : journal.roasting === 'Medium' ? '중배전' : '강배전';
    
    card.innerHTML = `
      <button class="delete-journal-btn" onclick="deleteJournal('${journal.id}')" aria-label="저널 삭제">
        <span class="material-symbols-outlined">delete</span>
      </button>
      <div class="journal-card-header">
        <div class="journal-card-title">
          <h5>${journal.title}</h5>
          <span>원두: ${journal.bean} (${journal.date})</span>
        </div>
      </div>
      <div class="journal-tags">
        <span class="journal-tag brew">${brewText}</span>
        <span class="journal-tag roast">${roastText}</span>
      </div>
      <div class="journal-card-tasting">
        <div class="tasting-stat">산미<strong>${journal.acidity}</strong></div>
        <div class="tasting-stat">단맛<strong>${journal.sweetness}</strong></div>
        <div class="tasting-stat">바디감<strong>${journal.body}</strong></div>
      </div>
      <p class="journal-card-notes">${journal.notes || '작성된 테이스팅 메모가 없습니다.'}</p>
    `;
    container.appendChild(card);
  });
}

function updateQuickStats() {
  // Update count
  document.getElementById('stats-journal-count').innerText = journals.length;
  
  // Calculate top origin/bean if journals exist
  if (journals.length > 0) {
    const origins = {};
    journals.forEach(j => {
      // Crude parsing of origin country
      const firstWord = j.bean.split(' ')[0];
      origins[firstWord] = (origins[firstWord] || 0) + 1;
    });
    
    let topOrigin = '에티오피아';
    let maxCount = 0;
    for (const [origin, count] of Object.entries(origins)) {
      if (count > maxCount) {
        maxCount = count;
        topOrigin = origin;
      }
    }
    
    // Slice if too long
    if (topOrigin.length > 8) {
      topOrigin = topOrigin.slice(0, 7) + '..';
    }
    document.getElementById('stats-pref-origin').innerText = topOrigin;
  } else {
    document.getElementById('stats-pref-origin').innerText = '미등록';
  }
}
