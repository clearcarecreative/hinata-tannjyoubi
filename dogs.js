(() => {
  const cast = document.getElementById("dog-cast");
  const shiba = document.getElementById("dog-shiba");
  const poodle = document.getElementById("dog-poodle");
  const board = document.getElementById("smash-board");
  const stage = document.getElementById("smash-stage");
  if (!cast || !shiba || !poodle || !board || !stage) return;

  const SHIBA_POSES = ["hold", "sit", "paw", "lean"];
  const POODLE_POSES = ["hold", "sit", "paw", "lean"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const state = {
    visible: false,
    paused: false,
    shibaPose: 0,
    poodlePose: 0,
    poseClock: 0,
  };

  function poseSrc(kind, pose) {
    return `assets/dogs/${kind}-${pose}.png`;
  }

  function applyPoses() {
    const shibaPose = SHIBA_POSES[state.shibaPose];
    const poodlePose = POODLE_POSES[state.poodlePose];
    if (shiba.dataset.pose !== shibaPose) {
      shiba.src = poseSrc("shiba", shibaPose);
      shiba.dataset.pose = shibaPose;
    }
    if (poodle.dataset.pose !== poodlePose) {
      poodle.src = poseSrc("poodle", poodlePose);
      poodle.dataset.pose = poodlePose;
    }
  }

  function overlaps(a, b) {
    return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
  }

  function boxOf(el) {
    if (!el || el.hidden) return null;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    return r;
  }

  function layout() {
    const boardBox = boxOf(board);
    const stageHidden = stage.hidden || board.offsetParent === null;
    if (!state.visible || stageHidden || !boardBox) {
      cast.hidden = true;
      return;
    }
    cast.hidden = false;
    const penalty = document.getElementById("penalty-stamp");
    cast.style.zIndex = penalty && !penalty.hidden ? "1" : "3";

    const portrait = window.innerHeight > window.innerWidth;
    let dogH = portrait
      ? Math.min(188, Math.max(142, boardBox.height * 0.98))
      : Math.min(250, Math.max(168, boardBox.height * 1.22));
    const input = boxOf(document.getElementById("answer-input"));
    const kanji = boxOf(document.getElementById("target-word"));
    const countdown = boxOf(document.getElementById("kanji-countdown"));
    const prompt = boxOf(document.getElementById("prompt-text"));

    let top = boardBox.top + (portrait ? boardBox.height * 0.04 : -boardBox.height * 0.08);
    if (kanji && top < kanji.bottom + 4) top = kanji.bottom + 4;
    if (countdown && top < countdown.bottom + 4) top = countdown.bottom + 4;
    if (input && top + dogH > input.top - 4) {
      dogH = Math.max(96, input.top - 4 - top);
    }
    if (prompt && prompt.top > window.innerHeight * 0.45 && top + dogH > prompt.top - 4) {
      dogH = Math.max(88, prompt.top - 4 - top);
    }

    shiba.style.height = `${dogH}px`;
    poodle.style.height = `${dogH}px`;
    const sw = shiba.getBoundingClientRect().width || dogH * 0.68;
    const pw = poodle.getBoundingClientRect().width || dogH * 0.7;
    const overlap = portrait ? Math.min(16, boardBox.width * 0.06) : Math.min(42, boardBox.width * 0.14);

    let shibaLeft = boardBox.left - sw + overlap;
    let poodleLeft = boardBox.right - overlap;
    shibaLeft = Math.max(2, shibaLeft);
    poodleLeft = Math.min(window.innerWidth - pw - 2, poodleLeft);

    shiba.style.left = `${shibaLeft}px`;
    shiba.style.top = `${top}px`;
    poodle.style.left = `${poodleLeft}px`;
    poodle.style.top = `${top}px`;

    if (prompt && prompt.top <= window.innerHeight * 0.45) {
      const poodleBox = poodle.getBoundingClientRect();
      if (overlaps(poodleBox, prompt) && poodleBox.top < prompt.bottom) {
        poodle.style.top = `${Math.max(top, prompt.bottom + 4)}px`;
      }
      const shibaBox = shiba.getBoundingClientRect();
      if (overlaps(shibaBox, prompt) && shibaBox.top < prompt.bottom) {
        shiba.style.top = `${Math.max(top, prompt.bottom + 4)}px`;
      }
    }

    const readingEl = document.getElementById("board-reading");
    const reading = boxOf(readingEl);
    if (reading && readingEl.textContent) {
      const shibaBox = shiba.getBoundingClientRect();
      if (shibaBox.right > reading.left - 3) {
        shiba.style.left = `${shibaBox.left - (shibaBox.right - reading.left + 6)}px`;
      }
      const poodleBox = poodle.getBoundingClientRect();
      if (poodleBox.left < reading.right + 3) {
        poodle.style.left = `${poodleBox.left + (reading.right - poodleBox.left + 6)}px`;
      }
    }
  }

  function setQuestion() {
    state.shibaPose = (state.shibaPose + 1) % SHIBA_POSES.length;
    state.poodlePose = (state.poodlePose + 1) % POODLE_POSES.length;
    state.poseClock = 0;
    applyPoses();
    layout();
  }

  function setVisible(on) {
    state.visible = !!on;
    if (state.visible) applyPoses();
    layout();
  }

  function setPaused(on) {
    state.paused = !!on;
    cast.classList.toggle("is-paused", state.paused);
  }

  ["hold", "sit", "paw", "lean"].forEach((pose) => {
    const a = new Image();
    a.src = poseSrc("shiba", pose);
    const b = new Image();
    b.src = poseSrc("poodle", pose);
  });

  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!state.visible) return;
    const animate = !state.paused && !reduceMotion.matches;
    if (animate) {
      state.poseClock += dt;
      if (state.poseClock > 4.2) {
        state.poseClock = 0;
        state.shibaPose = (state.shibaPose + 1) % SHIBA_POSES.length;
        state.poodlePose = (state.poodlePose + 2) % POODLE_POSES.length;
        applyPoses();
      }
      const t = now / 1000;
      shiba.style.transform = `translateY(${Math.sin(t * 2.1) * 3}px)`;
      poodle.style.transform = `translateY(${Math.sin(t * 1.8 + 0.7) * 3}px)`;
    } else {
      shiba.style.transform = "";
      poodle.style.transform = "";
    }
    layout();
  }

  window.DogSigns = {
    setQuestion,
    setVisible,
    setPaused,
    snapshot() {
      return {
        visible: state.visible && !cast.hidden,
        paused: state.paused,
        shibaPose: SHIBA_POSES[state.shibaPose],
        poodlePose: POODLE_POSES[state.poodlePose],
        shibaSrc: shiba.getAttribute("src"),
        poodleSrc: poodle.getAttribute("src"),
      };
    },
  };

  applyPoses();
  shiba.addEventListener("load", layout);
  poodle.addEventListener("load", layout);
  window.addEventListener("resize", layout);
  requestAnimationFrame(frame);
})();
