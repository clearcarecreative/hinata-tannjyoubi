(() => {
  const QUESTIONS = window.QUIZ_QUESTIONS;
  const BOMBER_QUESTIONS = window.BOMBER_QUESTIONS || [];
  const BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
  const BOMBER_BY_ID = Object.fromEntries(BOMBER_QUESTIONS.map((q) => [q.id, q]));
  const STORE_KEY = "hinata-nep-league-v5";
  const RUN_SIZE = 5;
  const BOMBER_RUN = 3;
  const BOMBER_NEED = 5;
  const BOMBER_MS = 60000;
  const TOURS_MS = 30000;
  const TROCCO_MS = 15000;
  const RUSH_MS = 10000;
  const TROCCO_GATE = window.TROCCO_GATE;
  const TROCCO_ROUTES = window.TROCCO_ROUTES || { domestic: [], overseas: [] };

  function shuffleIds(ids) {
    const next = ids.slice();
    for (let i = next.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    return next;
  }

  function shuffleBomberIds() {
    return shuffleIds(BOMBER_QUESTIONS.map((q) => q.id)).slice(0, BOMBER_RUN);
  }

  function shuffleQuestionIds() {
    const ids = QUESTIONS.map((q) => q.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    return ids.slice(0, RUN_SIZE);
  }
  const BATCH_LABEL = { banter: "いじり", respect: "尊敬", birthday: "誕生日" };
  const STAGE_BANNER = {
    tours: "STAGE 1: TOURS",
    bomber: "STAGE 2: BOMBER",
    trocco: "FINAL: TROCCO",
    clear: "CLEAR",
  };
  const FINAL_MESSAGE =
    "ひなたの誕生日を寿ぐために、今年も隣にいる。\n誕生日おめでとう。今年も、たくさん笑おうね。";

  const els = {
    title: document.getElementById("screen-title"),
    brief: document.getElementById("screen-brief"),
    stage1Clear: document.getElementById("screen-stage1-clear"),
    stage2Clear: document.getElementById("screen-stage2-clear"),
    quiz: document.getElementById("screen-quiz"),
    clear: document.getElementById("screen-clear"),
    letter: document.getElementById("screen-letter"),
    start: document.getElementById("btn-start"),
    demoTrocco: document.getElementById("btn-demo-trocco"),
    enter: document.getElementById("btn-enter"),
    enterBomber: document.getElementById("btn-enter-bomber"),
    enterTrocco: document.getElementById("btn-enter-trocco"),
    replay: document.getElementById("btn-replay"),
    redoConditions: document.getElementById("btn-redo-conditions"),
    redoAll: document.getElementById("btn-redo-all"),
    passRoute: document.getElementById("pass-route"),
    passTheme: document.getElementById("pass-theme"),
    passThemeA: document.getElementById("pass-theme-a"),
    passThemeB: document.getElementById("pass-theme-b"),
    passThemeSep: document.querySelector(".pass-theme-sep"),
    passThemeMain: document.getElementById("pass-theme-main"),
    passConditions: document.getElementById("pass-conditions"),
    passWish: document.getElementById("pass-wish"),
    passTripPresent: document.getElementById("pass-trip-present"),
    openLetter: document.getElementById("btn-open-letter"),
    letterBack: document.getElementById("btn-letter-back"),
    pause: document.getElementById("btn-pause"),
    resume: document.getElementById("btn-resume"),
    retry: document.getElementById("btn-retry"),
    resumeOverlay: document.getElementById("btn-resume-overlay"),
    end: document.getElementById("btn-end"),
    endOverlay: document.getElementById("btn-end-overlay"),
    mute: document.getElementById("btn-mute"),
    volume: document.getElementById("volume-slider"),
    settings: document.getElementById("btn-settings"),
    settingsMenu: document.getElementById("settings-menu"),
    railStage: document.getElementById("rail-stage"),
    railProgress: document.getElementById("rail-progress"),
    railScore: document.getElementById("rail-score"),
    railUsed: document.getElementById("rail-used"),
    timerBlock: document.getElementById("timer-block"),
    timerLabel: document.getElementById("timer-label"),
    timerValue: document.getElementById("timer-value"),
    timeBar: document.getElementById("time-bar"),
    timeBarFill: document.getElementById("time-bar-fill"),
    beatMarkers: document.getElementById("beat-markers"),
    banner: document.getElementById("stage-banner"),
    board: document.getElementById("question-board"),
    kicker: document.getElementById("board-kicker"),
    category: document.getElementById("category-pill"),
    prompt: document.getElementById("prompt-text"),
    target: document.getElementById("target-word"),
    countdown: document.getElementById("kanji-countdown"),
    studioSet: document.getElementById("studio-set"),
    tourLamps: document.getElementById("tour-lamps"),
    smashStage: document.getElementById("smash-stage"),
    smashBoard: document.getElementById("smash-board"),
    bomberSet: document.getElementById("bomber-set"),
    bomberBomb: document.getElementById("bomber-bomb"),
    bomberBombCount: document.getElementById("bomber-bomb-count"),
    bomberPenalty: document.getElementById("bomber-penalty"),
    bomberBoom: document.getElementById("bomber-boom"),
    bomberSlots: document.getElementById("bomber-slots"),
    bomberReveal: document.getElementById("bomber-reveal"),
    bomberRevealList: document.getElementById("bomber-reveal-list"),
    timerFixed: document.getElementById("timer-fixed"),
    boardReading: document.getElementById("board-reading"),
    penalty: document.getElementById("penalty-stamp"),
    check: document.getElementById("check-steps"),
    verdict: document.getElementById("verdict"),
    stepRuby: document.getElementById("step-ruby"),
    stepReading: document.getElementById("step-reading"),
    stepMeaning: document.getElementById("step-meaning"),
    stepComment: document.getElementById("step-comment"),
    troccoBoard: document.getElementById("trocco-board"),
    troccoPlay: document.getElementById("trocco-play"),
    troccoBadge: document.getElementById("trocco-badge"),
    troccoStep: document.getElementById("trocco-step"),
    troccoTimer: document.getElementById("trocco-timer"),
    troccoPrompt: document.getElementById("trocco-prompt"),
    troccoChoices: document.getElementById("trocco-choices"),
    troccoBack: document.getElementById("btn-trocco-back"),
    troccoTiltBlock: document.getElementById("trocco-tilt-block"),
    troccoTelop: document.getElementById("trocco-telop"),
    troccoTicket: document.getElementById("trocco-ticket"),
    troccoCart: document.getElementById("trocco-cart"),
    troccoTiltHint: document.getElementById("trocco-tilt-hint"),
    sideNote: document.getElementById("side-note"),
    form: document.getElementById("action-bar"),
    input: document.getElementById("answer-input"),
    submit: document.getElementById("btn-submit"),
    next: document.getElementById("btn-next"),
    pauseOverlay: document.getElementById("pause-overlay"),
    confirmOverlay: document.getElementById("confirm-overlay"),
    confirmText: document.getElementById("confirm-text"),
    confirmYes: document.getElementById("btn-confirm-yes"),
    confirmNo: document.getElementById("btn-confirm-no"),
    flash: document.getElementById("timeup-flash"),
    failAnswer: document.getElementById("fail-answer"),
    failAnswerKicker: document.getElementById("fail-answer-kicker"),
    failAnswerTitle: document.getElementById("fail-answer-title"),
    failAnswerReading: document.getElementById("fail-answer-reading"),
    failAnswerList: document.getElementById("fail-answer-list"),
    rotateLock: document.getElementById("rotate-lock"),
    finalScore: document.getElementById("final-score"),
    endingRank: document.getElementById("ending-rank"),
    endingQuote: document.getElementById("ending-quote"),
    sidePanel: document.getElementById("side-panel"),
  };

  const defaultState = () => ({
    screen: "title",
    stage: "tours",
    toursIndex: 0,
    toursQueue: shuffleQuestionIds(),
    bomberQueue: [],
    bomberIndex: 0,
    bomberAccepted: [],
    currentId: null,
    usedIds: [],
    cycleIds: [],
    score: 0,
    pendingRetry: false,
    correctPending: false,
    timeoutHome: false,
    answered: 0,
    preset: 20,
    bomberLimit: 60,
    remainingMs: TOURS_MS,
    countdownMs: 0,
    bomberLeftMs: BOMBER_MS,
    troccoLeftMs: 15000,
    troccoIndex: 0,
    troccoRoute: "",
    troccoAnswers: [],
    paused: false,
    muted: false,
    volume: 0.7,
    phase: "answer",
    checkStep: 0,
    lastCorrect: false,
    timeUp: false,
  });

  let state = loadState();
  let tickHandle = 0;
  let lastTs = 0;
  let lastSecond = null;
  let audioCtx = null;
  let masterGain = null;
  let sfxBus = null;
  let bgmBus = null;
  let bgmTimer = 0;
  let bgmNextTime = 0;
  let bgmStep = 0;
  let bgmPlaying = false;
  let bgmPaused = false;
  let bgmPad = null;
  let bgmTrack = null;
  let distortionCurve = null;
  let confirmAction = null;
  let confirmHeldPause = false;
  let bannerTimer = 0;
  let checkTimer = 0;
  let failAnswerTimer = 0;

  function loadState() {
    try {
      const raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const loaded = { ...defaultState(), ...JSON.parse(raw), preset: 20 };
      if (loaded.stage === "tours" && loaded.phase === "answer" && loaded.remainingMs > TOURS_MS) {
        loaded.remainingMs = TOURS_MS;
      }
      if (
        !Array.isArray(loaded.toursQueue) ||
        loaded.toursQueue.length !== RUN_SIZE ||
        loaded.toursQueue.some((id) => !BY_ID[id]) ||
        (loaded.stage === "tours" && loaded.currentId != null && !BY_ID[loaded.currentId])
      ) {
        loaded.toursQueue = shuffleQuestionIds();
        loaded.toursIndex = 0;
        loaded.currentId = null;
      }
      loaded.bomberLimit = 60;
      if (loaded.stage === "bomber") {
        const queueOk =
          Array.isArray(loaded.bomberQueue) &&
          loaded.bomberQueue.length === BOMBER_RUN &&
          loaded.bomberQueue.every((id) => BOMBER_BY_ID[id]) &&
          BOMBER_BY_ID[loaded.currentId];
        if (!queueOk) {
          loaded.stage = "tours";
          loaded.phase = "answer";
          loaded.bomberQueue = [];
          loaded.bomberIndex = 0;
          loaded.bomberAccepted = [];
          loaded.currentId = loaded.toursQueue[loaded.toursIndex] || null;
        } else {
          if (!Array.isArray(loaded.bomberAccepted)) loaded.bomberAccepted = [];
          if (loaded.bomberLeftMs > BOMBER_MS) loaded.bomberLeftMs = BOMBER_MS;
        }
      }
      return loaded;
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(state));
  }

  function currentQuestion() {
    return BY_ID[state.currentId];
  }

  function currentBomberQuestion() {
    return BOMBER_BY_ID[state.currentId];
  }

  function dogRoomStage() {
    return state.stage === "tours";
  }

  function answerStage() {
    return state.stage === "tours" || state.stage === "bomber";
  }

  function bomberReadingKey(value) {
    return normalizeAnswer(value).replace(/ー/g, "");
  }

  function bomberShowKey(value) {
    return toHiragana(String(value || "").normalize("NFKC"))
      .replace(/[\s　]/g, "")
      .replace(/[。、．，・!！?？「」『』（）()【】]/g, "")
      .replace(/ー/g, "");
  }

  function bomberAnswerOnly(value) {
    return String(value || "")
      .normalize("NFKC")
      .replace(/[^\u3041-\u3096\u309D\u309E\u30A1-\u30FA\u30FC\u4E00-\u9FFF\u3005]/g, "");
  }

  function syncAnswerPlaceholder() {
    const bomber = state.stage === "bomber";
    els.input.placeholder = bomber ? "漢字かひらがなで入力" : "ひらがなで入力";
  }

  function unusedIds() {
    return QUESTIONS.map((q) => q.id).filter((id) => !state.usedIds.includes(id));
  }

  function markUsed(id) {
    if (!state.usedIds.includes(id)) state.usedIds.push(id);
  }

  function showScreen(name) {
    state.screen = name;
    els.title.hidden = name !== "title";
    els.brief.hidden = name !== "brief";
    if (els.stage1Clear) els.stage1Clear.hidden = name !== "stage1clear";
    if (els.stage2Clear) els.stage2Clear.hidden = name !== "stage2clear";
    els.quiz.hidden = name !== "quiz";
    els.clear.hidden = name !== "clear";
    if (els.letter) els.letter.hidden = name !== "letter";
    els.form.hidden = name !== "quiz" || state.stage === "trocco";
    syncPlayButtons();
    document.body.dataset.screen = name;
    document.body.dataset.stage = name === "quiz" ? state.stage : "";
    document.body.dataset.room = name === "quiz" && dogRoomStage() ? "dog" : "";
    if (els.studioSet) els.studioSet.hidden = !(name === "quiz" && dogRoomStage());
    if (window.DogSigns) window.DogSigns.setVisible(name === "quiz" && dogRoomStage());
    if (els.bomberSet) els.bomberSet.hidden = !(name === "quiz" && state.stage === "bomber");
    placeActionBar();
  }

  function isPortraitView() {
    if (window.matchMedia("(orientation: portrait)").matches) return true;
    if (window.matchMedia("(orientation: landscape)").matches) return false;
    const orientationType = window.screen && window.screen.orientation && window.screen.orientation.type;
    if (orientationType) return orientationType.startsWith("portrait");
    const width = window.screen && window.screen.width ? window.screen.width : window.innerWidth;
    const height = window.screen && window.screen.height ? window.screen.height : window.innerHeight;
    return height > width;
  }

  function placeActionBar() {
    const landscape = !isPortraitView();
    const parent = landscape && !answerStage() ? els.sidePanel : document.body;
    if (els.form.parentElement === parent) return;
    const keepFocus = document.activeElement === els.input;
    const start = els.input.selectionStart;
    const end = els.input.selectionEnd;
    parent.appendChild(els.form);
    if (keepFocus && !els.input.disabled && !els.input.hidden) {
      els.input.focus({ preventScroll: true });
      try {
        if (Number.isFinite(start) && Number.isFinite(end)) els.input.setSelectionRange(start, end);
      } catch {
        /* ignore unsupported selection restore */
      }
    }
  }

  function syncPortraitLock() {
    const portrait = isPortraitView();
    document.body.classList.toggle("is-portrait-lock", portrait);
    document.body.dataset.orient = portrait ? "portrait" : "landscape";
    if (els.rotateLock) els.rotateLock.hidden = !portrait;
    if (portrait) {
      els.input.blur();
      els.input.disabled = true;
      if (window.DogSigns) window.DogSigns.setPaused(true);
    } else {
      if (window.DogSigns) window.DogSigns.setPaused(state.paused);
      if (state.screen === "quiz" && !state.paused && state.phase === "answer" && state.stage !== "trocco") {
        els.input.disabled = false;
      }
      if (state.screen === "quiz" && !state.paused && state.phase === "check" && state.checkStep < 5) {
        clearTimeout(checkTimer);
        checkTimer = setTimeout(() => {
          if (state.phase === "check" && !state.paused && !isPortraitView()) advanceCheck(false);
        }, 850);
      }
    }
    placeActionBar();
  }

  function toHiragana(value) {
    return value.replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  }

  function hiraganaOnly(value) {
    return String(value || "").replace(/[^\u3041-\u3096\u309D\u309E]/g, "");
  }

  function foldKana(value) {
    return value
      .replace(/[ぁァ]/g, "あ")
      .replace(/[ぃィ]/g, "い")
      .replace(/[ぅゥ]/g, "う")
      .replace(/[ぇェ]/g, "え")
      .replace(/[ぉォ]/g, "お")
      .replace(/[ゃャ]/g, "や")
      .replace(/[ゅュ]/g, "ゆ")
      .replace(/[ょョ]/g, "よ")
      .replace(/[ゎヮ]/g, "わ")
      .replace(/[っッ]/g, "つ")
      .replace(/づ/g, "ず")
      .replace(/ぢ/g, "じ")
      .replace(/を/g, "お");
  }

  function normalizeAnswer(value) {
    return foldKana(
      toHiragana(String(value || "").normalize("NFKC"))
        .toLowerCase()
        .replace(/[\s　]/g, "")
        .replace(/[。、．，・!！?？「」『』（）()【】]/g, "")
    );
  }

  function levenshtein(a, b) {
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j += 1) dp[0][j] = j;
    for (let i = 1; i <= a.length; i += 1) {
      for (let j = 1; j <= b.length; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[a.length][b.length];
  }

  function isCorrect(input, reading) {
    const given = normalizeAnswer(input);
    const expected = normalizeAnswer(reading);
    if (!given) return false;
    if (given === expected) return true;
    return levenshtein(given, expected) <= (expected.length >= 5 ? 2 : 1);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrompt(text, hot) {
    return escapeHtml(text).replace(
      /【([^】]+)】/g,
      `<span class="bracket${hot ? " is-hot" : ""}">【$1】</span>`
    );
  }

  const TRACKS = {
    menu: {
      id: "menu",
      bpm: 130,
      steps: 32,
      bus: 0.46,
      kickStart: 128,
      kickEnd: 34,
      cowbellFreq: [618, 908],
      pad: [73.42, 87.31, 110.0, 146.83],
      kick: new Set([0, 10, 16, 26]),
      snare: new Set([8, 24]),
      cowbell: new Set([4, 12, 14, 20, 28, 30]),
      openHat: new Set([6, 22]),
      hatEvery: 2,
      bass: [36.71, 36.71, 43.65, 41.2, 36.71, 32.7, 43.65, 49.0],
      slides: new Set([10, 26]),
    },
    stage: {
      id: "stage",
      bpm: 148,
      steps: 32,
      bus: 0.54,
      kickStart: 156,
      kickEnd: 36,
      cowbellFreq: [540, 800],
      pad: [92.5, 110.0, 138.59, 185.0],
      kick: new Set([0, 6, 8, 14, 16, 22, 24, 27, 30]),
      snare: new Set([4, 12, 20, 28]),
      cowbell: new Set([2, 5, 7, 10, 13, 15, 18, 21, 23, 26, 29, 31]),
      openHat: new Set([3, 11, 19, 27]),
      hatEvery: 1,
      bass: [46.25, 46.25, 55.0, 46.25, 41.2, 46.25, 36.71, 41.2],
      slides: new Set([14, 30]),
    },
    rush: {
      id: "rush",
      bpm: 178,
      steps: 32,
      bus: 0.6,
      kickStart: 178,
      kickEnd: 40,
      cowbellFreq: [660, 990],
      pad: [98.0, 103.83, 146.83, 196.0],
      kick: new Set([0, 3, 6, 8, 11, 14, 16, 19, 22, 24, 27, 30]),
      snare: new Set([4, 7, 12, 15, 20, 23, 28, 31]),
      cowbell: new Set([1, 2, 5, 6, 9, 10, 13, 14, 17, 18, 21, 22, 25, 26, 29, 30]),
      openHat: new Set([2, 6, 10, 14, 18, 22, 26, 30]),
      hatEvery: 1,
      bass: [49.0, 51.91, 49.0, 55.0, 46.25, 49.0, 43.65, 51.91],
      slides: new Set([6, 14, 22, 30]),
    },
    fail: {
      id: "fail",
      bpm: 88,
      steps: 32,
      bus: 0.5,
      kickStart: 86,
      kickEnd: 28,
      cowbellFreq: [294, 440],
      pad: [55.0, 65.41, 73.42, 98.0],
      kick: new Set([0, 16]),
      snare: new Set([8, 24]),
      cowbell: new Set([6, 22]),
      openHat: new Set([14, 30]),
      hatEvery: 4,
      bass: [27.5, 29.14, 27.5, 24.5, 27.5, 32.7, 24.5, 29.14],
      slides: new Set([14, 30]),
    },
    bomber: {
      id: "bomber",
      bpm: 162,
      steps: 32,
      bus: 0.57,
      kickStart: 172,
      kickEnd: 30,
      cowbellFreq: [466, 698],
      pad: [65.41, 77.78, 98.0, 130.81],
      kick: new Set([0, 4, 7, 10, 16, 20, 23, 26, 29]),
      snare: new Set([4, 12, 20, 28]),
      cowbell: new Set([2, 6, 8, 11, 14, 18, 22, 24, 27, 30]),
      openHat: new Set([1, 9, 17, 25]),
      hatEvery: 1,
      bass: [32.7, 32.7, 38.89, 36.71, 32.7, 29.14, 38.89, 43.65],
      slides: new Set([7, 23]),
    },
    clear: {
      id: "clear",
      bpm: 154,
      steps: 32,
      bus: 0.5,
      kickStart: 142,
      kickEnd: 44,
      cowbellFreq: [784, 1175],
      pad: [130.81, 164.81, 196.0, 261.63],
      kick: new Set([0, 8, 16, 24]),
      snare: new Set([8, 24]),
      cowbell: new Set([4, 6, 12, 14, 20, 22, 28, 30]),
      openHat: new Set([4, 12, 20, 28]),
      hatEvery: 2,
      bass: [65.41, 65.41, 82.41, 73.42, 65.41, 98.0, 82.41, 73.42],
      slides: new Set([14, 30]),
    },
    trocco: {
      id: "trocco",
      bpm: 120,
      steps: 32,
      bus: 0.5,
      kickStart: 112,
      kickEnd: 46,
      cowbellFreq: [988, 1480],
      pad: [98.0, 123.47, 146.83, 196.0],
      kick: new Set([0, 8, 16, 24]),
      snare: new Set([8, 24]),
      cowbell: new Set([4, 12, 20, 28]),
      openHat: new Set([6, 14, 22, 30]),
      hatEvery: 2,
      bass: [49.0, 49.0, 61.74, 55.0, 49.0, 73.42, 61.74, 55.0],
      slides: new Set([14, 30]),
      lead: [392.0, 493.88, 587.33, 493.88, 440.0, 392.0, 329.63, 392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 392.0, 329.63],
    },
    letter: {
      id: "letter",
      bpm: 68,
      steps: 32,
      bus: 0.4,
      kickStart: 64,
      kickEnd: 32,
      cowbellFreq: [349, 440],
      pad: [110.0, 130.81, 164.81, 196.0],
      kick: new Set([0, 16]),
      snare: new Set([]),
      cowbell: new Set([]),
      openHat: new Set([]),
      hatEvery: 32,
      bass: [55.0, 55.0, 65.41, 49.0, 43.65, 49.0, 55.0, 61.74],
      slides: new Set([]),
      lead: [329.63, 0, 392.0, 0, 440.0, 392.0, 329.63, 0, 293.66, 0, 329.63, 0, 261.63, 293.66, 329.63, 0],
    },
  };

  function currentTrack() {
    return TRACKS[bgmTrack] || TRACKS.menu;
  }

  function bgmSpeed() {
    if (state.screen !== "quiz" || state.paused) return 1;
    if (state.stage === "tours" && (state.phase === "answer" || state.phase === "resolving") && state.remainingMs < RUSH_MS) {
      return 1.5;
    }
    if (state.stage === "bomber" && (state.phase === "answer" || state.phase === "resolving") && state.bomberLeftMs < RUSH_MS) {
      return 1.5;
    }
    return 1;
  }

  function trackStepDur() {
    return 60 / currentTrack().bpm / 4 / bgmSpeed();
  }

  function makeDistortionCurve(amount) {
    const n = 256;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      const x = (i * 2) / n - 1;
      curve[i] = Math.tanh(x * amount);
    }
    return curve;
  }

  function applyAudioMix() {
    if (!masterGain || !audioCtx) return;
    const level = state.muted || state.volume <= 0 ? 0 : state.volume;
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setTargetAtTime(level, audioCtx.currentTime, 0.02);
    publishBgmDebug();
  }

  function publishBgmDebug() {
    window.__phonkBgm = {
      playing: Boolean(bgmPlaying && !bgmPaused),
      paused: Boolean(bgmPaused),
      active: Boolean(bgmPlaying),
      step: bgmStep,
      track: bgmTrack,
      bpm: bgmTrack ? currentTrack().bpm : null,
      speed: bgmTrack ? bgmSpeed() : null,
      effectiveBpm: bgmTrack ? currentTrack().bpm * bgmSpeed() : null,
      master: masterGain ? masterGain.gain.value : null,
      bgmGain: bgmBus ? bgmBus.gain.value : null,
      ctxState: audioCtx ? audioCtx.state : "none",
      muted: state.muted,
      volume: state.volume,
      screen: state.screen,
    };
  }

  function ensureAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      sfxBus = audioCtx.createGain();
      bgmBus = audioCtx.createGain();
      sfxBus.gain.value = 1;
      bgmBus.gain.value = 0;
      sfxBus.connect(masterGain);
      bgmBus.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      distortionCurve = makeDistortionCurve(3.4);
      applyAudioMix();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    publishBgmDebug();
    return audioCtx;
  }

  function tone(freq, dur, type, gainValue, delay = 0) {
    if (state.muted || state.volume <= 0) return;
    const ctx = ensureAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = 0.0001;
    osc.connect(gain);
    gain.connect(sfxBus);
    const t = ctx.currentTime + delay;
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, gainValue), t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function noiseBuffer(ctx) {
    if (ctx._phonkNoise) return ctx._phonkNoise;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    ctx._phonkNoise = buffer;
    return buffer;
  }

  function playNoise(t, dur, peak, filterType, freq, q = 0.8) {
    const ctx = audioCtx;
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    src.buffer = noiseBuffer(ctx);
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, t);
    filter.Q.value = q;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(bgmBus);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  function playKick(t) {
    const ctx = audioCtx;
    const osc = ctx.createOscillator();
    const click = ctx.createOscillator();
    const body = ctx.createGain();
    const clickGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(currentTrack().kickStart, t);
    osc.frequency.exponentialRampToValueAtTime(currentTrack().kickEnd, t + 0.16);
    body.gain.setValueAtTime(0.0001, t);
    body.gain.exponentialRampToValueAtTime(1.12, t + 0.007);
    body.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    osc.connect(body);
    body.connect(bgmBus);
    click.type = "square";
    click.frequency.setValueAtTime(1680, t);
    clickGain.gain.setValueAtTime(0.11, t);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
    click.connect(clickGain);
    clickGain.connect(bgmBus);
    osc.start(t);
    click.start(t);
    osc.stop(t + 0.36);
    click.stop(t + 0.04);
  }

  function play808(t, freq, dur, slideTo) {
    const ctx = audioCtx;
    const osc = ctx.createOscillator();
    const shaper = ctx.createWaveShaper();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + Math.min(0.18, dur * 0.55));
    shaper.curve = distortionCurve;
    shaper.oversample = "2x";
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(480, t);
    filter.frequency.exponentialRampToValueAtTime(120, t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.78, t + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(shaper);
    shaper.connect(filter);
    filter.connect(gain);
    gain.connect(bgmBus);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  function playDistBass(t, freq, dur) {
    const ctx = audioCtx;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const shaper = ctx.createWaveShaper();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    sub.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    sub.frequency.setValueAtTime(freq / 2, t);
    shaper.curve = distortionCurve;
    shaper.oversample = "2x";
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(720, t);
    filter.frequency.exponentialRampToValueAtTime(180, t + dur);
    filter.Q.value = 4.5;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.28, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(shaper);
    sub.connect(filter);
    shaper.connect(filter);
    filter.connect(gain);
    gain.connect(bgmBus);
    osc.start(t);
    sub.start(t);
    osc.stop(t + dur + 0.02);
    sub.stop(t + dur + 0.02);
  }

  function playCowbell(t, accent) {
    const ctx = audioCtx;
    const a = ctx.createOscillator();
    const b = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    a.type = "square";
    b.type = "square";
    a.frequency.setValueAtTime(currentTrack().cowbellFreq[0], t);
    b.frequency.setValueAtTime(currentTrack().cowbellFreq[1], t);
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(920, t);
    filter.Q.value = 2.4;
    const peak = accent ? 0.16 : 0.1;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + (accent ? 0.16 : 0.11));
    a.connect(filter);
    b.connect(filter);
    filter.connect(gain);
    gain.connect(bgmBus);
    a.start(t);
    b.start(t);
    a.stop(t + 0.18);
    b.stop(t + 0.18);
  }

  function playSnare(t) {
    const ctx = audioCtx;
    playNoise(t, 0.14, 0.28, "bandpass", 1800, 0.7);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(186, t);
    osc.frequency.exponentialRampToValueAtTime(92, t + 0.08);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.22, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(gain);
    gain.connect(bgmBus);
    osc.start(t);
    osc.stop(t + 0.14);
  }

  function playHat(t, open) {
    playNoise(t, open ? 0.16 : 0.045, open ? 0.09 : 0.055, "highpass", open ? 6200 : 7800, 0.6);
  }

  function startPad() {
    if (!audioCtx || bgmPad) return;
    const ctx = audioCtx;
    const mix = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const freqs = currentTrack().pad;
    const oscs = freqs.map((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 ? "sawtooth" : "triangle";
      osc.frequency.value = freq;
      osc.detune.value = i % 2 ? 9 : -7;
      osc.connect(filter);
      osc.start();
      return osc;
    });
    filter.type = "lowpass";
    const trackId = currentTrack().id;
    filter.frequency.value = trackId === "letter" ? 720 : trackId === "trocco" ? 560 : 420;
    filter.Q.value = 0.8;
    mix.gain.value = trackId === "letter" ? 0.078 : trackId === "trocco" ? 0.055 : 0.045;
    lfo.type = "sine";
    lfo.frequency.value = trackId === "letter" ? 0.04 : 0.07;
    lfoGain.gain.value = trackId === "letter" ? 70 : 90;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
    filter.connect(mix);
    mix.connect(bgmBus);
    bgmPad = { oscs, lfo, mix, filter };
  }

  function stopPad() {
    if (!bgmPad) return;
    const now = audioCtx ? audioCtx.currentTime : 0;
    try {
      bgmPad.mix.gain.setTargetAtTime(0.0001, now, 0.04);
      bgmPad.oscs.forEach((osc) => osc.stop(now + 0.2));
      bgmPad.lfo.stop(now + 0.2);
    } catch {
      /* already stopped */
    }
    bgmPad = null;
  }

  function playLead(t, freq, dur, type, peak) {
    if (!freq) return;
    const ctx = audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(bgmBus);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  function schedulePhonkStep(step, t) {
    const track = currentTrack();
    const barStep = step % 16;
    if (track.kick.has(step)) {
      if (track.id !== "letter") playKick(t);
      const note = track.bass[Math.floor(step / 4) % track.bass.length];
      const slide = track.slides.has(step) ? note * 0.75 : 0;
      play808(t, note, step % 8 === 0 ? 0.46 : 0.3, slide);
      if (track.id !== "letter") {
        playDistBass(
          t,
          note * 2,
          track.id === "menu" || track.id === "fail" || track.id === "clear"
            ? 0.28
            : track.id === "rush" || track.id === "bomber"
              ? 0.26
              : track.id === "trocco"
                ? 0.18
                : 0.22
        );
      }
    }
    if (track.snare.has(step)) playSnare(t);
    if (track.id !== "letter" && step % track.hatEvery === 0) playHat(t, track.openHat.has(step));
    if (track.cowbell.has(step)) playCowbell(t, barStep === 4 || barStep === 12);
    if (track.id !== "letter" && (step === 0 || step === 16)) {
      playNoise(
        t,
        0.7,
        track.id === "menu" || track.id === "fail" || track.id === "clear" ? 0.05 : track.id === "rush" || track.id === "bomber" ? 0.048 : 0.035,
        "lowpass",
        280,
        0.5
      );
    }
    if ((track.id === "rush" || track.id === "bomber") && (step === 8 || step === 24)) playNoise(t, 0.22, 0.04, "bandpass", 1400, 0.9);
    if (track.id === "fail" && (step === 4 || step === 20)) playNoise(t, 0.4, 0.03, "lowpass", 180, 0.4);
    if (track.id === "clear" && (step === 0 || step === 16)) playNoise(t, 0.18, 0.03, "highpass", 5200, 0.7);
    if (track.id === "trocco" && (step === 2 || step === 10 || step === 18 || step === 26)) {
      playNoise(t, 0.14, 0.028, "highpass", 6800, 0.7);
    }
    if (track.lead && step % 2 === 0) {
      const leadNote = track.lead[(step / 2) % track.lead.length];
      if (track.id === "trocco") playLead(t, leadNote, 0.22, "triangle", 0.07);
      if (track.id === "letter") playLead(t, leadNote, 0.85, "sine", 0.055);
    }
  }

  function bgmTick() {
    if (!bgmPlaying || bgmPaused || !audioCtx) return;
    const horizon = audioCtx.currentTime + 0.14;
    while (bgmNextTime < horizon) {
      schedulePhonkStep(bgmStep, bgmNextTime);
      bgmNextTime += trackStepDur();
      bgmStep = (bgmStep + 1) % currentTrack().steps;
    }
    publishBgmDebug();
  }

  function startBgm() {
    const ctx = ensureAudio();
    applyAudioMix();
    if (!bgmTrack) bgmTrack = desiredTrack();
    bgmPlaying = true;
    bgmPaused = false;
    if (!bgmNextTime || bgmNextTime < ctx.currentTime) bgmNextTime = ctx.currentTime + 0.05;
    bgmBus.gain.cancelScheduledValues(ctx.currentTime);
    bgmBus.gain.setTargetAtTime(currentTrack().bus, ctx.currentTime, 0.05);
    startPad();
    if (!bgmTimer) bgmTimer = setInterval(bgmTick, 25);
    bgmTick();
    publishBgmDebug();
  }

  function pauseBgm() {
    if (!bgmPlaying) return;
    bgmPaused = true;
    if (bgmBus && audioCtx) {
      bgmBus.gain.cancelScheduledValues(audioCtx.currentTime);
      bgmBus.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.03);
    }
    stopPad();
    publishBgmDebug();
  }

  function resumeBgm() {
    if (!bgmPlaying) {
      startBgm();
      return;
    }
    const ctx = ensureAudio();
    bgmPaused = false;
    bgmNextTime = ctx.currentTime + 0.04;
    bgmBus.gain.cancelScheduledValues(ctx.currentTime);
    bgmBus.gain.setTargetAtTime(currentTrack().bus, ctx.currentTime, 0.04);
    startPad();
    if (!bgmTimer) bgmTimer = setInterval(bgmTick, 25);
    bgmTick();
    publishBgmDebug();
  }

  function stopBgm() {
    bgmPlaying = false;
    bgmPaused = false;
    bgmStep = 0;
    bgmNextTime = 0;
    bgmTrack = null;
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = 0;
    }
    stopPad();
    if (bgmBus && audioCtx) {
      bgmBus.gain.cancelScheduledValues(audioCtx.currentTime);
      bgmBus.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.03);
    }
    publishBgmDebug();
  }

  function desiredTrack() {
    if (state.phase === "timeout" || state.timeoutHome) return "fail";
    if (state.screen === "letter") return "letter";
    if (
      state.screen === "stage1clear" ||
      state.screen === "stage2clear" ||
      state.screen === "clear"
    ) {
      return "clear";
    }
    if (state.screen !== "quiz") return "menu";
    if (state.stage === "trocco") return "trocco";
    if (state.stage === "bomber") return "bomber";
    if (state.stage === "tours" && state.toursIndex === RUN_SIZE - 1) return "rush";
    return "stage";
  }

  function syncBgm() {
    const track = desiredTrack();
    const shouldPause = state.screen === "quiz" && state.paused;
    if (!bgmPlaying || bgmTrack !== track) {
      stopBgm();
      bgmTrack = track;
      startBgm();
    }
    if (shouldPause) pauseBgm();
    else if (bgmPaused) resumeBgm();
  }

  function unlockBgm() {
    ensureAudio();
    syncBgm();
  }

  const sfx = {
    tick: () => tone(880, 0.05, "square", 0.04),
    warn: () => {
      tone(740, 0.12, "square", 0.08);
      tone(980, 0.12, "square", 0.08, 0.14);
    },
    correct: () => {
      tone(523, 0.12, "triangle", 0.09);
      tone(659, 0.12, "triangle", 0.09, 0.1);
      tone(784, 0.18, "triangle", 0.1, 0.2);
    },
    timeup: () => {
      tone(140, 0.35, "sawtooth", 0.12);
      tone(110, 0.4, "sawtooth", 0.1, 0.18);
    },
    fanfare: () => {
      [523, 659, 784, 1046].forEach((freq, i) => tone(freq, 0.22, "triangle", 0.1, i * 0.16));
    },
    choice: () => {
      tone(660, 0.08, "triangle", 0.08);
      tone(880, 0.1, "triangle", 0.07, 0.07);
    },
  };

  function flashBanner(text) {
    els.banner.hidden = false;
    els.banner.textContent = text;
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(() => {
      els.banner.hidden = true;
    }, 1400);
  }

  function pulseBoard(kind) {
    els.board.classList.remove("is-shake", "is-glow");
    void els.board.offsetWidth;
    els.board.classList.add(kind);
  }

  function isTimeoutFail() {
    return state.timeoutHome || state.phase === "timeout";
  }

  function syncTimeoutChrome() {
    document.body.classList.toggle("is-timeout", state.screen === "quiz" && isTimeoutFail());
  }

  function syncPlayButtons() {
    const inQuiz = state.screen === "quiz";
    const failed = isTimeoutFail();
    els.pause.disabled = !inQuiz || state.paused || failed;
    els.resume.disabled = !inQuiz || !state.paused;
    if (els.retry) els.retry.disabled = !inQuiz || !failed;
    els.end.disabled = !inQuiz;
    if (els.resumeOverlay) els.resumeOverlay.disabled = !inQuiz || !state.paused;
    if (els.endOverlay) els.endOverlay.disabled = !inQuiz;
    syncTimeoutChrome();
  }

  function setPaused(paused) {
    if (state.screen !== "quiz") return;
    state.paused = paused;
    if (window.DogSigns) window.DogSigns.setPaused(paused);
    els.pauseOverlay.hidden = !paused;
    els.input.disabled = paused || state.phase !== "answer" || state.stage === "trocco";
    if (!paused && state.pendingRetry) finishWrongRetry();
    syncPlayButtons();
    renderHud();
    syncBgm();
    saveState();
  }

  function renderHud() {
    els.railStage.textContent = STAGE_BANNER[state.stage] || "STAGE";
    if (state.stage === "tours") els.railProgress.textContent = `${state.toursIndex + 1} / ${state.toursQueue.length}`;
    else if (state.stage === "bomber") {
      els.railProgress.textContent = `${state.bomberIndex + 1}/${BOMBER_RUN} ${state.bomberAccepted.length}/${BOMBER_NEED}`;
    } else els.railProgress.textContent = "FINAL";
    if (els.timerFixed) {
      els.timerFixed.textContent = state.stage === "bomber" ? "60秒" : state.stage === "tours" ? "30秒" : "15秒";
    }
    if (state.stage === "trocco") {
      els.railProgress.textContent = state.troccoIndex >= 6 ? "TICKET" : `${state.troccoIndex + 1} / 6`;
    }
    els.railScore.textContent = String(state.score);
    els.railUsed.textContent = `USED ${state.usedIds.join(", ") || "—"}`;
    if (els.tourLamps) {
      els.tourLamps.innerHTML = "";
      const lampCount = state.stage === "bomber" ? BOMBER_NEED : state.toursQueue.length || RUN_SIZE;
      const doneCount = state.stage === "bomber" ? state.bomberAccepted.length : state.toursIndex;
      const currentIndex = state.stage === "bomber" ? state.bomberAccepted.length : state.toursIndex;
      for (let i = 0; i < lampCount; i += 1) {
        const lamp = document.createElement("span");
        lamp.textContent = String(i + 1);
        if (i < doneCount) lamp.className = "is-done";
        if ((state.stage === "tours" || state.stage === "bomber") && i === currentIndex) lamp.className = "is-current";
        els.tourLamps.appendChild(lamp);
      }
    }
    els.mute.textContent = state.muted ? "ミュート中" : "音量オン";
    els.mute.setAttribute("aria-pressed", String(state.muted));
    els.volume.value = String(Math.round(state.volume * 100));
    syncPlayButtons();
    renderTimer();
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function updateKanjiGrow() {
    if (!els.target) return;
    const toursLive = state.stage === "tours" && state.phase === "answer" && state.screen === "quiz";
    if (!toursLive || prefersReducedMotion()) {
      els.target.style.setProperty("--kanji-grow", "1");
      return;
    }
    const total = TOURS_MS;
    const elapsed = Math.min(1, Math.max(0, 1 - state.remainingMs / total));
    els.target.style.setProperty("--kanji-grow", String(1 + elapsed * 0.4));
  }

  function renderTimer() {
    updateKanjiGrow();
    els.timerBlock.classList.remove("is-warn", "is-danger");
    els.timeBar.hidden = true;
    if (state.stage === "tours") {
      els.timerLabel.textContent = state.phase === "countdown" ? "まもなく" : "この問題";
      const sec = state.phase === "countdown" ? TOURS_MS / 1000 : Math.max(0, Math.ceil(state.remainingMs / 1000));
      els.timerValue.textContent = String(sec);
      if (state.phase !== "countdown" && sec <= 5) els.timerBlock.classList.add("is-danger");
      else if (state.phase !== "countdown" && sec <= 10) els.timerBlock.classList.add("is-warn");
    } else if (state.stage === "bomber") {
      els.timerLabel.textContent = "BOMBER";
      const sec = Math.max(0, Math.ceil(state.bomberLeftMs / 1000));
      els.timerValue.textContent = String(sec);
      const ratio = Math.max(0, state.bomberLeftMs / (state.bomberLimit * 1000));
      els.timeBarFill.style.transform = `scaleX(${ratio})`;
      if (sec <= 5) els.timerBlock.classList.add("is-danger");
      else if (sec <= 10) els.timerBlock.classList.add("is-warn");
      renderBomberBomb();
    } else if (state.stage === "trocco") {
      els.timerLabel.textContent = "TROCCO";
      els.timerValue.textContent = String(Math.max(0, Math.ceil(state.troccoLeftMs / 1000)));
      if (els.troccoTimer) els.troccoTimer.textContent = String(Math.max(0, Math.ceil(state.troccoLeftMs / 1000)));
    }
  }

  function renderBeats() {
    els.beatMarkers.innerHTML = "";
    for (let i = 1; i <= 7; i += 1) els.beatMarkers.appendChild(document.createElement("span"));
  }

  function setAnswerMode(on) {
    els.input.disabled = !on || state.paused;
    els.submit.hidden = !on;
    els.next.hidden = on;
    if (state.stage === "trocco") {
      els.submit.hidden = true;
      els.next.hidden = true;
      els.input.disabled = true;
      els.input.hidden = true;
      els.input.value = "";
      els.form.hidden = true;
      els.sideNote.textContent = "旅の希望を選んで、誕生日プレゼントの行き先を決めます。";
    }
  }

  const COUNTDOWN_MS = 3000;

  function setPlayButtonsEnabled(on) {
    els.submit.disabled = !on;
  }

  function showQuestionShell() {
    const bomber = state.stage === "bomber";
    const q = bomber ? currentBomberQuestion() : currentQuestion();
    els.board.hidden = false;
    els.board.classList.remove("is-checking", "is-countdown");
    els.troccoBoard.hidden = true;
    els.input.hidden = false;
    els.board.dataset.batch = bomber ? "respect" : q.batch;
    els.category.textContent = bomber ? "ボンバー" : BATCH_LABEL[q.batch];
    els.kicker.textContent = bomber ? "５つ答えろ" : "この漢字の読みは？";
    els.prompt.innerHTML = formatPrompt(q.prompt, false);
    if (els.countdown) els.countdown.hidden = true;
    if (els.bomberReveal) els.bomberReveal.hidden = true;
    els.prompt.hidden = false;
    syncAnswerPlaceholder();
    if (bomber) {
      els.target.hidden = true;
      els.target.textContent = "";
      renderBomberSlots();
    } else {
      if (els.bomberSlots) els.bomberSlots.hidden = true;
      els.target.hidden = false;
      els.target.dataset.len = String(q.targetWord.length);
    }
    resetSmashBoard();
    if (els.bomberSet) els.bomberSet.hidden = !bomber;
    if (els.bomberBoom) els.bomberBoom.hidden = true;
    if (els.bomberPenalty) els.bomberPenalty.hidden = true;
    if (bomber) renderBomberBomb();
    els.check.hidden = true;
    els.stepRuby.hidden = true;
    els.stepReading.hidden = true;
    els.stepMeaning.hidden = true;
    els.stepComment.hidden = true;
    els.input.value = "";
    state.checkStep = 0;
    document.body.dataset.stage = state.stage;
    document.body.dataset.room = dogRoomStage() ? "dog" : "";
    if (els.studioSet) els.studioSet.hidden = !dogRoomStage();
    if (window.DogSigns) {
      window.DogSigns.setVisible(dogRoomStage());
      if (dogRoomStage()) window.DogSigns.setQuestion(q.prompt, q.comment);
    }
  }

  function renderBomberBomb() {
    if (!els.bomberBomb || state.stage !== "bomber") return;
    const seat = Math.min(state.bomberAccepted.length, BOMBER_NEED - 1);
    const elapsed = Math.min(1, Math.max(0, 1 - state.bomberLeftMs / BOMBER_MS));
    const sec = Math.max(0, Math.ceil(state.bomberLeftMs / 1000));
    els.bomberBomb.style.setProperty("--bomb-seat", String(seat));
    els.bomberBomb.style.setProperty("--bomb-drop", String(elapsed));
    els.bomberBomb.style.setProperty("--bomb-grow", String(sec <= 5 && sec > 0 ? 1 + (5 - sec) * 0.16 : 1));
    els.bomberBomb.classList.toggle("is-warn", sec <= 5);
    els.bomberBomb.classList.toggle("is-boom", state.phase === "timeout" || state.bomberLeftMs <= 0);
    if (els.bomberBombCount) els.bomberBombCount.textContent = String(sec);
    if (els.bomberSet) {
      [...els.bomberSet.querySelectorAll(".bomber-seat")].forEach((seatEl, index) => {
        seatEl.classList.toggle("is-current", index === seat && state.phase !== "timeout");
        seatEl.classList.toggle("is-done", index < state.bomberAccepted.length);
      });
    }
  }

  function renderBomberSlots() {
    if (!els.bomberSlots) return;
    els.bomberSlots.hidden = state.stage !== "bomber";
    els.bomberSlots.innerHTML = "";
    for (let i = 0; i < BOMBER_NEED; i += 1) {
      const item = document.createElement("li");
      const accepted = state.bomberAccepted[i];
      item.textContent = accepted ? accepted.show : "？";
      if (accepted) item.className = "is-filled";
      els.bomberSlots.appendChild(item);
    }
  }

  function renderBomberQuestion(resetTimer) {
    showQuestionShell();
    state.phase = "answer";
    state.countdownMs = 0;
    if (resetTimer) state.bomberLeftMs = BOMBER_MS;
    lastSecond = null;
    els.board.classList.remove("is-countdown");
    if (els.countdown) els.countdown.hidden = true;
    els.prompt.hidden = false;
    setAnswerMode(true);
    setPlayButtonsEnabled(true);
    els.sideNote.textContent = "漢字でもひらがなでも回答できます。順番は自由で、同じ答えは使えません。";
    renderHud();
    saveState();
  }

  function beginBomberCountdown() {
    showQuestionShell();
    state.phase = "countdown";
    state.countdownMs = COUNTDOWN_MS;
    state.bomberLeftMs = BOMBER_MS;
    lastSecond = null;
    renderCountdown();
    saveState();
  }

  function unusedBomberAnswers() {
    const q = currentBomberQuestion();
    if (!q) return [];
    const used = new Set(state.bomberAccepted.map((item) => item.reading));
    return q.answers.filter((answer) => !used.has(answer.reading));
  }

  function renderBomberReveal() {
    showQuestionShell();
    state.phase = "reveal";
    els.board.classList.remove("is-countdown");
    if (els.countdown) els.countdown.hidden = true;
    els.prompt.hidden = false;
    if (els.bomberReveal && els.bomberRevealList) {
      els.bomberReveal.hidden = false;
      els.bomberRevealList.innerHTML = "";
      unusedBomberAnswers().forEach((answer) => {
        const item = document.createElement("li");
        item.textContent = answer.show;
        els.bomberRevealList.appendChild(item);
      });
    }
    setAnswerMode(false);
    els.next.textContent = state.bomberIndex >= BOMBER_RUN - 1 ? "エンディングへ" : "次の問題へ";
    els.input.disabled = true;
    els.sideNote.textContent = "他にもこんな答えもありました。ボタンで先へ進めます。";
    renderHud();
    saveState();
  }

  function continueAfterBomberReveal() {
    if (state.stage !== "bomber" || state.phase !== "reveal") return;
    if (state.bomberIndex >= BOMBER_RUN - 1) showStage2Clear();
    else {
      state.bomberIndex += 1;
      startBomberQuestion();
    }
  }

  function renderCountdown() {
    const sec = Math.max(1, Math.ceil(state.countdownMs / 1000));
    els.board.classList.add("is-countdown");
    els.target.hidden = true;
    els.target.textContent = "";
    if (els.countdown) {
      els.countdown.hidden = false;
      els.countdown.textContent = String(sec);
    }
    if (state.stage === "bomber") {
      els.prompt.hidden = true;
      if (els.bomberSlots) els.bomberSlots.hidden = true;
      if (els.bomberReveal) els.bomberReveal.hidden = true;
      els.sideNote.textContent = "カウントダウンのあと、問題が始まります。";
    } else {
      els.sideNote.textContent = "カウントダウンのあと、漢字が出ます。";
    }
    setAnswerMode(true);
    setPlayButtonsEnabled(false);
    els.input.disabled = true;
    renderHud();
  }

  function beginKanjiCountdown() {
    state.phase = "countdown";
    state.countdownMs = COUNTDOWN_MS;
    state.remainingMs = TOURS_MS;
    lastSecond = null;
    renderCountdown();
    saveState();
  }

  function revealKanji(resetTimer) {
    const q = currentQuestion();
    state.phase = "answer";
    state.countdownMs = 0;
    if (resetTimer) state.remainingMs = TOURS_MS;
    lastSecond = null;
    els.board.classList.remove("is-countdown");
    if (els.countdown) els.countdown.hidden = true;
    els.target.hidden = false;
    els.target.textContent = q.targetWord;
    els.target.dataset.len = String(q.targetWord.length);
    setAnswerMode(true);
    setPlayButtonsEnabled(true);
    els.sideNote.textContent = "読みをひらがなで入力して回答します。";
    renderHud();
    saveState();
  }

  function renderQuestion() {
    if (state.stage === "bomber") {
      renderBomberQuestion(true);
      return;
    }
    showQuestionShell();
    if (state.stage === "tours" && state.toursIndex === 0) beginKanjiCountdown();
    else revealKanji(true);
  }

  function resetSmashBoard() {
    const live = dogRoomStage();
    els.smashStage.hidden = !live;
    els.smashBoard.classList.remove("is-breaking", "is-shake-hard");
    els.penalty.hidden = true;
    els.boardReading.textContent = "";
    els.boardReading.dataset.len = "0";
  }

  function playToursOutcome(correct, done) {
    if (state.stage === "bomber") {
      state.phase = "resolving";
      const wait = prefersReducedMotion() ? 200 : correct ? 520 : 800;
      if (!correct) {
        setTimeout(() => {
          if (els.bomberPenalty) els.bomberPenalty.hidden = false;
        }, prefersReducedMotion() ? 0 : 180);
      }
      setTimeout(done, wait);
      return;
    }
    if (!dogRoomStage()) {
      done();
      return;
    }
    state.phase = "resolving";
    els.boardReading.textContent = els.input.value.trim();
    els.boardReading.dataset.len = String(els.boardReading.textContent.length);
    const wait = prefersReducedMotion() ? 200 : correct ? 800 : 1000;
    if (correct) {
      els.smashBoard.classList.add("is-breaking");
    } else {
      els.smashBoard.classList.add("is-shake-hard");
      setTimeout(() => {
        els.penalty.hidden = false;
      }, prefersReducedMotion() ? 0 : 420);
    }
    setTimeout(done, wait);
  }

  function finishWrongRetry() {
    state.pendingRetry = false;
    if (state.timeoutHome || state.screen !== "quiz") return;
    if (!answerStage() || state.phase !== "resolving") return;
    if (state.stage === "tours" && state.remainingMs <= 0) {
      timeoutToHome();
      return;
    }
    if (state.stage === "bomber" && state.bomberLeftMs <= 0) {
      timeoutToHome();
      return;
    }
    els.smashBoard.classList.remove("is-shake-hard");
    els.penalty.hidden = true;
    if (els.bomberPenalty) els.bomberPenalty.hidden = true;
    els.boardReading.textContent = "";
    els.boardReading.dataset.len = "0";
    els.input.value = "";
    state.phase = "answer";
    setAnswerMode(true);
    setPlayButtonsEnabled(true);
    saveState();
  }

  function playWrongRetry() {
    playToursOutcome(false, () => {
      if (state.timeoutHome || state.screen !== "quiz") return;
      if (state.paused) {
        state.pendingRetry = true;
        return;
      }
      finishWrongRetry();
    });
    els.input.disabled = true;
    els.submit.disabled = true;
  }

  function hideFailAnswer() {
    clearTimeout(failAnswerTimer);
    failAnswerTimer = 0;
    if (els.failAnswer) els.failAnswer.hidden = true;
    if (els.failAnswerList) els.failAnswerList.innerHTML = "";
    if (els.failAnswerReading) els.failAnswerReading.textContent = "";
    if (els.retry) els.retry.hidden = true;
  }

  function showFailAnswer() {
    if (!els.failAnswer) return;
    els.flash.hidden = true;
    if (els.bomberBoom) els.bomberBoom.hidden = true;
    els.failAnswer.hidden = false;
    els.failAnswerList.innerHTML = "";
    if (state.stage === "bomber") {
      const q = currentBomberQuestion();
      els.failAnswerKicker.textContent = "GAME OVER";
      els.failAnswerTitle.textContent = "この問題の答え";
      els.failAnswerReading.hidden = true;
      els.failAnswerReading.textContent = "";
      (q ? q.answers : []).forEach((answer) => {
        const item = document.createElement("li");
        item.textContent = answer.show;
        els.failAnswerList.appendChild(item);
      });
    } else {
      const q = currentQuestion();
      els.failAnswerKicker.textContent = "TIME UP";
      els.failAnswerTitle.textContent = "正解の読み";
      els.failAnswerReading.hidden = false;
      els.failAnswerReading.textContent = q ? q.reading : "";
    }
    if (els.retry) {
      els.retry.hidden = false;
      els.retry.disabled = false;
    }
    syncPlayButtons();
  }

  function timeoutToHome() {
    if (state.timeoutHome || state.screen !== "quiz" || !answerStage()) return;
    state.timeoutHome = true;
    state.pendingRetry = false;
    state.correctPending = false;
    state.remainingMs = 0;
    state.bomberLeftMs = 0;
    state.phase = "timeout";
    els.input.disabled = true;
    els.submit.disabled = true;
    els.flash.hidden = state.stage === "bomber";
    if (state.stage === "bomber") {
      renderBomberBomb();
      if (els.bomberBoom) els.bomberBoom.hidden = false;
      els.flash.hidden = true;
    } else {
      els.flash.hidden = false;
    }
    sfx.timeup();
    syncBgm();
    saveState();
    const flashWait = prefersReducedMotion() ? 400 : state.stage === "bomber" ? 1200 : 800;
    clearTimeout(failAnswerTimer);
    failAnswerTimer = setTimeout(() => {
      showFailAnswer();
    }, flashWait);
    syncPlayButtons();
  }

  function revealCheck(correct, timeUp) {
    const q = currentQuestion();
    state.phase = "check";
    state.lastCorrect = correct;
    state.timeUp = timeUp;
    els.check.hidden = false;
    els.board.classList.add("is-checking");
    els.smashStage.hidden = true;
    els.input.hidden = true;
    els.verdict.textContent = timeUp ? "TIME UP" : correct ? "正解！" : "おしい！";
    els.verdict.className = `verdict ${correct && !timeUp ? "is-ok" : "is-ng"}`;
    els.prompt.innerHTML = formatPrompt(q.prompt, true);
    setAnswerMode(false);
    updateKanjiGrow();
    els.next.textContent = "続きを見る";
    els.sideNote.textContent = "漢字、ルビ、読み、意味、メッセージの順に開きます。";
    if (timeUp) {
      els.flash.hidden = false;
      pulseBoard("is-glow");
      sfx.timeup();
      setTimeout(() => {
        els.flash.hidden = true;
      }, 800);
    } else if (correct) {
      sfx.correct();
    }
    state.checkStep = 1;
    advanceCheck(true);
    saveState();
  }

  function advanceCheck(fromStart) {
    const q = currentQuestion();
    if (!fromStart) state.checkStep += 1;
    if (state.checkStep >= 1) {
      els.prompt.innerHTML = formatPrompt(q.rubyPrompt, true);
    }
    if (state.checkStep >= 2) {
      els.stepRuby.hidden = true;
      els.stepRuby.textContent = q.rubyPrompt;
    }
    if (state.checkStep >= 3) {
      els.stepReading.hidden = false;
      els.stepReading.textContent = `読み：${q.reading}`;
    }
    if (state.checkStep >= 4) {
      els.stepMeaning.hidden = false;
      els.stepMeaning.textContent = `意味：${q.meaning}`;
    }
    if (state.checkStep >= 5) {
      els.stepComment.hidden = false;
      els.stepComment.textContent = q.comment;
      els.next.textContent = "次へ";
      clearTimeout(checkTimer);
    } else {
      clearTimeout(checkTimer);
      checkTimer = setTimeout(() => {
        if (state.phase === "check" && !state.paused && !isPortraitView()) advanceCheck(false);
      }, 850);
    }
    saveState();
  }

  function startToursQuestion() {
    state.stage = "tours";
    state.currentId = state.toursQueue[state.toursIndex];
    state.correctPending = false;
    state.timeoutHome = false;
    markUsed(state.currentId);
    state.remainingMs = TOURS_MS;
    lastSecond = null;
    flashBanner(STAGE_BANNER.tours);
    placeActionBar();
    renderQuestion();
    syncBgm();
  }

  function startBomberQuestion() {
    state.stage = "bomber";
    state.currentId = state.bomberQueue[state.bomberIndex];
    state.bomberAccepted = [];
    state.correctPending = false;
    state.timeoutHome = false;
    state.pendingRetry = false;
    state.bomberLeftMs = BOMBER_MS;
    lastSecond = null;
    document.body.dataset.stage = "bomber";
    document.body.dataset.room = "";
    placeActionBar();
    flashBanner(STAGE_BANNER.bomber);
    if (state.bomberIndex === 0) beginBomberCountdown();
    else renderBomberQuestion(true);
    syncBgm();
  }

  function startBomber() {
    state.stage = "bomber";
    state.bomberQueue = shuffleBomberIds();
    state.bomberIndex = 0;
    state.bomberAccepted = [];
    startBomberQuestion();
  }

  function bomberNearLimit(expected) {
    if (expected.length <= 2) return 0;
    if (expected.length <= 4) return 1;
    return 2;
  }

  function bomberOkuriganaNear(given, expected) {
    if (!given || !expected) return false;
    if (given === expected) return true;
    const shorter = given.length <= expected.length ? given : expected;
    const longer = given.length <= expected.length ? expected : given;
    const extra = longer.slice(shorter.length);
    if (
      shorter.length >= 2 &&
      longer.startsWith(shorter) &&
      /^(る|れ|り|い|う|さ|み|き|く|む|ぶ|ぬ|ぐ|てる|ている|てた)$/.test(extra)
    ) {
      return true;
    }
    const minLen = Math.min(given.length, expected.length);
    if (minLen < 3) return false;
    let shared = 0;
    while (shared < minLen && given[shared] === expected[shared]) shared += 1;
    const restGiven = given.length - shared;
    const restExpected = expected.length - shared;
    return shared >= 3 && restGiven <= 2 && restExpected <= 2 && Math.abs(given.length - expected.length) <= 2;
  }

  function bomberNearEnough(given, expected) {
    const dist = levenshtein(given, expected);
    if (dist === 0) return true;
    if (dist <= bomberNearLimit(expected) && Math.abs(given.length - expected.length) <= Math.max(1, bomberNearLimit(expected))) {
      return true;
    }
    return bomberOkuriganaNear(given, expected);
  }

  function bomberKeyedForms(answer, forms) {
    return forms.map((form) => ({
      answer,
      showKey: bomberShowKey(form.show),
      readingKey: bomberReadingKey(form.reading),
    }));
  }

  function bomberUniqueAnswer(hits) {
    const readings = [...new Set(hits.map((item) => item.reading))];
    return readings.length === 1 ? hits[0] : null;
  }

  function findBomberExact(keyed, givenShow, givenReading) {
    return bomberUniqueAnswer(keyed.filter((item) => item.showKey === givenShow || item.readingKey === givenReading).map((item) => item.answer));
  }

  function findBomberNear(keyed, givenShow, givenReading) {
    const candidates = keyed.flatMap((item) => {
      const keys = item.showKey === item.readingKey ? [item.readingKey] : [item.showKey, item.readingKey];
      return keys.map((key) => ({
        answer: item.answer,
        key,
        given: key === item.showKey && /[\u4E00-\u9FFF]/.test(givenShow) ? givenShow : givenReading,
      }));
    });
    const ranked = candidates
      .map((item) => ({
        ...item,
        dist: levenshtein(item.given, item.key),
        near: bomberNearEnough(item.given, item.key),
      }))
      .filter((item) => item.near)
      .sort((a, b) => a.dist - b.dist || Math.abs(a.key.length - a.given.length) - Math.abs(b.key.length - b.given.length));
    if (!ranked.length) return null;

    const closestDist = Math.min(...candidates.map((item) => levenshtein(item.given, item.key)));
    const closestAnswers = [
      ...new Set(candidates.filter((item) => levenshtein(item.given, item.key) === closestDist).map((item) => item.answer.reading)),
    ];
    if (closestAnswers.length !== 1) return false;
    if (closestAnswers[0] !== ranked[0].answer.reading) return false;
    return ranked[0].answer;
  }

  function findBomberAnswer(input) {
    const q = currentBomberQuestion();
    if (!q) return null;
    const givenShow = bomberShowKey(input);
    const givenReading = bomberReadingKey(input);
    if (!givenShow && !givenReading) return null;
    const canonical = q.answers.flatMap((answer) => bomberKeyedForms(answer, [{ show: answer.show, reading: answer.reading }]));
    const aliases = q.answers.flatMap((answer) => bomberKeyedForms(answer, answer.aliases || []));
    const canonicalExact = findBomberExact(canonical, givenShow, givenReading);
    if (canonicalExact) return canonicalExact;
    const aliasExact = findBomberExact(aliases, givenShow, givenReading);
    if (aliasExact) return aliasExact;
    const canonicalNear = findBomberNear(canonical, givenShow, givenReading);
    if (canonicalNear) return canonicalNear;
    if (canonicalNear === false) return null;
    const aliasNear = findBomberNear(aliases, givenShow, givenReading);
    return aliasNear || null;
  }

  function acceptBomberAnswer(answer) {
    state.bomberAccepted.push({ show: answer.show, reading: answer.reading });
    state.score += 1;
    state.answered += 1;
    state.correctPending = true;
    els.boardReading.textContent = answer.show;
    els.boardReading.dataset.len = String(answer.show.length);
    renderBomberSlots();
    renderBomberBomb();
    renderHud();
    playToursOutcome(true, () => {
      state.correctPending = false;
      if (state.timeoutHome || state.screen !== "quiz") return;
      if (state.bomberAccepted.length >= BOMBER_NEED) {
        renderBomberReveal();
        return;
      }
      els.smashBoard.classList.remove("is-breaking");
      els.boardReading.textContent = "";
      els.boardReading.dataset.len = "0";
      els.input.value = "";
      state.phase = "answer";
      setAnswerMode(true);
      setPlayButtonsEnabled(true);
      renderHud();
      saveState();
    });
    els.boardReading.textContent = answer.show;
    els.boardReading.dataset.len = String(answer.show.length);
    sfx.correct();
    els.input.disabled = true;
    els.submit.disabled = true;
  }

  const troccoTilt = {
    listening: false,
    live: false,
    denied: false,
    highlight: -1,
    roll: 0,
    stepArmed: true,
    confirmArmed: false,
    confirmSince: 0,
    holdLock: false,
    moved: false,
    questionKey: "",
    sawEvent: false,
    sawOrientation: false,
    blocked: false,
    permissionGranted: false,
    permissionAsked: false,
    baseBeta: null,
    baseGamma: null,
    baseMotion: null,
    tapRolling: false,
    tapFrame: 0,
  };

  function isStandaloneDisplay() {
    if (window.navigator && window.navigator.standalone === true) return true;
    if (!window.matchMedia) return false;
    return window.matchMedia("(display-mode: standalone)").matches
      || window.matchMedia("(display-mode: fullscreen)").matches
      || window.matchMedia("(display-mode: minimal-ui)").matches;
  }

  function isAppleTouchDevice() {
    const ua = navigator.userAgent || "";
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }

  function troccoTiltNeedsPermission() {
    if (typeof DeviceOrientationEvent !== "undefined"
      && typeof DeviceOrientationEvent.requestPermission === "function") {
      return true;
    }
    if (typeof DeviceMotionEvent !== "undefined"
      && typeof DeviceMotionEvent.requestPermission === "function") {
      return true;
    }
    // Home Screen web apps are a separate permission world from the browser tab.
    return isAppleTouchDevice() && isStandaloneDisplay();
  }

  function setTroccoTiltHint(text) {
    if (els.troccoTiltHint) els.troccoTiltHint.textContent = text;
  }

  function troccoTiltReady() {
    return troccoTilt.live && !troccoTilt.blocked;
  }

  function refreshTroccoTiltHint() {
    const blocked = troccoTilt.blocked;
    if (els.troccoTiltBlock) els.troccoTiltBlock.hidden = !blocked;
    if (blocked) {
      setTroccoTiltHint("カードをタップして選びます");
      return;
    }
    if (troccoTilt.live) {
      const question = currentTroccoQuestion();
      const three = Boolean(question && question.choices.length === 3);
      setTroccoTiltHint(three
        ? "タップするか、左で左、右で右。まんなかは傾けて戻して待つ"
        : "カードをタップするか、左右に傾けて選びます");
      return;
    }
    setTroccoTiltHint("カードをタップするか、左右に傾けて選びます");
  }

  function blockTroccoTilt() {
    troccoTilt.blocked = true;
    troccoTilt.denied = true;
    troccoTilt.live = false;
    clearTimeout(prepareTroccoTilt.wait);
    refreshTroccoTiltHint();
    if (state.stage === "trocco") renderTrocco();
  }

  function troccoLooksLikePhone() {
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    return Boolean(coarse || navigator.maxTouchPoints > 0);
  }

  function normalizeAngle(value) {
    const angle = Number(value);
    if (!Number.isFinite(angle)) return NaN;
    return ((angle % 360) + 360) % 360;
  }

  function orientationAngle() {
    const viewLandscape = !isPortraitView();
    const windowAngle = normalizeAngle(window.orientation);
    const screenAngle = window.screen && window.screen.orientation
      ? normalizeAngle(window.screen.orientation.angle)
      : NaN;
    const type = window.screen && window.screen.orientation
      ? String(window.screen.orientation.type || "")
      : "";

    // iOS Home Screen apps run in WKWebView, where screen.orientation often
    // stays at 0 after rotation. window.orientation still tracks the device.
    if (isAppleTouchDevice() && Number.isFinite(windowAngle)) {
      if (viewLandscape && (windowAngle === 0 || windowAngle === 180)) {
        if (screenAngle === 90 || screenAngle === 270) return screenAngle;
        if (type === "landscape-secondary") return 270;
        if (type === "landscape-primary") return 90;
      }
      return windowAngle;
    }

    if (Number.isFinite(screenAngle)) {
      if (viewLandscape && (screenAngle === 0 || screenAngle === 180)) {
        if (windowAngle === 90 || windowAngle === 270) return windowAngle;
        if (type === "landscape-secondary") return 270;
        if (type === "landscape-primary") return 90;
        return 90;
      }
      return screenAngle;
    }
    if (Number.isFinite(windowAngle)) return windowAngle;
    return viewLandscape ? 90 : 0;
  }

  function signedLandscapeBeta(beta, gamma, angle) {
    if (angle === 270) return -beta;
    if (angle === 90) return beta;
    if (Number.isFinite(gamma) && gamma <= -55) return -beta;
    return beta;
  }

  function landscapeRoll(event) {
    const beta = Number(event.beta);
    const gamma = Number(event.gamma);
    const angle = orientationAngle();
    const landscape = !isPortraitView() || angle === 90 || angle === 270;
    if (!landscape) {
      if (Number.isFinite(gamma)) return gamma;
      if (Number.isFinite(beta)) return beta;
      return null;
    }
    if (troccoTilt.baseBeta == null && Number.isFinite(beta)) troccoTilt.baseBeta = beta;
    if (troccoTilt.baseGamma == null && Number.isFinite(gamma)) troccoTilt.baseGamma = gamma;
    const dBeta = Number.isFinite(beta) && troccoTilt.baseBeta != null ? beta - troccoTilt.baseBeta : 0;
    const dGamma = Number.isFinite(gamma) && troccoTilt.baseGamma != null ? gamma - troccoTilt.baseGamma : 0;
    const gammaParked = Number.isFinite(gamma) && Math.abs(gamma) >= 55;
    // Use the axis that actually moved from the holding position. Some phones
    // keep gamma near 0 in landscape and put left-right on beta; others park
    // gamma near ±90. Absolute gamma near 0 is not "no tilt".
    if (!gammaParked && Math.abs(dGamma) >= Math.abs(dBeta) && Math.abs(dGamma) >= 1) {
      return dGamma;
    }
    if (Number.isFinite(beta)) return signedLandscapeBeta(dBeta, gamma, angle);
    if (Number.isFinite(gamma)) return dGamma;
    return null;
  }

  function rollFromMotion(event) {
    const gravity = event.accelerationIncludingGravity;
    if (!gravity) return null;
    const x = Number(gravity.x);
    const y = Number(gravity.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    if (!troccoTilt.baseMotion) troccoTilt.baseMotion = { x, y };
    const landscape = !isPortraitView();
    const axis = landscape ? y - troccoTilt.baseMotion.y : x - troccoTilt.baseMotion.x;
    const angle = orientationAngle();
    const signed = landscape && angle === 270 ? -axis : axis;
    return Math.max(-45, Math.min(45, signed * 6));
  }

  function paintTroccoTilt() {
    if (els.troccoCart) {
      const lean = Math.max(-10, Math.min(10, troccoTilt.roll * 0.28));
      const shift = Math.max(-92, Math.min(92, troccoTilt.roll * 2.4));
      els.troccoCart.style.setProperty("--cart-lean", `${lean.toFixed(2)}deg`);
      els.troccoCart.style.setProperty("--cart-x", `${shift.toFixed(1)}px`);
    }
    if (!els.troccoChoices) return;
    [...els.troccoChoices.querySelectorAll(".trocco-choice")].forEach((card, index) => {
      const aiming = troccoTilt.tapRolling || troccoTiltReady();
      card.classList.toggle("is-tilt", aiming && index === troccoTilt.highlight && !card.classList.contains("is-selected"));
    });
  }

  function troccoCartShiftForChoice(index, count) {
    if (count <= 1 || index < 0) return 0;
    if (count === 2) return index === 0 ? -92 : 92;
    if (index === 0) return -92;
    if (index === count - 1) return 92;
    return 0;
  }

  function cancelTroccoTapRoll() {
    troccoTilt.tapRolling = false;
    if (troccoTilt.tapFrame) cancelAnimationFrame(troccoTilt.tapFrame);
    troccoTilt.tapFrame = 0;
    if (els.troccoCart) els.troccoCart.classList.remove("is-rolling");
  }

  function resetTroccoCart() {
    cancelTroccoTapRoll();
    troccoTilt.roll = 0;
    troccoTilt.holdLock = false;
    paintTroccoTilt();
  }

  function rollTroccoCartToChoice(choiceId, auto) {
    if (state.stage !== "trocco" || state.phase === "ticket" || state.phase === "clear" || state.paused || isPortraitView()) return;
    if (state.troccoAnswers[state.troccoIndex] || troccoTilt.tapRolling) return;
    const question = currentTroccoQuestion();
    const choices = question ? question.choices : [];
    const index = choices.findIndex((choice) => choice.id === choiceId);
    if (index < 0) return;
    const targetX = troccoCartShiftForChoice(index, choices.length);
    const targetRoll = targetX / 2.4;
    const startRoll = troccoTilt.roll;
    const started = performance.now();
    const duration = 520;
    troccoTilt.tapRolling = true;
    troccoTilt.holdLock = true;
    troccoTilt.highlight = index;
    if (els.troccoCart) els.troccoCart.classList.add("is-rolling");
    paintTroccoTilt();
    const tick = (now) => {
      if (!troccoTilt.tapRolling) return;
      if (state.stage !== "trocco" || state.paused || isPortraitView() || state.troccoAnswers[state.troccoIndex]) {
        cancelTroccoTapRoll();
        return;
      }
      const t = Math.min(1, (now - started) / duration);
      const eased = 1 - ((1 - t) ** 3);
      troccoTilt.roll = startRoll + ((targetRoll - startRoll) * eased);
      paintTroccoTilt();
      if (t < 1) {
        troccoTilt.tapFrame = requestAnimationFrame(tick);
        return;
      }
      troccoTilt.tapFrame = 0;
      troccoTilt.tapRolling = false;
      if (els.troccoCart) els.troccoCart.classList.remove("is-rolling");
      chooseTrocco(choiceId, auto);
    };
    troccoTilt.tapFrame = requestAnimationFrame(tick);
  }

  function resetTroccoTiltForQuestion() {
    const question = currentTroccoQuestion();
    const key = `${state.troccoIndex}:${state.troccoRoute}:${question ? question.id : ""}`;
    if (troccoTilt.questionKey === key) return;
    troccoTilt.questionKey = key;
    const choices = question ? question.choices : [];
    const answer = state.troccoAnswers[state.troccoIndex];
    const selected = answer ? choices.findIndex((choice) => choice.id === answer.choiceId) : -1;
    troccoTilt.highlight = selected >= 0 ? selected : (choices.length === 3 ? 1 : -1);
    troccoTilt.stepArmed = true;
    troccoTilt.confirmArmed = false;
    troccoTilt.confirmSince = 0;
    troccoTilt.moved = false;
    troccoTilt.holdLock = Math.abs(troccoTilt.roll) >= 8;
  }

  function troccoTiltActive() {
    return state.stage === "trocco"
      && state.phase !== "ticket"
      && state.phase !== "clear"
      && !state.paused
      && !isPortraitView()
      && state.screen === "quiz";
  }

  function applyTroccoRoll(roll) {
    if (troccoTilt.tapRolling) return;
    if (!troccoTiltActive() || !troccoTiltReady()) return;
    const question = currentTroccoQuestion();
    const choices = question ? question.choices : [];
    if (!choices.length) return;
    troccoTilt.roll = roll;
    const abs = Math.abs(roll);
    if (troccoTilt.holdLock) {
      if (abs < 8) troccoTilt.holdLock = false;
      troccoTilt.roll = roll;
      paintTroccoTilt();
      return;
    }
    if (choices.length === 3) {
      const next = roll <= -14 ? 0 : roll >= 14 ? 2 : 1;
      if (next !== 1) troccoTilt.moved = true;
      if (next !== troccoTilt.highlight) {
        troccoTilt.highlight = next;
        troccoTilt.confirmSince = 0;
      }
      const canConfirm = next === 1 ? troccoTilt.moved && abs < 8 : abs >= 20;
      if (canConfirm) {
        if (!troccoTilt.confirmSince) troccoTilt.confirmSince = performance.now();
        else if (performance.now() - troccoTilt.confirmSince >= 520) {
          const choice = choices[troccoTilt.highlight];
          if (choice) confirmTroccoTilt(choice.id);
          troccoTilt.holdLock = true;
          troccoTilt.confirmSince = 0;
        }
      } else {
        troccoTilt.confirmSince = 0;
      }
      paintTroccoTilt();
      return;
    }
    if (abs < 8) {
      troccoTilt.stepArmed = true;
      if (troccoTilt.confirmArmed && troccoTilt.highlight >= 0 && choices.length === 3) {
        if (!troccoTilt.confirmSince) troccoTilt.confirmSince = performance.now();
        else if (performance.now() - troccoTilt.confirmSince >= 520) {
          const choice = choices[troccoTilt.highlight];
          const current = state.troccoAnswers[state.troccoIndex];
          if (choice) confirmTroccoTilt(choice.id);
          troccoTilt.holdLock = true;
          troccoTilt.confirmSince = 0;
        }
      } else {
        troccoTilt.confirmSince = 0;
      }
      paintTroccoTilt();
      return;
    }
    troccoTilt.confirmArmed = true;
    if (troccoTilt.stepArmed && abs >= 14) {
      troccoTilt.stepArmed = false;
      const dir = roll < 0 ? -1 : 1;
      if (troccoTilt.highlight < 0) troccoTilt.highlight = dir < 0 ? 0 : choices.length - 1;
      else troccoTilt.highlight = Math.max(0, Math.min(choices.length - 1, troccoTilt.highlight + dir));
      troccoTilt.confirmSince = 0;
    }
    if (troccoTilt.highlight >= 0 && abs >= 20) {
      if (!troccoTilt.confirmSince) troccoTilt.confirmSince = performance.now();
      else if (performance.now() - troccoTilt.confirmSince >= 520) {
        const choice = choices[troccoTilt.highlight];
        const current = state.troccoAnswers[state.troccoIndex];
        if (choice) confirmTroccoTilt(choice.id);
        troccoTilt.holdLock = true;
        troccoTilt.confirmSince = 0;
      }
    } else if (abs < 20) {
      troccoTilt.confirmSince = 0;
    }
    paintTroccoTilt();
  }

  function markTroccoTiltLive() {
    troccoTilt.sawEvent = true;
    clearTimeout(prepareTroccoTilt.wait);
    if (!troccoTilt.live && !troccoTilt.blocked) {
      troccoTilt.live = true;
      refreshTroccoTiltHint();
      if (state.stage === "trocco") renderTrocco();
    }
  }

  function onTroccoOrientation(event) {
    if (event.beta == null && event.gamma == null) return;
    const roll = landscapeRoll(event);
    if (roll == null) return;
    troccoTilt.sawOrientation = true;
    markTroccoTiltLive();
    applyTroccoRoll(roll);
  }

  function onTroccoMotion(event) {
    if (troccoTilt.sawOrientation) return;
    const roll = rollFromMotion(event);
    if (roll == null) return;
    markTroccoTiltLive();
    applyTroccoRoll(roll);
  }

  function listenTroccoTilt() {
    if (!troccoTilt.listening) {
      troccoTilt.listening = true;
      window.addEventListener("deviceorientation", onTroccoOrientation);
      window.addEventListener("devicemotion", onTroccoMotion);
    }
    refreshTroccoTiltHint();
  }

  if (!prepareTroccoTilt.timer) {
    prepareTroccoTilt.timer = setInterval(() => {
      if (troccoTilt.listening && troccoTilt.live) applyTroccoRoll(troccoTilt.roll);
    }, 80);
  }

  function watchTroccoTiltArrival() {
    clearTimeout(prepareTroccoTilt.wait);
    prepareTroccoTilt.wait = setTimeout(() => {
      if (state.stage !== "trocco" || troccoTilt.sawEvent || troccoTilt.blocked) return;
      refreshTroccoTiltHint();
    }, 1600);
  }

  function prepareTroccoTilt() {
    const keepLive = troccoTilt.listening && troccoTilt.sawEvent && !troccoTilt.blocked;
    troccoTilt.blocked = false;
    troccoTilt.questionKey = "";
    troccoTilt.baseBeta = null;
    troccoTilt.baseGamma = null;
    troccoTilt.baseMotion = null;
    clearTimeout(prepareTroccoTilt.wait);
    if (!keepLive) {
      troccoTilt.live = false;
      troccoTilt.sawEvent = false;
      troccoTilt.sawOrientation = false;
      troccoTilt.roll = 0;
    }
    if (!troccoLooksLikePhone() || typeof DeviceOrientationEvent === "undefined") {
      blockTroccoTilt();
      return;
    }
    if (!troccoTiltNeedsPermission()) troccoTilt.permissionGranted = true;
    listenTroccoTilt();
    if (keepLive) {
      troccoTilt.live = true;
      applyTroccoRoll(troccoTilt.roll);
      refreshTroccoTiltHint();
      return;
    }
    watchTroccoTiltArrival();
  }

  function requestTroccoTiltPermission() {
    if (!troccoLooksLikePhone() || typeof DeviceOrientationEvent === "undefined") {
      return Promise.resolve(false);
    }
    const needsOrientation = typeof DeviceOrientationEvent.requestPermission === "function";
    const needsMotion = typeof DeviceMotionEvent !== "undefined"
      && typeof DeviceMotionEvent.requestPermission === "function";
    if (!needsOrientation && !needsMotion) {
      troccoTilt.permissionGranted = true;
      troccoTilt.denied = false;
      listenTroccoTilt();
      if (state.stage === "trocco") watchTroccoTiltArrival();
      return Promise.resolve(true);
    }
    if (troccoTilt.permissionGranted) {
      listenTroccoTilt();
      return Promise.resolve(true);
    }
    if (requestTroccoTiltPermission.pending) return requestTroccoTiltPermission.pending;
    troccoTilt.permissionAsked = true;
    try {
      // iOS only treats click / touchend / pointerup as a tap. Touch pointerdown is not a gesture.
      const orientationRequest = needsOrientation
        ? DeviceOrientationEvent.requestPermission()
        : Promise.resolve("granted");
      const motionRequest = needsMotion
        ? DeviceMotionEvent.requestPermission().catch(() => "granted")
        : Promise.resolve("granted");
      requestTroccoTiltPermission.pending = Promise.all([orientationRequest, motionRequest]).then(([orientationResult]) => {
        requestTroccoTiltPermission.pending = null;
        if (orientationResult === "granted" || !needsOrientation) {
          troccoTilt.permissionGranted = true;
          troccoTilt.denied = false;
          troccoTilt.blocked = false;
          listenTroccoTilt();
          if (state.stage === "trocco") {
            watchTroccoTiltArrival();
            renderTrocco();
          }
          return true;
        }
        troccoTilt.permissionGranted = false;
        troccoTilt.denied = orientationResult === "denied";
        listenTroccoTilt();
        refreshTroccoTiltHint();
        return false;
      }).catch(() => {
        requestTroccoTiltPermission.pending = null;
        troccoTilt.permissionGranted = false;
        listenTroccoTilt();
        refreshTroccoTiltHint();
        return false;
      });
      return requestTroccoTiltPermission.pending;
    } catch (error) {
      listenTroccoTilt();
      refreshTroccoTiltHint();
      return Promise.resolve(false);
    }
  }

  function isTiltPermissionGesture(event) {
    if (!event) return false;
    if (event.type === "click" || event.type === "touchend") return true;
    if (event.type === "pointerup") return event.pointerType !== "mouse";
    return false;
  }

  function armTroccoTiltFromGesture(event) {
    if (event && !isTiltPermissionGesture(event) && event.type !== "click") return;
    requestTroccoTiltPermission();
  }

  function currentTroccoQuestion() {
    if (state.troccoIndex <= 0) return TROCCO_GATE;
    const route = TROCCO_ROUTES[state.troccoRoute] || [];
    return route[state.troccoIndex - 1] || null;
  }

  function troccoRecommendChoice(question) {
    if (!question) return null;
    return question.choices.find((choice) => choice.id === question.recommend) || question.choices[0];
  }

  function showTroccoTelop(text) {
    if (!els.troccoTelop) return;
    els.troccoTelop.hidden = false;
    els.troccoTelop.textContent = text;
    clearTimeout(showTroccoTelop.timer);
    showTroccoTelop.timer = setTimeout(() => {
      if (els.troccoTelop) els.troccoTelop.hidden = true;
    }, 1100);
  }

  function troccoConditionLabels() {
    return state.troccoRoute === "overseas"
      ? ["行き先", "地域", "移動", "テンポ", "食", "ホテル"]
      : ["行き先", "エリア", "移動", "宿", "食", "夜"];
  }

  function troccoThemeParts() {
    const answers = state.troccoAnswers || [];
    if (state.troccoRoute === "overseas") {
      return [answers[1] ? answers[1].label : "海外", answers[5] ? answers[5].label : ""];
    }
    return [answers[1] ? answers[1].label : "国内", answers[3] ? answers[3].label : ""];
  }

  function troccoThemeName() {
    const [first, second] = troccoThemeParts();
    return second ? `${first} × ${second}` : first;
  }

  function renderTroccoTicket() {
    showClear();
  }

  function renderTrocco() {
    if (!els.troccoBoard) return;
    els.board.hidden = true;
    els.troccoBoard.hidden = false;
    els.form.hidden = true;
    if (state.troccoIndex >= 6 || state.phase === "ticket" || state.phase === "clear") {
      showClear();
      return;
    }
    if (els.troccoPlay) els.troccoPlay.hidden = false;
    if (els.troccoTicket) els.troccoTicket.hidden = true;
    const question = currentTroccoQuestion();
    const answer = state.troccoAnswers[state.troccoIndex];
    if (els.troccoStep) els.troccoStep.textContent = `${state.troccoIndex + 1} / 6`;
    if (els.troccoPrompt) els.troccoPrompt.textContent = question ? question.prompt : "";
    if (els.troccoBadge) {
      const showBadge = Boolean(state.troccoRoute);
      els.troccoBadge.hidden = !showBadge;
      els.troccoBadge.textContent = state.troccoRoute === "overseas" ? "海外プラン" : "国内プラン";
    }
    if (els.troccoChoices) {
      els.troccoChoices.innerHTML = "";
      const choices = question ? question.choices : [];
      els.troccoChoices.dataset.count = String(choices.length);
      choices.forEach((choice) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "trocco-choice";
        card.dataset.choiceId = choice.id;
        const image = document.createElement("img");
        image.src = `assets/trocco/trocco-${choice.id}.jpg`;
        image.alt = "";
        const label = document.createElement("span");
        label.textContent = choice.label;
        card.append(image, label);
        if (answer && answer.choiceId === choice.id) card.classList.add("is-selected");
        card.addEventListener("click", () => {
          if (state.stage !== "trocco" || state.paused || isPortraitView()) return;
          if (state.troccoAnswers[state.troccoIndex] || troccoTilt.tapRolling) return;
          rollTroccoCartToChoice(choice.id, false);
        });
        els.troccoChoices.appendChild(card);
      });
    }
    resetTroccoTiltForQuestion();
    if (answer) {
      const choices = question ? question.choices : [];
      const selected = choices.findIndex((choice) => choice.id === answer.choiceId);
      if (selected >= 0) troccoTilt.highlight = selected;
    }
    paintTroccoTilt();
    if (els.troccoBack) {
      const canBack = state.troccoIndex > 0;
      els.troccoBack.hidden = !canBack;
      els.troccoBack.disabled = !canBack;
    }
    refreshTroccoTiltHint();
    if (els.troccoTimer) els.troccoTimer.textContent = String(Math.max(0, Math.ceil(state.troccoLeftMs / 1000)));
    renderHud();
  }

  function startTrocco() {
    state.stage = "trocco";
    state.phase = "trocco";
    state.troccoIndex = 0;
    state.troccoRoute = "";
    state.troccoAnswers = [];
    state.troccoLeftMs = TROCCO_MS;
    els.board.hidden = true;
    els.troccoBoard.hidden = false;
    els.input.hidden = true;
    els.input.value = "";
    document.body.dataset.stage = "trocco";
    document.body.dataset.room = "";
    if (els.studioSet) els.studioSet.hidden = true;
    if (window.DogSigns) window.DogSigns.setVisible(false);
    if (els.bomberSet) els.bomberSet.hidden = true;
    els.banner.hidden = true;
    if (els.troccoTelop) {
      els.troccoTelop.hidden = true;
      els.troccoTelop.textContent = "";
    }
    clearTimeout(showTroccoTelop.timer);
    setAnswerMode(false);
    placeActionBar();
    cancelTroccoTapRoll();
    prepareTroccoTilt();
    renderTrocco();
    syncBgm();
    saveState();
  }

  function confirmTroccoTilt(choiceId) {
    if (!troccoTiltReady()) return;
    const current = state.troccoAnswers[state.troccoIndex];
    if (current && current.choiceId === choiceId) return;
    chooseTrocco(choiceId, false);
  }

  function scheduleTroccoAdvance() {
    clearTimeout(scheduleTroccoAdvance.timer);
    const index = state.troccoIndex;
    scheduleTroccoAdvance.timer = setTimeout(() => {
      if (state.stage !== "trocco" || state.troccoIndex !== index) return;
      if (!state.troccoAnswers[index]) return;
      advanceTrocco();
    }, 1000);
  }

  function chooseTrocco(choiceId, auto) {
    if (state.stage !== "trocco" || state.phase === "ticket" || state.phase === "clear" || state.paused || isPortraitView()) return;
    const question = currentTroccoQuestion();
    const choice = question && question.choices.find((item) => item.id === choiceId);
    if (!choice) return;
    if (state.troccoIndex === 0) {
      const nextRoute = choice.route;
      if (state.troccoRoute && state.troccoRoute !== nextRoute) {
        state.troccoAnswers = [];
      }
      state.troccoRoute = nextRoute;
    }
    state.troccoAnswers[state.troccoIndex] = {
      choiceId: choice.id,
      label: choice.label,
      auto: Boolean(auto),
    };
    sfx.choice();
    showTroccoTelop(auto ? `おまかせ（おすすめ） ${choice.label}` : choice.label);
    renderTrocco();
    saveState();
    scheduleTroccoAdvance();
  }

  function advanceTrocco() {
    if (state.stage !== "trocco" || state.paused || isPortraitView()) return;
    if (state.phase === "ticket" || state.phase === "clear" || state.troccoIndex >= 6) {
      showClear();
      return;
    }
    if (!state.troccoAnswers[state.troccoIndex]) return;
    if (state.troccoIndex >= 5) {
      showClear();
      return;
    }
    state.troccoIndex += 1;
    state.troccoLeftMs = TROCCO_MS;
    state.phase = "trocco";
    resetTroccoCart();
    renderTrocco();
    saveState();
  }

  function backTrocco() {
    if (state.stage !== "trocco" || state.paused || isPortraitView()) return;
    clearTimeout(scheduleTroccoAdvance.timer);
    if (state.phase === "ticket" || state.phase === "clear") {
      return;
    }
    if (state.troccoIndex <= 0) return;
    cancelTroccoTapRoll();
    state.troccoIndex -= 1;
    state.troccoLeftMs = TROCCO_MS;
    resetTroccoCart();
    renderTrocco();
    saveState();
  }

  function autoPickTrocco() {
    if (state.stage !== "trocco" || state.phase === "ticket" || state.phase === "clear") return;
    if (state.troccoAnswers[state.troccoIndex]) return;
    const choice = troccoRecommendChoice(currentTroccoQuestion());
    if (choice) rollTroccoCartToChoice(choice.id, true);
  }

  function renderClearTicket() {
    const routeLabel = state.troccoRoute === "overseas" ? "海外プラン" : "国内プラン";
    const [themeA, themeB] = troccoThemeParts();
    const theme = troccoThemeName();
    const labels = troccoConditionLabels();
    if (els.passRoute) els.passRoute.textContent = routeLabel;
    if (els.passThemeA) els.passThemeA.textContent = themeA;
    if (els.passThemeB) {
      els.passThemeB.textContent = themeB;
      els.passThemeB.hidden = !themeB;
    }
    if (els.passThemeSep) els.passThemeSep.hidden = !themeB;
    if (els.passThemeMain) els.passThemeMain.textContent = theme;
    if (els.passTripPresent) els.passTripPresent.textContent = theme;
    if (els.passWish) els.passWish.textContent = "お誕生日おめでとう、ひなた。今年も、たくさん笑おうね。";
    if (els.passConditions) {
      els.passConditions.innerHTML = "";
      labels.forEach((label, index) => {
        const answer = state.troccoAnswers[index];
        const item = document.createElement("li");
        const value = answer ? `${answer.label}${answer.auto ? "（おまかせ）" : ""}` : "未選択";
        item.innerHTML = `<span>${label}</span><strong></strong>`;
        item.querySelector("strong").textContent = value;
        els.passConditions.appendChild(item);
      });
    }
  }

  function showClear() {
    state.stage = "clear";
    state.phase = "clear";
    state.troccoIndex = 6;
    showScreen("clear");
    renderClearTicket();
    if (els.timerFixed) els.timerFixed.textContent = "確定";
    syncBgm();
    sfx.fanfare();
    saveState();
  }

  function showLetter() {
    if (state.screen !== "clear" && state.screen !== "letter") return;
    showScreen("letter");
    syncBgm();
  }

  function showTicketFromLetter() {
    if (state.screen !== "letter") return;
    showScreen("clear");
    renderClearTicket();
    syncBgm();
  }

  function restartTroccoConditions() {
    showScreen("quiz");
    startTrocco();
    requestTroccoTiltPermission();
    startLoop();
    syncBgm();
  }

  function goNextAfterCheck() {
    if (state.stage === "tours") {
      if (state.toursIndex >= state.toursQueue.length - 1) {
        showStage1Clear();
      } else {
        state.toursIndex += 1;
        startToursQuestion();
      }
    }
  }

  function showStage1Clear(playFanfare) {
    state.screen = "stage1clear";
    state.stage = "tours";
    state.phase = "stageclear";
    stopLoop();
    showScreen("stage1clear");
    if (els.timerFixed) els.timerFixed.textContent = "クリア";
    syncBgm();
    if (playFanfare !== false) sfx.fanfare();
    saveState();
  }

  function showStage2Clear(playFanfare) {
    state.screen = "stage2clear";
    state.stage = "bomber";
    state.phase = "stageclear";
    stopLoop();
    showScreen("stage2clear");
    if (els.timerFixed) els.timerFixed.textContent = "クリア";
    syncBgm();
    if (playFanfare !== false) sfx.fanfare();
    saveState();
  }

  function enterBomberFromClear() {
    if (state.screen !== "stage1clear") return;
    showScreen("quiz");
    startBomber();
    startLoop();
    syncBgm();
  }

  function enterTroccoFromClear() {
    if (state.screen !== "stage2clear") return;
    showScreen("quiz");
    startTrocco();
    startLoop();
    syncBgm();
  }

  function showBriefing() {
    const keep = {
      muted: state.muted,
      volume: state.volume,
    };
    state = { ...defaultState(), ...keep };
    stopLoop();
    showScreen("brief");
    syncBgm();
    saveState();
  }

  function startDemoTrocco() {
    const keep = {
      muted: state.muted,
      volume: state.volume,
    };
    state = { ...defaultState(), ...keep };
    showScreen("quiz");
    startTrocco();
    startLoop();
    syncBgm();
  }

  function startGame() {
    const keep = {
      muted: state.muted,
      volume: state.volume,
    };
    state = { ...defaultState(), ...keep, toursQueue: shuffleQuestionIds() };
    showScreen("quiz");
    startToursQuestion();
    startLoop();
    syncBgm();
  }


  function resetToTitle() {
    const keep = { muted: state.muted, volume: state.volume };
    state = { ...defaultState(), ...keep };
    stopLoop();
    els.pauseOverlay.hidden = true;
    els.confirmOverlay.hidden = true;
    els.flash.hidden = true;
    hideFailAnswer();
    showScreen("title");
    syncTimeoutChrome();
    syncBgm();
    saveState();
  }

  function retryCurrentStage() {
    if (state.screen !== "quiz") return;
    if (!isTimeoutFail()) return;
    const stage = state.stage;
    if (stage !== "tours" && stage !== "bomber" && stage !== "trocco") return;

    clearTimeout(checkTimer);
    clearTimeout(failAnswerTimer);
    clearTimeout(bannerTimer);
    clearTimeout(scheduleTroccoAdvance.timer);
    if (showTroccoTelop.timer) clearTimeout(showTroccoTelop.timer);
    hideFailAnswer();
    els.flash.hidden = true;
    els.pauseOverlay.hidden = true;
    els.confirmOverlay.hidden = true;
    if (els.banner) els.banner.hidden = true;
    confirmAction = null;
    confirmHeldPause = false;
    state.paused = false;
    state.pendingRetry = false;
    state.correctPending = false;
    state.timeoutHome = false;
    state.checkStep = 0;
    state.lastCorrect = false;
    state.timeUp = false;
    if (window.DogSigns) window.DogSigns.setPaused(false);
    els.input.value = "";

    if (stage === "tours") {
      state.toursQueue = shuffleQuestionIds();
      state.toursIndex = 0;
      state.usedIds = [];
      state.cycleIds = [];
      state.score = 0;
      state.answered = 0;
      state.currentId = null;
      state.remainingMs = TOURS_MS;
      state.countdownMs = 0;
      state.phase = "answer";
      startToursQuestion();
    } else if (stage === "bomber") {
      startBomber();
    } else {
      startTrocco();
    }
    startLoop();
    syncPlayButtons();
    syncBgm();
    saveState();
  }

  function askConfirm(text, action) {
    confirmAction = action;
    els.confirmText.textContent = text;
    els.confirmOverlay.hidden = false;
    if (state.screen === "quiz" && !state.paused) {
      confirmHeldPause = true;
      state.paused = true;
      if (window.DogSigns) window.DogSigns.setPaused(true);
      els.input.disabled = true;
      syncBgm();
      saveState();
    }
  }

  function releaseConfirmPause() {
    if (!confirmHeldPause) return;
    confirmHeldPause = false;
    if (state.screen === "quiz") {
      state.paused = false;
      if (window.DogSigns) window.DogSigns.setPaused(false);
      els.input.disabled = state.phase !== "answer" || state.stage === "trocco";
      renderHud();
      syncBgm();
      saveState();
    }
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const delta = ts - lastTs;
    lastTs = ts;
    if (state.screen === "quiz" && !state.paused && !isPortraitView()) {
      if ((state.stage === "tours" || state.stage === "bomber") && state.phase === "countdown") {
        state.countdownMs -= delta;
        const sec = Math.ceil(state.countdownMs / 1000);
        if (sec !== lastSecond && sec > 0) {
          sfx.tick();
          lastSecond = sec;
          saveState();
        }
        if (state.countdownMs <= 0) {
          state.countdownMs = 0;
          if (state.stage === "bomber") renderBomberQuestion(true);
          else revealKanji(true);
        } else {
          renderCountdown();
        }
      } else if (
        state.stage === "tours" &&
        !state.correctPending &&
        !state.timeoutHome &&
        (state.phase === "answer" || state.phase === "resolving")
      ) {
        state.remainingMs -= delta;
        const sec = Math.ceil(state.remainingMs / 1000);
        if (sec !== lastSecond && sec >= 0) {
          if (sec <= 5 && sec > 0) sfx.warn();
          else if (sec > 0) sfx.tick();
          lastSecond = sec;
        }
        if (state.remainingMs <= 0) {
          state.remainingMs = 0;
          timeoutToHome();
        }
      } else if (
        state.stage === "bomber" &&
        !state.correctPending &&
        !state.timeoutHome &&
        (state.phase === "answer" || state.phase === "resolving")
      ) {
        state.bomberLeftMs -= delta;
        const sec = Math.ceil(state.bomberLeftMs / 1000);
        if (sec !== lastSecond && sec >= 0) {
          if (sec <= 5 && sec > 0) sfx.warn();
          lastSecond = sec;
        }
        if (state.bomberLeftMs <= 0) {
          state.bomberLeftMs = 0;
          timeoutToHome();
        }
      } else if (state.stage === "trocco" && state.phase !== "ticket") {
        state.troccoLeftMs -= delta;
        if (state.troccoLeftMs <= 0) {
          state.troccoLeftMs = 0;
          autoPickTrocco();
        }
      }
      renderTimer();
    }
    tickHandle = requestAnimationFrame(tick);
  }

  function startLoop() {
    stopLoop();
    lastTs = 0;
    tickHandle = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (tickHandle) cancelAnimationFrame(tickHandle);
    tickHandle = 0;
  }

  function restorePlay() {
    state.preset = 20;
    els.volume.value = String(Math.round(state.volume * 100));
    if (state.screen === "title") {
      showScreen("title");
      syncBgm();
      return;
    }
    if (state.screen === "brief") {
      showScreen("brief");
      syncBgm();
      return;
    }
    if (state.screen === "stage1clear" || (state.phase === "stageclear" && state.stage === "tours")) {
      showStage1Clear(false);
      return;
    }
    if (state.screen === "stage2clear" || (state.phase === "stageclear" && state.stage === "bomber")) {
      showStage2Clear(false);
      return;
    }
    if (state.phase === "timeout" || state.timeoutHome) {
      showScreen("quiz");
      if (state.stage === "bomber") renderBomberQuestion(false);
      else {
        showQuestionShell();
        revealKanji(false);
      }
      els.flash.hidden = true;
      if (els.bomberBoom) els.bomberBoom.hidden = true;
      els.input.disabled = true;
      els.submit.disabled = true;
      showFailAnswer();
      syncPlayButtons();
      startLoop();
      syncBgm();
      return;
    }
    if (state.screen === "letter") {
      showScreen("letter");
      syncBgm();
      return;
    }
    if (state.screen === "clear" || state.stage === "clear" || state.phase === "ticket") {
      showClear();
      return;
    }
    showScreen("quiz");
    if (state.stage === "trocco") {
      els.board.hidden = true;
      els.troccoBoard.hidden = false;
      els.input.hidden = true;
      els.input.value = "";
      if (!Array.isArray(state.troccoAnswers)) state.troccoAnswers = [];
      prepareTroccoTilt();
      renderTrocco();
      setAnswerMode(false);
      renderHud();
    } else if (state.phase === "countdown") {
      showQuestionShell();
      if (state.stage === "tours" && state.toursIndex > 0) revealKanji(true);
      else {
        renderCountdown();
        if (state.paused) els.input.disabled = true;
      }
    } else if (state.stage === "bomber" && state.phase === "reveal") {
      renderBomberReveal();
    } else if (state.stage === "bomber") {
      renderBomberQuestion(false);
      if (state.phase === "resolving") {
        state.phase = "answer";
        setAnswerMode(true);
        setPlayButtonsEnabled(true);
      }
    } else if (state.phase === "resolving") {
      showQuestionShell();
      revealKanji(false);
    } else if (state.phase === "check") {
      const q = currentQuestion();
      els.board.hidden = false;
      els.troccoBoard.hidden = true;
      els.board.dataset.batch = q.batch;
      els.category.textContent = BATCH_LABEL[q.batch];
      els.target.textContent = q.targetWord;
      els.target.dataset.len = String(q.targetWord.length);
      els.check.hidden = false;
      els.board.classList.add("is-checking");
      els.smashStage.hidden = true;
      els.input.hidden = true;
      els.verdict.textContent = state.timeUp ? "TIME UP" : state.lastCorrect ? "正解！" : "おしい！";
      const step = state.checkStep;
      state.checkStep = 0;
      for (let i = 1; i <= step; i += 1) {
        state.checkStep = i;
        advanceCheck(true);
      }
      setAnswerMode(false);
      renderHud();
    } else {
      showQuestionShell();
      revealKanji(false);
    }
    if (state.paused) {
      els.pauseOverlay.hidden = false;
      els.input.disabled = true;
    }
    syncPlayButtons();
    startLoop();
    syncBgm();
  }

  els.start.addEventListener("click", () => {
    if (isPortraitView()) return;
    armTroccoTiltFromGesture();
    ensureAudio();
    showBriefing();
  });
  if (els.demoTrocco) {
    els.demoTrocco.addEventListener("click", () => {
      if (isPortraitView()) return;
      armTroccoTiltFromGesture();
      ensureAudio();
      startDemoTrocco();
    });
  }
  els.enter.addEventListener("click", () => {
    if (isPortraitView()) return;
    armTroccoTiltFromGesture();
    ensureAudio();
    startGame();
  });
  if (els.enterBomber) {
    els.enterBomber.addEventListener("click", () => {
      if (isPortraitView()) return;
      armTroccoTiltFromGesture();
      ensureAudio();
      enterBomberFromClear();
    });
  }
  if (els.enterTrocco) {
    els.enterTrocco.addEventListener("click", () => {
      if (isPortraitView()) return;
      armTroccoTiltFromGesture();
      ensureAudio();
      enterTroccoFromClear();
    });
  }
  els.troccoBack.addEventListener("click", () => backTrocco());
  if (els.openLetter) {
    els.openLetter.addEventListener("click", () => {
      if (isPortraitView() || state.screen !== "clear") return;
      showLetter();
    });
  }
  if (els.letterBack) {
    els.letterBack.addEventListener("click", () => {
      if (isPortraitView() || state.screen !== "letter") return;
      showTicketFromLetter();
    });
  }
  if (els.redoConditions) {
    els.redoConditions.addEventListener("click", () => {
      if (isPortraitView() || state.screen !== "clear") return;
      askConfirm("旅行の条件をやり直しますか？", restartTroccoConditions);
    });
  }
  if (els.redoAll) {
    els.redoAll.addEventListener("click", () => {
      if (isPortraitView() || state.screen !== "clear") return;
      askConfirm("最初からやり直しますか？", resetToTitle);
    });
  }

  els.form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.phase !== "answer" || state.paused || isPortraitView()) return;
    els.input.value = state.stage === "bomber" ? bomberAnswerOnly(els.input.value) : hiraganaOnly(els.input.value);
    if (!(state.stage === "bomber" ? bomberShowKey(els.input.value) : normalizeAnswer(els.input.value))) {
      return;
    }
    if (state.stage === "bomber") {
      const matched = findBomberAnswer(els.input.value);
      const duplicate = matched && state.bomberAccepted.some((item) => item.reading === matched.reading);
      if (matched && !duplicate) {
        acceptBomberAnswer(matched);
        return;
      }
      playWrongRetry();
      return;
    }
    const q = currentQuestion();
    const correct = isCorrect(els.input.value, q.reading);
    if (correct) {
      state.score += 1;
      state.answered += 1;
      state.correctPending = true;
      playToursOutcome(true, () => {
        state.correctPending = false;
        revealCheck(true, false);
      });
      return;
    }
    if (state.stage === "tours") {
      playWrongRetry();
      return;
    }
    state.answered += 1;
    playToursOutcome(false, () => revealCheck(false, false));
  });

  els.next.addEventListener("click", () => {
    if (state.paused || isPortraitView()) return;
    if (state.stage === "trocco") {
      advanceTrocco();
      return;
    }
    if (state.phase === "reveal") {
      continueAfterBomberReveal();
      return;
    }
    if (state.phase === "check") {
      if (state.checkStep < 5) advanceCheck(false);
      else goNextAfterCheck();
    }
  });

  function setSettingsOpen(open) {
    if (!els.settings || !els.settingsMenu) return;
    els.settingsMenu.hidden = !open;
    els.settings.setAttribute("aria-expanded", String(open));
  }

  function closeSettings() {
    setSettingsOpen(false);
  }

  if (els.settings && els.settingsMenu) {
    els.settings.addEventListener("click", (event) => {
      event.stopPropagation();
      setSettingsOpen(els.settingsMenu.hidden);
    });
    document.addEventListener("pointerdown", (event) => {
      if (els.settingsMenu.hidden) return;
      if (els.settings.contains(event.target) || els.settingsMenu.contains(event.target)) return;
      closeSettings();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSettings();
    });
  }

  els.pause.addEventListener("click", () => {
    if (state.screen !== "quiz" || state.paused) return;
    setPaused(true);
    closeSettings();
  });
  const resumePlay = () => {
    if (state.screen !== "quiz" || !state.paused) return;
    setPaused(false);
    if (state.phase === "check" && state.checkStep < 5) {
      clearTimeout(checkTimer);
      checkTimer = setTimeout(() => {
        if (state.phase === "check" && !state.paused && !isPortraitView()) advanceCheck(false);
      }, 850);
    }
    if (state.phase === "countdown") els.input.disabled = true;
  };
  els.resume.addEventListener("click", () => {
    resumePlay();
    closeSettings();
  });
  els.resumeOverlay.addEventListener("click", resumePlay);

  const askEnd = () => {
    if (state.screen !== "quiz") return;
    askConfirm("ゲームを終了してタイトルへ戻りますか？", () => {
      state.paused = false;
      els.pauseOverlay.hidden = true;
      resetToTitle();
    });
  };
  els.end.addEventListener("click", () => {
    closeSettings();
    askEnd();
  });
  els.endOverlay.addEventListener("click", askEnd);
  if (els.retry) {
    els.retry.hidden = true;
    els.retry.addEventListener("click", () => {
      if (isPortraitView()) return;
      armTroccoTiltFromGesture();
      retryCurrentStage();
      closeSettings();
    });
  }
  if (els.replay) {
    els.replay.addEventListener("click", () => {
      if (isPortraitView()) return;
      askConfirm("もう一度、最初からあそびますか？", showBriefing);
    });
  }
  els.confirmYes.addEventListener("click", () => {
    els.confirmOverlay.hidden = true;
    const action = confirmAction;
    confirmAction = null;
    confirmHeldPause = false;
    if (action) action();
  });
  els.confirmNo.addEventListener("click", () => {
    els.confirmOverlay.hidden = true;
    confirmAction = null;
    releaseConfirmPause();
  });

  els.mute.addEventListener("click", () => {
    ensureAudio();
    state.muted = !state.muted;
    applyAudioMix();
    renderHud();
    saveState();
  });
  let composingAnswer = false;

  function syncHiraganaInput() {
    if (composingAnswer) return;
    const cleaned = state.stage === "bomber" ? bomberAnswerOnly(els.input.value) : hiraganaOnly(els.input.value);
    if (els.input.value !== cleaned) {
      const pos = els.input.selectionStart;
      els.input.value = cleaned;
      const next = Math.min(cleaned.length, Number.isFinite(pos) ? pos : cleaned.length);
      try {
        els.input.setSelectionRange(next, next);
      } catch {
        /* ignore unsupported selection restore */
      }
    }
    if (dogRoomStage() && state.phase === "answer" && !state.paused) {
      els.boardReading.textContent = els.input.value;
      els.boardReading.dataset.len = String(els.input.value.length);
    }
  }

  els.input.addEventListener("compositionstart", () => {
    composingAnswer = true;
  });
  els.input.addEventListener("compositionend", () => {
    composingAnswer = false;
    syncHiraganaInput();
  });
  els.input.addEventListener("input", syncHiraganaInput);

  els.volume.addEventListener("input", () => {
    state.volume = Number(els.volume.value) / 100;
    if (state.volume === 0) state.muted = true;
    else state.muted = false;
    applyAudioMix();
    renderHud();
    saveState();
  });

  window.addEventListener("resize", syncPortraitLock);
  window.addEventListener("orientationchange", syncPortraitLock);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncPortraitLock);
  }
  window.addEventListener("pointerdown", unlockBgm);
  window.addEventListener("keydown", unlockBgm);
  const retryTiltPermissionFromTap = (event) => {
    if (!isTiltPermissionGesture(event)) return;
    if (!troccoTiltNeedsPermission() || troccoTilt.permissionGranted) return;
    armTroccoTiltFromGesture(event);
  };
  window.addEventListener("click", retryTiltPermissionFromTap, true);
  window.addEventListener("touchend", retryTiltPermissionFromTap, true);
  window.addEventListener("pointerup", retryTiltPermissionFromTap, true);
  if ("serviceWorker" in navigator) {
    let refreshing = false;
    const hadController = Boolean(navigator.serviceWorker.controller);
    const checkForUpdate = () => {
      navigator.serviceWorker.getRegistration().then((registration) => {
        if (registration) registration.update().catch(() => {});
      }).catch(() => {});
    };
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).then((registration) => {
        registration.update().catch(() => {});
      }).catch(() => {});
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") checkForUpdate();
    });
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) {
        window.location.reload();
        return;
      }
      checkForUpdate();
    });
  }

  renderBeats();
  publishBgmDebug();
  restorePlay();
  syncPortraitLock();
})();
