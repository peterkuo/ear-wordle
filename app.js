'use strict';

(() => {
  /* ========================
     1. Musical Scale & Pool
     ======================== */
  const NOTES = [
    { id: 'C4', label: 'C4', solfege: 'Do',  freq: 261.63, key: 'A' },
    { id: 'D4', label: 'D4', solfege: 'Re',  freq: 293.66, key: 'S' },
    { id: 'E4', label: 'E4', solfege: 'Mi',  freq: 329.63, key: 'D' },
    { id: 'F4', label: 'F4', solfege: 'Fa',  freq: 349.23, key: 'F' },
    { id: 'G4', label: 'G4', solfege: 'Sol', freq: 392.00, key: 'G' },
    { id: 'A4', label: 'A4', solfege: 'La',  freq: 440.00, key: 'H' },
    { id: 'B4', label: 'B4', solfege: 'Si',  freq: 493.88, key: 'J' },
    { id: 'C5', label: 'C5', solfege: "Do'", freq: 523.25, key: 'K' }
  ];

  const NOTE_MAP = Object.fromEntries(NOTES.map(n => [n.id, n]));
  const KEY_TO_NOTE = Object.fromEntries(NOTES.map(n => [n.key.toLowerCase(), n.id]));

  // 60 original, copyright-free 5-note C major tonal motifs (white keys C4-C5).
  const MELODY_POOL = [
    ['C4', 'E4', 'G4', 'A4', 'G4'],
    ['C4', 'D4', 'E4', 'G4', 'E4'],
    ['G4', 'E4', 'F4', 'D4', 'C4'],
    ['C4', 'E4', 'F4', 'G4', 'C5'],
    ['E4', 'G4', 'A4', 'G4', 'E4'],
    ['G4', 'A4', 'G4', 'E4', 'C4'],
    ['C4', 'G4', 'F4', 'E4', 'D4'],
    ['E4', 'F4', 'G4', 'C5', 'G4'],
    ['A4', 'G4', 'E4', 'D4', 'C4'],
    ['C4', 'D4', 'E4', 'F4', 'G4'],
    ['G4', 'C5', 'B4', 'A4', 'G4'],
    ['E4', 'D4', 'C4', 'E4', 'G4'],
    ['F4', 'E4', 'D4', 'E4', 'C4'],
    ['C4', 'E4', 'G4', 'C5', 'G4'],
    ['G4', 'F4', 'E4', 'G4', 'C5'],
    ['D4', 'E4', 'G4', 'A4', 'G4'],
    ['C5', 'A4', 'G4', 'E4', 'G4'],
    ['C4', 'F4', 'E4', 'D4', 'C4'],
    ['E4', 'G4', 'C5', 'B4', 'C5'],
    ['G4', 'E4', 'C4', 'D4', 'E4'],
    ['A4', 'B4', 'C5', 'G4', 'E4'],
    ['C4', 'E4', 'D4', 'F4', 'E4'],
    ['G4', 'A4', 'C5', 'A4', 'G4'],
    ['E4', 'C4', 'D4', 'E4', 'G4'],
    ['F4', 'G4', 'A4', 'G4', 'E4'],
    ['C5', 'B4', 'A4', 'G4', 'E4'],
    ['D4', 'F4', 'E4', 'C4', 'G4'],
    ['C4', 'G4', 'E4', 'F4', 'G4'],
    ['E4', 'A4', 'G4', 'F4', 'E4'],
    ['G4', 'E4', 'G4', 'A4', 'C5'],
    ['C4', 'D4', 'G4', 'E4', 'C4'],
    ['F4', 'A4', 'G4', 'E4', 'D4'],
    ['A4', 'G4', 'F4', 'E4', 'G4'],
    ['C5', 'G4', 'A4', 'G4', 'E4'],
    ['E4', 'F4', 'G4', 'A4', 'G4'],
    ['G4', 'D4', 'E4', 'F4', 'G4'],
    ['C4', 'E4', 'D4', 'C4', 'G4'],
    ['D4', 'G4', 'F4', 'E4', 'C4'],
    ['E4', 'G4', 'F4', 'D4', 'E4'],
    ['F4', 'G4', 'C5', 'A4', 'G4'],
    ['G4', 'B4', 'C5', 'A4', 'G4'],
    ['A4', 'F4', 'G4', 'E4', 'D4'],
    ['B4', 'C5', 'G4', 'E4', 'F4'],
    ['C5', 'E4', 'G4', 'A4', 'G4'],
    ['C4', 'F4', 'A4', 'G4', 'F4'],
    ['D4', 'E4', 'F4', 'A4', 'G4'],
    ['E4', 'C4', 'G4', 'E4', 'C4'],
    ['F4', 'D4', 'E4', 'G4', 'C5'],
    ['G4', 'F4', 'D4', 'F4', 'E4'],
    ['A4', 'C5', 'B4', 'G4', 'E4'],
    ['C5', 'B4', 'G4', 'A4', 'C5'],
    ['D4', 'F4', 'A4', 'G4', 'E4'],
    ['E4', 'D4', 'F4', 'E4', 'C4'],
    ['F4', 'A4', 'C5', 'B4', 'G4'],
    ['G4', 'E4', 'D4', 'F4', 'G4'],
    ['A4', 'G4', 'E4', 'G4', 'C5'],
    ['B4', 'G4', 'A4', 'F4', 'E4'],
    ['C4', 'G4', 'A4', 'F4', 'G4'],
    ['D4', 'A4', 'G4', 'F4', 'E4'],
    ['G4', 'C5', 'G4', 'E4', 'D4']
  ];

  // Deterministic permutation so consecutive 60 days never repeat the same motif.
  const DAILY_ORDER = (() => {
    const arr = MELODY_POOL.map((_, i) => i);
    let seed = 0x5e1a7f3d;
    for (let i = arr.length - 1; i > 0; i--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  })();

  const MAX_ATTEMPTS = 6;
  const MELODY_LEN = 5;

  /* ========================
     2. Game UI Text (zh-TW & en refined, en fallback for Beta)
     ======================== */
  const GAME_TEXT = {
    en: {
      pageTitle: 'EarWordle',
      playDaily: 'Listen',
      playPractice: 'Listen (Practice)',
      playing: 'Playing…',
      melodySub: 'C major · 5 notes · Unlimited replays',
      refC: 'Ref',
      refCTitle: 'Play C4 reference pitch',
      openResult: 'Share',
      del: 'Delete',
      preview: 'Preview',
      submit: 'Submit',
      kbdHint: 'Keys: A–K for C4–C5 · Space Listen · Backspace Delete · Enter Submit',
      practiceBadge: 'Practice',
      needFive: 'Play all 5 notes before submitting!',
      noNotesPreview: 'Play some notes first to preview.',
      copied: 'Spoiler-free score copied!',
      copyFail: 'Copy failed — please select the text above.',
      newPracticeToast: 'New random tune ready! Press Listen.',
      audioBlocked: 'Sound unavailable. Check device mute switch and volume.',
      winTitle: 'Pitch Perfect!',
      winSub: n => `Solved in ${n} / ${MAX_ATTEMPTS} tries`,
      loseTitle: 'So Close!',
      loseSub: 'Listen to the answer and try another tune.',
      replaySolved: 'Replay winning melody',
      replayAnswer: 'Listen to answer melody',
      copyShare: 'Copy result',
      nativeShare: 'Share',
      randomPractice: 'Random practice',
      statPlayed: 'Played',
      statWinRate: 'Win %',
      statStreak: 'Streak',
      statBest: 'Best',
      ruleIntro: [['strong', 'Goal.'], ' Listen to the 5-note C major melody (white keys C4–C5) and guess it in 6 tries.'],
      rule1: [['strong', '1. Listen first.'], ' Tap ', ['strong', 'Listen'], ' as many times as you like. Use ', ['strong', 'C4'], ' as your reference pitch if needed.'],
      rule2: [['strong', '2. Play & submit.'], ' Tap the 8 electric piano keys (or use keys ', ['strong', 'A–K'], '), then press ', ['strong', 'Submit'], ':'],
      ruleGreen: [['strong', 'Green'], ': right pitch in the exact spot.'],
      ruleYellow: [['strong', 'Yellow'], ': pitch is in the melody, wrong spot.'],
      ruleGray: [['strong', 'Gray'], ': pitch is not in the melody.'],
      ruleTip: [['strong', 'Tip.'], ' Tap any submitted row to replay that guess. Check that your device is not muted and volume is turned up.'],
      ruleAudioNote: [['strong', 'Audio privacy.'], ' All piano sounds are synthesized offline in your browser with zero external audio files and zero silent keep-alive audio.'],
      startPlay: 'Start listening',
      shareTagPractice: 'Practice',
      rowReplayLabel: n => `Row ${n} — tap to replay`,
      shareFail: 'Share cancelled or unavailable — copied text instead.'
    },
    'zh-TW': {
      pageTitle: 'EarWordle 聽音猜旋律',
      playDaily: '聆聽今日題目',
      playPractice: '聆聽練習題',
      playing: '播放中…',
      melodySub: 'C 大調 5 音符・可無限重聽',
      refC: '基準音',
      refCTitle: '播放 C4 基準音',
      openResult: '分享',
      del: '刪除',
      preview: '試聽',
      submit: '送出',
      kbdHint: '鍵盤：A–K 彈奏 C4–C5 ｜ 空白鍵聽題目 ｜ Backspace 刪除 ｜ Enter 送出',
      practiceBadge: '隨機練習',
      needFive: '請先彈滿 5 個音符再送出！',
      noNotesPreview: '目前還沒有輸入音符喔',
      copied: '已複製不劇透戰績！',
      copyFail: '複製失敗，請手動選取上方文字。',
      newPracticeToast: '已切換隨機新題！按聆聽開始挑戰',
      audioBlocked: '無法播放聲音，請確認裝置未靜音並開啟音量。',
      winTitle: '完美聽出！',
      winSub: n => `你在第 ${n} 次反彈成功解鎖旋律`,
      loseTitle: '可惜差一點！',
      loseSub: '聽聽正確答案，再挑戰下一首隨機練習吧。',
      replaySolved: '重播解題旋律',
      replayAnswer: '聆聽正確答案',
      copyShare: '複製不劇透戰績',
      nativeShare: '分享',
      randomPractice: '隨機新題練習',
      statPlayed: '已玩',
      statWinRate: '勝率',
      statStreak: '連勝',
      statBest: '最佳',
      ruleIntro: [['strong', '遊戲目標。'], '用耳朵聽出每天的 5 音符 C 大調旋律（皆為白鍵 C4–C5），在 6 次機會內反彈過關。'],
      rule1: [['strong', '1. 先聽旋律。'], '點「', ['strong', '聆聽今日題目'], '」可無限次重播，也能先按 ', ['strong', 'C4 基準音'], '校正音感。'],
      rule2: [['strong', '2. 彈奏送出。'], '在下方 8 鍵電鋼琴（或鍵盤 ', ['strong', 'A–K'], '）輸入猜測，點「', ['strong', '送出'], '」查看顏色提示：'],
      ruleGreen: [['strong', '綠色'], '：音高與位置完全正確。'],
      ruleYellow: [['strong', '黃色'], '：旋律有這個音，但位置不對。'],
      ruleGray: [['strong', '灰色'], '：這段旋律裡沒有這個音。'],
      ruleTip: [['strong', '小技巧。'], '點擊已送出的任一列可隨時重聽。遊玩前請確認裝置未開啟靜音開關並調高音量。'],
      ruleAudioNote: [['strong', '音訊與隱私。'], '琴聲皆於瀏覽器離線即時合成，零外部音檔，也不使用無聲音訊防止休眠。'],
      startPlay: '開始聽音挑戰',
      shareTagPractice: '練習',
      rowReplayLabel: n => `第 ${n} 次猜測 — 點擊重聽`,
      shareFail: '系統分享已取消或不可用。'
    }
  };

  function getGameText(langCode) {
    return GAME_TEXT[langCode] || GAME_TEXT.en;
  }

  function setRichText(node, parts) {
    node.replaceChildren();
    for (const part of parts) {
      if (Array.isArray(part)) {
        const elTag = document.createElement(part[0]);
        elTag.textContent = part[1];
        node.append(elTag);
      } else {
        node.append(part);
      }
    }
  }

  /* ========================
     3. Pure-JS WebAudio Electric Piano (zero silent keep-alive audio)
     ======================== */
  class ElectricPiano {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.reverbSend = null;
      this.timers = [];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        try {
          this.ctx = new AudioCtx();
          const comp = this.ctx.createDynamicsCompressor();
          comp.threshold.value = -14;
          comp.knee.value = 18;
          comp.ratio.value = 4;

          this.master = this.ctx.createGain();
          this.master.gain.value = 0.72;

          const delay = this.ctx.createDelay(0.5);
          delay.delayTime.value = 0.16;
          const feedback = this.ctx.createGain();
          feedback.gain.value = 0.22;
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 2100;
          const wet = this.ctx.createGain();
          wet.gain.value = 0.24;

          this.reverbSend = this.ctx.createGain();
          this.reverbSend.gain.value = 1;

          this.master.connect(comp);
          comp.connect(this.ctx.destination);

          this.reverbSend.connect(delay);
          delay.connect(filter);
          filter.connect(feedback);
          feedback.connect(delay);
          filter.connect(wet);
          wet.connect(comp);
        } catch {
          return null;
        }
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playNote(noteId, duration = 0.72, velocity = 0.9) {
      const note = NOTE_MAP[noteId];
      if (!note) return false;
      const ctx = this.ensureContext();
      if (!ctx) return false;

      const now = ctx.currentTime;
      const freq = note.freq;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const osc3 = ctx.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 3, now);

      const g1 = ctx.createGain();
      const g2 = ctx.createGain();
      const g3 = ctx.createGain();
      const bus = ctx.createGain();

      g1.gain.setValueAtTime(0.0001, now);
      g1.gain.linearRampToValueAtTime(0.55 * velocity, now + 0.008);
      g1.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      g2.gain.setValueAtTime(0.0001, now);
      g2.gain.linearRampToValueAtTime(0.14 * velocity, now + 0.006);
      g2.gain.exponentialRampToValueAtTime(0.0008, now + duration * 0.55);

      g3.gain.setValueAtTime(0.0001, now);
      g3.gain.linearRampToValueAtTime(0.09 * velocity, now + 0.004);
      g3.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);

      osc1.connect(g1);
      osc2.connect(g2);
      osc3.connect(g3);
      g1.connect(bus);
      g2.connect(bus);
      g3.connect(bus);
      bus.connect(this.master);
      bus.connect(this.reverbSend);

      osc1.start(now);
      osc2.start(now);
      osc3.start(now);

      const stopAt = now + duration + 0.05;
      osc1.stop(stopAt);
      osc2.stop(stopAt);
      osc3.stop(stopAt);
      return true;
    }

    stopAll() {
      while (this.timers.length) {
        clearTimeout(this.timers.pop());
      }
    }

    playSequence(noteIds, stepMs = 360, onStep = null, onDone = null) {
      this.stopAll();
      this.ensureContext();
      noteIds.forEach((id, idx) => {
        const t = setTimeout(() => {
          this.playNote(id, 0.78, 0.92);
          if (onStep) onStep(idx, id);
        }, idx * stepMs);
        this.timers.push(t);
      });
      const end = setTimeout(() => {
        if (onDone) onDone();
      }, noteIds.length * stepMs + 220);
      this.timers.push(end);
    }

    playVictoryChime() {
      const chime = ['C4', 'E4', 'G4', 'C5'];
      chime.forEach((id, idx) => {
        const t = setTimeout(() => this.playNote(id, 0.88, 0.62), idx * 90);
        this.timers.push(t);
      });
    }
  }

  const synth = new ElectricPiano();

  /* ========================
     4. Daily Puzzle & Wordle Scoring
     ======================== */
  function getDailyInfo() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const dateKey = `${y}-${m}-${d}`;

    // Launch epoch: 2026-12-25 = #001
    const epoch = new Date(2026, 11, 25);
    const todayMidnight = new Date(y, now.getMonth(), now.getDate());
    let diffDays = Math.floor((todayMidnight - epoch) / 86400000) + 1;
    if (diffDays < 1) {
      diffDays = ((Math.abs(diffDays) % DAILY_ORDER.length) + 1);
    }

    const orderIdx = (diffDays - 1) % DAILY_ORDER.length;
    const poolIdx = DAILY_ORDER[orderIdx];
    return {
      dateKey,
      puzzleNum: String(diffDays).padStart(3, '0'),
      melody: [...MELODY_POOL[poolIdx]]
    };
  }

  function evaluateGuess(guess, target) {
    const result = Array(MELODY_LEN).fill('absent');
    const remaining = {};

    for (let i = 0; i < MELODY_LEN; i++) {
      if (guess[i] === target[i]) {
        result[i] = 'correct';
      } else {
        remaining[target[i]] = (remaining[target[i]] || 0) + 1;
      }
    }

    for (let i = 0; i < MELODY_LEN; i++) {
      if (result[i] === 'correct') continue;
      const note = guess[i];
      if (remaining[note] > 0) {
        result[i] = 'present';
        remaining[note]--;
      }
    }
    return result;
  }

  /* ========================
     5. State & Storage Keys
     ======================== */
  const daily = getDailyInfo();
  const LANG_KEY = 'ear-wordle:lang';
  const DAILY_KEY = `ear-wordle:daily:${daily.dateKey}`;
  const STATS_KEY = 'ear-wordle:stats:v1';

  let currentLang = 'en';
  let mode = 'daily'; // 'daily' | 'practice'
  let targetMelody = [...daily.melody];
  let guesses = [];
  let evaluations = [];
  let currentGuess = [];
  let gameStatus = 'playing'; // 'playing' | 'won' | 'lost'
  let isAnimating = false;
  let isPlayingTarget = false;
  let practiceCounter = 0;
  let flipTimers = [];

  // Exposed for site.js update guard
  window.earWordleCanUpdate = () => currentGuess.length === 0 && !isAnimating;

  /* ========================
     6. DOM Cache
     ======================== */
  const el = {
    version: document.getElementById('version'),
    vinylIcon: document.getElementById('vinylIcon'),
    puzzleBadge: document.getElementById('puzzleBadge'),
    language: document.getElementById('language'),
    helpBtn: document.getElementById('help'),
    playTargetBtn: document.getElementById('playTargetBtn'),
    playIcon: document.getElementById('playIcon'),
    playBtnText: document.getElementById('playBtnText'),
    melodyDots: Array.from(document.querySelectorAll('#melodyDots .melody-dot')),
    melodySub: document.getElementById('melodySub'),
    openResultBtn: document.getElementById('openResultBtn'),
    openResultText: document.getElementById('openResultText'),
    refCBtn: document.getElementById('refCBtn'),
    refCLabel: document.getElementById('refCLabel'),
    board: document.getElementById('board'),
    deleteBtn: document.getElementById('deleteBtn'),
    deleteText: document.getElementById('deleteText'),
    previewBtn: document.getElementById('previewBtn'),
    previewText: document.getElementById('previewText'),
    submitBtn: document.getElementById('submitBtn'),
    submitText: document.getElementById('submitText'),
    pianoKeys: document.getElementById('pianoKeys'),
    kbdHint: document.getElementById('kbdHint'),
    toast: document.getElementById('toast'),
    resultDialog: document.getElementById('resultDialog'),
    closeResultModal: document.getElementById('closeResultModal'),
    resultTitle: document.getElementById('resultTitle'),
    resultSub: document.getElementById('resultSub'),
    answerStrip: document.getElementById('answerStrip'),
    statsRow: document.getElementById('statsRow'),
    statPlayed: document.getElementById('statPlayed'),
    statWinRate: document.getElementById('statWinRate'),
    statStreak: document.getElementById('statStreak'),
    statMaxStreak: document.getElementById('statMaxStreak'),
    statPlayedLabel: document.getElementById('statPlayedLabel'),
    statWinRateLabel: document.getElementById('statWinRateLabel'),
    statStreakLabel: document.getElementById('statStreakLabel'),
    statMaxStreakLabel: document.getElementById('statMaxStreakLabel'),
    emojiPreview: document.getElementById('emojiPreview'),
    replaySolvedBtn: document.getElementById('replaySolvedBtn'),
    replaySolvedText: document.getElementById('replaySolvedText'),
    copyShareBtn: document.getElementById('copyShareBtn'),
    copyShareText: document.getElementById('copyShareText'),
    nativeShareBtn: document.getElementById('nativeShareBtn'),
    nativeShareText: document.getElementById('nativeShareText'),
    randomPracticeBtn: document.getElementById('randomPracticeBtn'),
    randomPracticeText: document.getElementById('randomPracticeText'),
    helpDialog: document.getElementById('helpDialog'),
    closeHelpBtn: document.getElementById('close'),
    ruleIntro: document.getElementById('ruleIntro'),
    ruleStep1: document.getElementById('ruleStep1'),
    ruleStep2: document.getElementById('ruleStep2'),
    ruleGreen: document.getElementById('ruleGreen'),
    ruleYellow: document.getElementById('ruleYellow'),
    ruleGray: document.getElementById('ruleGray'),
    ruleTip: document.getElementById('ruleTip'),
    ruleAudioNote: document.getElementById('ruleAudioNote'),
    startPlayBtn: document.getElementById('startPlayBtn'),
    moreApps: document.getElementById('moreApps')
  };

  let toastTimer = null;
  function showToast(msg, duration = 2200) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), duration);
  }

  /* ========================
     7. Language Handling (webapp-kit 18-locale rules)
     ======================== */
  function readSavedLang() {
    try {
      const value = localStorage.getItem(LANG_KEY);
      return value && Object.hasOwn(messages, value) ? value : null;
    } catch {
      return null;
    }
  }

  function resolveInitialLang() {
    const query = new URLSearchParams(location.search).get('lang');
    const matchedQuery = matchLanguage(query);
    if (matchedQuery) return matchedQuery;
    const saved = readSavedLang();
    if (saved) return saved;
    return detectLanguage(navigator.languages, navigator.language);
  }

  function populateLanguageSelect() {
    el.language.replaceChildren();
    const autoOpt = document.createElement('option');
    autoOpt.value = 'auto';
    el.language.append(autoOpt);

    for (const [code, pack] of Object.entries(messages)) {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = pack.name;
      el.language.append(opt);
    }

    const saved = readSavedLang();
    el.language.value = saved || 'auto';
  }

  function applyLanguage(code) {
    currentLang = Object.hasOwn(messages, code) ? code : 'en';
    const base = messages[currentLang];
    const gt = getGameText(currentLang);

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = gt.pageTitle;
    const appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitle) appleTitle.setAttribute('content', gt.pageTitle);

    el.language.options[0].textContent = base.auto;
    el.language.setAttribute('aria-label', base.language);
    el.helpBtn.setAttribute('aria-label', base.help);
    el.closeHelpBtn.setAttribute('aria-label', base.close);
    el.closeResultModal.setAttribute('aria-label', base.close);

    document.querySelectorAll('[data-text]').forEach(node => {
      const key = node.dataset.text;
      if (base[key]) node.textContent = base[key];
    });

    if (el.moreApps) {
      el.moreApps.setAttribute('aria-label', base.moreApps);
    }

    // Keep installed vs browser update message accurate if site.js swapped data-text.
    if (!isPlayingTarget) {
      el.playBtnText.textContent = mode === 'daily' ? gt.playDaily : gt.playPractice;
    } else {
      el.playBtnText.textContent = gt.playing;
    }

    el.melodySub.textContent = gt.melodySub;
    el.refCLabel.textContent = gt.refC;
    el.refCBtn.title = gt.refCTitle;
    el.openResultText.textContent = gt.openResult;
    el.deleteText.textContent = gt.del;
    el.previewText.textContent = gt.preview;
    el.submitText.textContent = gt.submit;
    el.kbdHint.textContent = gt.kbdHint;

    if (mode === 'daily') {
      el.puzzleBadge.textContent = `#${daily.puzzleNum}`;
      el.puzzleBadge.classList.remove('practice');
    } else {
      el.puzzleBadge.textContent = `${gt.practiceBadge} #${practiceCounter}`;
      el.puzzleBadge.classList.add('practice');
    }

    el.statPlayedLabel.textContent = gt.statPlayed;
    el.statWinRateLabel.textContent = gt.statWinRate;
    el.statStreakLabel.textContent = gt.statStreak;
    el.statMaxStreakLabel.textContent = gt.statBest;

    el.copyShareText.textContent = gt.copyShare;
    el.nativeShareText.textContent = gt.nativeShare;
    el.randomPracticeText.textContent = gt.randomPractice;

    setRichText(el.ruleIntro, gt.ruleIntro);
    setRichText(el.ruleStep1, gt.rule1);
    setRichText(el.ruleStep2, gt.rule2);
    setRichText(el.ruleGreen, gt.ruleGreen);
    setRichText(el.ruleYellow, gt.ruleYellow);
    setRichText(el.ruleGray, gt.ruleGray);
    setRichText(el.ruleTip, gt.ruleTip);
    setRichText(el.ruleAudioNote, gt.ruleAudioNote);
    el.startPlayBtn.textContent = gt.startPlay;

    // Refresh submitted row aria labels
    for (let r = 0; r < guesses.length; r++) {
      const rowEl = el.board.children[r];
      if (rowEl) rowEl.setAttribute('aria-label', gt.rowReplayLabel(r + 1));
    }

    if (el.resultDialog.open) {
      updateResultContent();
    }
  }

  /* ========================
     8. Persistence (strictly getItem / setItem / removeItem for history.mjs)
     ======================== */
  function saveDailyState() {
    if (mode !== 'daily') return;
    try {
      localStorage.setItem(DAILY_KEY, JSON.stringify({
        guesses,
        evaluations,
        gameStatus
      }));
    } catch { /* ignore storage restrictions */ }
  }

  function loadDailyState() {
    try {
      const raw = localStorage.getItem(DAILY_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!Array.isArray(data.guesses) || !Array.isArray(data.evaluations)) return;
      if (data.guesses.length !== data.evaluations.length || data.guesses.length > MAX_ATTEMPTS) return;
      const validNote = id => Object.hasOwn(NOTE_MAP, id);
      const validEval = st => st === 'correct' || st === 'present' || st === 'absent';
      const ok = data.guesses.every(row => Array.isArray(row) && row.length === MELODY_LEN && row.every(validNote)) &&
        data.evaluations.every(row => Array.isArray(row) && row.length === MELODY_LEN && row.every(validEval));
      if (!ok) return;
      guesses = data.guesses;
      evaluations = data.evaluations;
      gameStatus = (data.gameStatus === 'won' || data.gameStatus === 'lost') ? data.gameStatus : 'playing';
    } catch { /* ignore corrupt saved state */ }
  }

  function readStats() {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      if (!raw) return { played: 0, won: 0, streak: 0, maxStreak: 0, lastDate: '' };
      const data = JSON.parse(raw);
      return {
        played: Number.isInteger(data.played) && data.played >= 0 ? data.played : 0,
        won: Number.isInteger(data.won) && data.won >= 0 ? data.won : 0,
        streak: Number.isInteger(data.streak) && data.streak >= 0 ? data.streak : 0,
        maxStreak: Number.isInteger(data.maxStreak) && data.maxStreak >= 0 ? data.maxStreak : 0,
        lastDate: typeof data.lastDate === 'string' ? data.lastDate : ''
      };
    } catch {
      return { played: 0, won: 0, streak: 0, maxStreak: 0, lastDate: '' };
    }
  }

  function recordDailyResult(didWin) {
    if (mode !== 'daily') return;
    const stats = readStats();
    if (stats.lastDate === daily.dateKey) return;
    stats.played += 1;
    if (didWin) {
      stats.won += 1;
      const prevDay = getPreviousDateKey(daily.dateKey);
      stats.streak = stats.lastDate === prevDay ? stats.streak + 1 : 1;
      if (stats.streak > stats.maxStreak) stats.maxStreak = stats.streak;
    } else {
      stats.streak = 0;
    }
    stats.lastDate = daily.dateKey;
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch { /* ignore */ }
  }

  function getPreviousDateKey(dateKey) {
    const [yy, mm, dd] = dateKey.split('-').map(Number);
    const dt = new Date(yy, mm - 1, dd - 1);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  /* ========================
     9. Build Board & Piano
     ======================== */
  function buildBoard() {
    el.board.replaceChildren();
    for (let r = 0; r < MAX_ATTEMPTS; r++) {
      const row = document.createElement('div');
      row.className = 'board-row';
      row.dataset.row = String(r);
      row.addEventListener('click', () => {
        if (r < guesses.length && !isAnimating) {
          replayRow(r);
        }
      });
      for (let c = 0; c < MELODY_LEN; c++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.dataset.row = String(r);
        tile.dataset.col = String(c);
        row.append(tile);
      }
      el.board.append(row);
    }
  }

  function buildPiano() {
    el.pianoKeys.replaceChildren();
    for (const note of NOTES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-key';
      btn.dataset.note = note.id;
      btn.setAttribute('aria-label', `${note.label} ${note.solfege}`);

      const dot = document.createElement('span');
      dot.className = 'key-status-dot';
      const group = document.createElement('div');
      group.className = 'key-label-group';
      const lbl = document.createElement('span');
      lbl.className = 'key-note';
      lbl.textContent = note.label;
      const sol = document.createElement('span');
      sol.className = 'key-solfege';
      sol.textContent = note.solfege;
      group.append(lbl, sol);
      const kbd = document.createElement('span');
      kbd.className = 'key-kbd';
      kbd.textContent = note.key;

      btn.append(dot, group, kbd);
      btn.addEventListener('pointerdown', e => {
        e.preventDefault();
        handleKeyPress(note.id, btn);
      });
      btn.addEventListener('keydown', e => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          handleKeyPress(note.id, btn);
        }
      });
      el.pianoKeys.append(btn);
    }
  }

  function getTile(r, c) {
    return el.board.querySelector(`.tile[data-row="${r}"][data-col="${c}"]`);
  }

  function fillTileNote(tile, noteId) {
    const note = NOTE_MAP[noteId];
    const lbl = document.createElement('span');
    lbl.className = 'tile-note';
    lbl.textContent = note.label;
    const sol = document.createElement('span');
    sol.className = 'tile-solfege';
    sol.textContent = note.solfege;
    tile.replaceChildren(lbl, sol);
  }

  function renderBoard() {
    const gt = getGameText(currentLang);
    for (let r = 0; r < MAX_ATTEMPTS; r++) {
      const rowEl = el.board.children[r];
      const submitted = r < guesses.length;
      rowEl.classList.toggle('submitted', submitted);
      if (submitted) {
        rowEl.setAttribute('aria-label', gt.rowReplayLabel(r + 1));
      } else {
        rowEl.removeAttribute('aria-label');
      }

      for (let c = 0; c < MELODY_LEN; c++) {
        const tile = getTile(r, c);
        tile.className = 'tile';
        tile.replaceChildren();

        if (submitted) {
          tile.classList.add(evaluations[r][c]);
          fillTileNote(tile, guesses[r][c]);
        } else if (r === guesses.length && gameStatus === 'playing') {
          if (c < currentGuess.length) {
            tile.classList.add('filled');
            fillTileNote(tile, currentGuess[c]);
          } else if (c === currentGuess.length) {
            tile.classList.add('active-cursor');
          }
        }
      }
    }
    updatePianoStatuses();
    updateActionButtons();
  }

  function updatePianoStatuses() {
    const rank = { absent: 1, present: 2, correct: 3 };
    const best = {};
    for (let r = 0; r < guesses.length; r++) {
      for (let c = 0; c < MELODY_LEN; c++) {
        const id = guesses[r][c];
        const st = evaluations[r][c];
        if (!best[id] || rank[st] > rank[best[id]]) {
          best[id] = st;
        }
      }
    }
    el.pianoKeys.querySelectorAll('.piano-key').forEach(btn => {
      btn.classList.remove('status-correct', 'status-present', 'status-absent');
      const st = best[btn.dataset.note];
      if (st) btn.classList.add(`status-${st}`);
    });
  }

  function updateActionButtons() {
    const disabled = gameStatus !== 'playing' || isAnimating;
    el.deleteBtn.disabled = disabled || currentGuess.length === 0;
    el.previewBtn.disabled = isAnimating || (gameStatus === 'playing' && currentGuess.length === 0);
    el.submitBtn.disabled = disabled || currentGuess.length < MELODY_LEN;
    el.openResultBtn.hidden = gameStatus === 'playing';
  }

  /* ========================
     10. Playback Coordination
     ======================== */
  function clearPlaybackVisuals() {
    isPlayingTarget = false;
    el.playTargetBtn.classList.remove('playing');
    el.vinylIcon.classList.remove('spinning');
    el.playIcon.textContent = '▶';
    const gt = getGameText(currentLang);
    el.playBtnText.textContent = mode === 'daily' ? gt.playDaily : gt.playPractice;
    el.melodyDots.forEach(d => d.classList.remove('active'));
    el.board.querySelectorAll('.tile.playing-note').forEach(t => t.classList.remove('playing-note'));
    el.answerStrip.querySelectorAll('.answer-pill.playing-note').forEach(p => p.classList.remove('playing-note'));
  }

  function stopPlayback() {
    synth.stopAll();
    clearPlaybackVisuals();
  }

  function playTargetMelody() {
    if (isAnimating) return;
    stopPlayback();
    const gt = getGameText(currentLang);
    isPlayingTarget = true;
    el.playTargetBtn.classList.add('playing');
    el.vinylIcon.classList.add('spinning');
    el.playIcon.textContent = '♫';
    el.playBtnText.textContent = gt.playing;

    synth.playSequence(
      targetMelody,
      380,
      idx => {
        el.melodyDots.forEach(d => d.classList.remove('active'));
        if (el.melodyDots[idx]) el.melodyDots[idx].classList.add('active');
      },
      () => clearPlaybackVisuals()
    );
  }

  function replayRow(rowIdx) {
    const notes = guesses[rowIdx];
    if (!notes) return;
    stopPlayback();
    el.vinylIcon.classList.add('spinning');
    synth.playSequence(
      notes,
      320,
      colIdx => {
        el.board.querySelectorAll('.tile.playing-note').forEach(t => t.classList.remove('playing-note'));
        const tile = getTile(rowIdx, colIdx);
        if (tile) tile.classList.add('playing-note');
      },
      () => clearPlaybackVisuals()
    );
  }

  function previewCurrentInput() {
    if (isAnimating) return;
    if (currentGuess.length === 0) {
      showToast(getGameText(currentLang).noNotesPreview);
      return;
    }
    stopPlayback();
    const rowIdx = guesses.length;
    el.vinylIcon.classList.add('spinning');
    synth.playSequence(
      currentGuess,
      310,
      colIdx => {
        el.board.querySelectorAll('.tile.playing-note').forEach(t => t.classList.remove('playing-note'));
        const tile = getTile(rowIdx, colIdx);
        if (tile) tile.classList.add('playing-note');
      },
      () => clearPlaybackVisuals()
    );
  }

  function replayAnswerInModal() {
    stopPlayback();
    el.vinylIcon.classList.add('spinning');
    const pills = Array.from(el.answerStrip.querySelectorAll('.answer-pill'));
    synth.playSequence(
      targetMelody,
      360,
      idx => {
        pills.forEach(p => p.classList.remove('playing-note'));
        if (pills[idx]) pills[idx].classList.add('playing-note');
      },
      () => clearPlaybackVisuals()
    );
  }

  /* ========================
     11. Gameplay Actions
     ======================== */
  function flashPianoKey(noteId) {
    const keyBtn = el.pianoKeys.querySelector(`.piano-key[data-note="${noteId}"]`);
    if (!keyBtn) return;
    keyBtn.classList.add('pressed');
    setTimeout(() => keyBtn.classList.remove('pressed'), 130);
  }

  function handleKeyPress(noteId, btnEl = null) {
    synth.playNote(noteId, 0.7, 0.9);
    if (btnEl) {
      btnEl.classList.add('pressed');
      setTimeout(() => btnEl.classList.remove('pressed'), 130);
    } else {
      flashPianoKey(noteId);
    }

    if (gameStatus !== 'playing' || isAnimating) return;
    if (currentGuess.length >= MELODY_LEN) return;

    const rowIdx = guesses.length;
    const colIdx = currentGuess.length;
    currentGuess.push(noteId);
    renderBoard();
    const tile = getTile(rowIdx, colIdx);
    if (tile) {
      tile.classList.add('pop');
      setTimeout(() => tile.classList.remove('pop'), 180);
    }
  }

  function handleDelete() {
    if (gameStatus !== 'playing' || isAnimating || currentGuess.length === 0) return;
    currentGuess.pop();
    renderBoard();
  }

  function handleSubmit() {
    if (gameStatus !== 'playing' || isAnimating) return;
    const gt = getGameText(currentLang);
    if (currentGuess.length < MELODY_LEN) {
      const rowEl = el.board.children[guesses.length];
      rowEl.classList.remove('shake');
      void rowEl.offsetWidth;
      rowEl.classList.add('shake');
      showToast(gt.needFive);
      return;
    }

    stopPlayback();
    isAnimating = true;
    updateActionButtons();

    const rowIdx = guesses.length;
    const submittedGuess = [...currentGuess];
    const evalResult = evaluateGuess(submittedGuess, targetMelody);

    el.vinylIcon.classList.add('spinning');
    flipTimers = [];
    submittedGuess.forEach((noteId, colIdx) => {
      const t1 = setTimeout(() => {
        const tile = getTile(rowIdx, colIdx);
        synth.playNote(noteId, 0.65, 0.88);
        if (tile) {
          tile.classList.add('flip');
          const t2 = setTimeout(() => {
            tile.classList.remove('filled', 'active-cursor');
            tile.classList.add(evalResult[colIdx]);
          }, 210);
          flipTimers.push(t2);
        }
      }, colIdx * 250);
      flipTimers.push(t1);
    });

    const tEnd = setTimeout(() => {
      el.vinylIcon.classList.remove('spinning');
      guesses.push(submittedGuess);
      evaluations.push(evalResult);
      currentGuess = [];

      const isWin = evalResult.every(s => s === 'correct');
      if (isWin) {
        gameStatus = 'won';
        recordDailyResult(true);
        synth.playVictoryChime();
      } else if (guesses.length >= MAX_ATTEMPTS) {
        gameStatus = 'lost';
        recordDailyResult(false);
      }

      isAnimating = false;
      flipTimers = [];
      renderBoard();
      saveDailyState();

      if (gameStatus !== 'playing') {
        setTimeout(() => openResultModal(), 420);
      }
    }, MELODY_LEN * 250 + 360);
    flipTimers.push(tEnd);
  }

  /* ========================
     12. Share & Result Dialog
     ======================== */
  function buildShareText() {
    const gt = getGameText(currentLang);
    const score = gameStatus === 'won' ? `${guesses.length}/${MAX_ATTEMPTS}` : `X/${MAX_ATTEMPTS}`;
    const tag = mode === 'daily'
      ? `#${daily.puzzleNum}`
      : `${gt.shareTagPractice} #${practiceCounter}`;
    const rows = evaluations.map(row =>
      row.map(st => st === 'correct' ? '🟩' : st === 'present' ? '🟨' : '⬜').join('')
    );
    const urlLine = location.protocol === 'https:' ? '\nhttps://peterkuo.github.io/ear-wordle/' : '';
    return `🎵 EarWordle ${tag} ${score}\n${rows.join('\n')}${urlLine}`;
  }

  function updateResultContent() {
    const gt = getGameText(currentLang);
    if (gameStatus === 'won') {
      el.resultTitle.textContent = gt.winTitle;
      el.resultSub.textContent = gt.winSub(guesses.length);
      el.replaySolvedText.textContent = gt.replaySolved;
    } else {
      el.resultTitle.textContent = gt.loseTitle;
      el.resultSub.textContent = gt.loseSub;
      el.replaySolvedText.textContent = gt.replayAnswer;
    }

    el.answerStrip.replaceChildren();
    for (const id of targetMelody) {
      const n = NOTE_MAP[id];
      const pill = document.createElement('div');
      pill.className = 'answer-pill';
      pill.textContent = n.label;
      const small = document.createElement('small');
      small.textContent = n.solfege;
      pill.append(small);
      el.answerStrip.append(pill);
    }

    const stats = readStats();
    const rate = stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;
    el.statPlayed.textContent = String(stats.played);
    el.statWinRate.textContent = `${rate}%`;
    el.statStreak.textContent = String(stats.streak);
    el.statMaxStreak.textContent = String(stats.maxStreak);

    el.emojiPreview.textContent = buildShareText();
    el.nativeShareBtn.hidden = typeof navigator.share !== 'function';
  }

  function openResultModal() {
    updateResultContent();
    if (!el.resultDialog.open) {
      el.resultDialog.showModal();
    }
  }

  function copyShareResult() {
    const text = buildShareText();
    const gt = getGameText(currentLang);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(gt.copied))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const gt = getGameText(currentLang);
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      showToast(ok ? gt.copied : gt.copyFail);
    } catch {
      showToast(gt.copyFail);
    }
  }

  async function shareNativeResult() {
    const text = buildShareText();
    try {
      await navigator.share({ text });
    } catch (err) {
      if (err && err.name !== 'AbortError') {
        copyShareResult();
      }
    }
  }

  function startRandomPractice() {
    if (el.resultDialog.open) el.resultDialog.close();
    stopPlayback();
    while (flipTimers.length) clearTimeout(flipTimers.pop());
    isAnimating = false;

    mode = 'practice';
    practiceCounter += 1;

    const currentKey = targetMelody.join('-');
    let next = MELODY_POOL[Math.floor(Math.random() * MELODY_POOL.length)];
    for (let guard = 0; guard < 12 && next.join('-') === currentKey; guard++) {
      next = MELODY_POOL[Math.floor(Math.random() * MELODY_POOL.length)];
    }

    targetMelody = [...next];
    guesses = [];
    evaluations = [];
    currentGuess = [];
    gameStatus = 'playing';

    applyLanguage(currentLang);
    renderBoard();
    showToast(getGameText(currentLang).newPracticeToast);
    setTimeout(() => playTargetMelody(), 260);
  }

  /* ========================
     13. Event Wiring
     ======================== */
  el.version.textContent = typeof RELEASE === 'string' ? RELEASE : 'v001';

  el.language.addEventListener('change', () => {
    const val = el.language.value;
    try {
      if (val === 'auto') localStorage.removeItem(LANG_KEY);
      else localStorage.setItem(LANG_KEY, val);
    } catch { /* ignore */ }
    const next = val === 'auto'
      ? detectLanguage(navigator.languages, navigator.language)
      : val;
    applyLanguage(next);
  });

  el.helpBtn.addEventListener('click', () => {
    if (!el.helpDialog.open) el.helpDialog.showModal();
  });
  el.startPlayBtn.addEventListener('click', () => {
    if (el.helpDialog.open) el.helpDialog.close();
    playTargetMelody();
  });

  el.playTargetBtn.addEventListener('click', playTargetMelody);
  el.openResultBtn.addEventListener('click', openResultModal);
  el.refCBtn.addEventListener('click', () => {
    synth.playNote('C4', 0.85, 0.9);
    flashPianoKey('C4');
  });
  el.deleteBtn.addEventListener('click', handleDelete);
  el.previewBtn.addEventListener('click', previewCurrentInput);
  el.submitBtn.addEventListener('click', handleSubmit);

  el.replaySolvedBtn.addEventListener('click', replayAnswerInModal);
  el.copyShareBtn.addEventListener('click', copyShareResult);
  el.nativeShareBtn.addEventListener('click', shareNativeResult);
  el.randomPracticeBtn.addEventListener('click', startRandomPractice);

  // Close dialogs on backdrop click (native dialog target equals dialog itself)
  [el.resultDialog, el.helpDialog].forEach(dlg => {
    dlg.addEventListener('click', e => {
      if (e.target === dlg) dlg.close();
    });
  });

  window.addEventListener('keydown', e => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (el.resultDialog.open || el.helpDialog.open) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;

    const k = e.key.toLowerCase();
    if (Object.hasOwn(KEY_TO_NOTE, k)) {
      e.preventDefault();
      handleKeyPress(KEY_TO_NOTE[k]);
    } else if (k === 'backspace') {
      e.preventDefault();
      handleDelete();
    } else if (k === 'enter') {
      e.preventDefault();
      handleSubmit();
    } else if (k === ' ') {
      e.preventDefault();
      playTargetMelody();
    }
  });

  /* ========================
     14. Init
     ======================== */
  populateLanguageSelect();
  buildBoard();
  buildPiano();
  loadDailyState();
  applyLanguage(resolveInitialLang());
  renderBoard();

  if (gameStatus !== 'playing') {
    setTimeout(() => openResultModal(), 360);
  }
})();
