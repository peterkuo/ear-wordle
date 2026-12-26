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
  const NOTE_DEGREE = Object.fromEntries(NOTES.map((n, idx) => [n.id, idx]));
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
    ['C5', 'G4', 'E4', 'F4', 'G4'],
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

  // Day 1 is locked to #001 (C4-D4-E4-G4-E4). Days 2-60 step smoothly across 5
  // difficulty tiers (max leap <= 4 scale degrees, minimal adjacent similarity).
  const DAILY_ORDER = [1,34,40,9,11,22,23,54,4,19,50,24,38,25,48,16,52,29,5,0,32,17,2,53,21,51,12,45,8,15,28,39,35,37,49,44,56,33,30,41,10,3,31,43,14,46,42,18,26,55,59,27,58,7,6,47,20,36,13,57];

  const DAILY_MELODY_SET = new Set(MELODY_POOL.map(m => m.join('-')));
  const MAX_ATTEMPTS = 6;
  const MELODY_LEN = 5;
  const NOTE_STEP_MS = 350;
  const FLIP_STEP_MS = 340;
  const SCHEMA_VERSION = 1;
  const CANONICAL_URL = 'https://peterkuo.github.io/ear-wordle/';

  /* ========================
     1b. Safe Storage & Global Error Escape Hatch (R009 compatible)
     ======================== */
  function storageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }

  function storageRemove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  }

  let errorBannerShown = false;
  let errorBannerBound = false;
  function showErrorBanner() {
    if (errorBannerShown) return;
    const banner = document.getElementById('errorBanner');
    if (!banner) return;
    errorBannerShown = true;
    const gt = typeof GAME_TEXT === 'object' && GAME_TEXT[currentLang] ? GAME_TEXT[currentLang] : null;
    const textEl = document.getElementById('errorBannerText');
    const reloadEl = document.getElementById('errorReloadBtn');
    const resetEl = document.getElementById('errorResetBtn');
    if (textEl && gt) textEl.textContent = gt.errorTitle;
    if (reloadEl && gt) reloadEl.textContent = gt.errorReload;
    if (resetEl && gt) resetEl.textContent = gt.errorReset;
    if (!errorBannerBound) {
      errorBannerBound = true;
      if (reloadEl) {
        reloadEl.addEventListener('click', () => {
          window.history.go(0);
        });
      }
      if (resetEl) {
        let resetArmed = false;
        let resetArmTimer = null;
        resetEl.addEventListener('click', () => {
          if (!resetArmed) {
            resetArmed = true;
            const curGt = typeof GAME_TEXT === 'object' && GAME_TEXT[currentLang] ? GAME_TEXT[currentLang] : null;
            if (curGt && curGt.errorResetConfirm) resetEl.textContent = curGt.errorResetConfirm;
            clearTimeout(resetArmTimer);
            resetArmTimer = setTimeout(() => {
              resetArmed = false;
              const gtNow = typeof GAME_TEXT === 'object' && GAME_TEXT[currentLang] ? GAME_TEXT[currentLang] : null;
              if (gtNow && gtNow.errorReset) resetEl.textContent = gtNow.errorReset;
            }, 3500);
            return;
          }
          clearTimeout(resetArmTimer);
          try { storageRemove(LANG_KEY); } catch { /* ignore */ }
          try { storageRemove(DAILY_KEY); } catch { /* ignore */ }
          try { storageRemove(STATS_KEY); } catch { /* ignore */ }
          try { storageRemove(MUTE_TIP_KEY); } catch { /* ignore */ }
          window.history.go(0);
        });
      }
    }
    banner.hidden = false;
  }

  window.addEventListener('error', event => {
    const msg = event && typeof event.message === 'string' ? event.message : '';
    if (msg === 'Script error.' && !event.filename && !event.lineno) return;
    if (msg.includes('ResizeObserver loop')) return;
    showErrorBanner();
  });

  window.addEventListener('unhandledrejection', () => {
    showErrorBanner();
  });

  /* ========================
     2. Game UI Text (all 18 supported languages)
     ======================== */
  const GAME_TEXT = {
    en: {
      pageTitle: 'EarWordle',
      playDaily: 'Listen',
      playPractice: 'Listen (Practice)',
      playing: 'Playing…',
      stopPlaying: 'Stop',
      melodySub: 'C major · 5 notes · Unlimited replays',
      refC: 'Ref',
      refCTitle: 'Play C4 reference pitch',
      openResult: 'Results',
      backDailyShort: 'Daily',
      backToDaily: n => `Back to Daily #${n}`,
      backToDailyToast: n => `Returned to Daily #${n}`,
      del: 'Delete',
      preview: 'Preview',
      submit: 'Submit',
      kbdHint: 'Keys: A–K for C4–C5 · Space Listen · Backspace Delete · Enter Submit · ? Help',
      practiceBadge: 'Practice',
      needFive: 'Play all 5 notes before submitting!',
      noNotesPreview: 'Play some notes first to preview.',
      copied: 'Spoiler-free score copied!',
      copyFail: 'Copy failed — please select the text above.',
      newPracticeToast: 'New random tune ready! Press Listen.',
      audioBlocked: 'Sound unavailable. Check device mute switch and volume.',
      muteTip: 'iPhone / iPad: flip the side Silent switch off and turn up volume.',
      muteTipClose: 'Dismiss mute tip',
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
      shareFail: 'Share cancelled or unavailable — copied text instead.',
      shareApp: 'Share EarWordle',
      shareInvite: 'Can you guess today’s 5-note C major melody by ear? Play EarWordle!',
      linkCopied: 'Link copied!',
      errorTitle: 'Something went wrong. Reload or reset local settings.',
      errorReload: 'Reload',
      errorReset: 'Reset settings',
      errorResetConfirm: 'Tap again to reset'
    },
    'zh-TW': {
      pageTitle: 'EarWordle 聽音猜旋律',
      playDaily: '聆聽今日題目',
      playPractice: '聆聽練習題',
      playing: '播放中…',
      stopPlaying: '停止',
      melodySub: 'C 大調 5 音符・可無限重聽',
      refC: '基準音',
      refCTitle: '播放 C4 基準音',
      openResult: '戰績・練習',
      backDailyShort: '回今日',
      backToDaily: n => `回到今日題目 #${n}`,
      backToDailyToast: n => `已切回今日題目 #${n}`,
      del: '刪除',
      preview: '試聽',
      submit: '送出',
      kbdHint: '鍵盤：A–K 彈奏 C4–C5 ｜ 空白鍵聽題目 ｜ Backspace 刪除 ｜ Enter 送出 ｜ ? 說明',
      practiceBadge: '隨機練習',
      needFive: '請先彈滿 5 個音符再送出！',
      noNotesPreview: '目前還沒有輸入音符喔',
      copied: '已複製不劇透戰績！',
      copyFail: '複製失敗，請手動選取上方文字。',
      newPracticeToast: '已切換隨機新題！按聆聽開始挑戰',
      audioBlocked: '無法播放聲音，請確認裝置未靜音並開啟音量。',
      muteTip: 'iPhone／iPad：若無聲請關閉側邊靜音開關並調高音量。',
      muteTipClose: '關閉靜音提示',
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
      shareFail: '系統分享已取消或不可用。',
      shareApp: '分享 EarWordle',
      shareInvite: '你能用耳朵聽出今天的 5 音符旋律嗎？一起玩 EarWordle！',
      linkCopied: '已複製網址！',
      errorTitle: '發生未預期錯誤，可重新載入或重設本機設定。',
      errorReload: '重新載入',
      errorReset: '重設設定',
      errorResetConfirm: '再按一次確認重設'
    },
    'zh-CN': {
      pageTitle: 'EarWordle 听音猜旋律',
      playDaily: '听今日题目',
      playPractice: '听练习题',
      playing: '播放中…',
      stopPlaying: '停止',
      melodySub: 'C 大调 5 音符・可无限重听',
      refC: '基准音',
      refCTitle: '播放 C4 基准音',
      openResult: '战绩・练习',
      backDailyShort: '回今日',
      backToDaily: n => `回到今日题目 #${n}`,
      backToDailyToast: n => `已切回今日题目 #${n}`,
      del: '删除',
      preview: '试听',
      submit: '提交',
      kbdHint: '键盘：A–K 弹奏 C4–C5 ｜ 空格听题目 ｜ Backspace 删除 ｜ Enter 提交',
      practiceBadge: '随机练习',
      needFive: '请先弹满 5 个音符再提交！',
      noNotesPreview: '目前还没有输入音符',
      copied: '已复制无剧透战绩！',
      copyFail: '复制失败，请手动选取上方文字。',
      newPracticeToast: '已切换随机新题！按听题目开始',
      audioBlocked: '无法播放声音，请确认设备未静音并调高音量。',
      muteTip: 'iPhone／iPad：若无声请关闭侧边静音开关并调高音量。',
      muteTipClose: '关闭静音提示',
      winTitle: '完美听出！',
      winSub: n => `你在第 ${n} 次尝试成功猜出旋律`,
      loseTitle: '差一点！',
      loseSub: '听听正确答案，再挑战下一首随机练习吧。',
      replaySolved: '重播通关旋律',
      replayAnswer: '收听正确答案',
      copyShare: '复制无剧透战绩',
      nativeShare: '分享',
      randomPractice: '随机新题练习',
      statPlayed: '已玩',
      statWinRate: '胜率',
      statStreak: '连胜',
      statBest: '最佳',
      ruleIntro: [['strong', '游戏目标。'], '用耳朵听出每天的 5 音符 C 大调旋律（白键 C4–C5），在 6 次机会内弹对过关。'],
      rule1: [['strong', '1. 先听旋律。'], '点“', ['strong', '听今日题目'], '”可无限重播，也能先按 ', ['strong', 'C4 基准音'], '找准音高。'],
      rule2: [['strong', '2. 弹奏提交。'], '点击下方 8 键电钢琴（或键盘 ', ['strong', 'A–K'], '）输入猜测，点“', ['strong', '提交'], '”查看提示：'],
      ruleGreen: [['strong', '绿色'], '：音高与位置完全正确。'],
      ruleYellow: [['strong', '黄色'], '：旋律中有这个音，但位置不对。'],
      ruleGray: [['strong', '灰色'], '：这段旋律里没有这个音。'],
      ruleTip: [['strong', '小技巧。'], '点击已提交的任意一行可随时重听。请确认设备未开启静音开关并调高音量。'],
      ruleAudioNote: [['strong', '音频与隐私。'], '琴声均在浏览器离线实时合成，零外部音频文件，也不使用静音音频防止休眠。'],
      startPlay: '开始听音挑战',
      shareTagPractice: '练习',
      rowReplayLabel: n => `第 ${n} 次猜测 — 点击重听`,
      shareFail: '系统分享已取消或不可用。',
      shareApp: '分享 EarWordle',
      shareInvite: '你能用耳朵听出今天的 5 音符旋律吗？来玩 EarWordle！',
      linkCopied: '已复制链接！',
      errorTitle: '发生意外错误，可重新加载或重置本地设置。',
      errorReload: '重新加载',
      errorReset: '重置设置',
      errorResetConfirm: '再按一次确认重置'
    },
    ja: {
      pageTitle: 'EarWordle 音当てメロディ',
      playDaily: '聴く',
      playPractice: '練習を聴く',
      playing: '再生中…',
      stopPlaying: '停止',
      melodySub: 'ハ長調・5音・何度でも再生可',
      refC: '基準音',
      refCTitle: '基準音 C4 を再生',
      openResult: '戦績・練習',
      backDailyShort: '今日へ',
      backToDaily: n => `今日の問題 #${n} へ戻る`,
      backToDailyToast: n => `今日の問題 #${n} に戻りました`,
      del: '削除',
      preview: '試聴',
      submit: '決定',
      kbdHint: 'キー：A–K で C4–C5 ｜ Space 再生 ｜ Backspace 削除 ｜ Enter 決定',
      practiceBadge: '練習',
      needFive: '5音すべて入力してから決定してください。',
      noNotesPreview: '先に音をいくつか弾いてください。',
      copied: 'ネタバレなしの結果をコピーしました！',
      copyFail: 'コピーできませんでした。上の文字を選んでコピーしてください。',
      newPracticeToast: '新しい練習問題を用意しました。「聴く」を押してください。',
      audioBlocked: '音が出ません。消音スイッチと音量をご確認ください。',
      muteTip: 'iPhone／iPad：音が出ない時は側面の消音スイッチをオフにして音量を上げてください。',
      muteTipClose: '消音の案内を閉じる',
      winTitle: 'パーフェクト！',
      winSub: n => `${n} / ${MAX_ATTEMPTS} 回で正解しました`,
      loseTitle: 'おしい！',
      loseSub: '正解のメロディを聴いて、次の問題に挑戦しましょう。',
      replaySolved: '正解メロディを再生',
      replayAnswer: '答えのメロディを聴く',
      copyShare: '結果をコピー',
      nativeShare: '共有',
      randomPractice: 'ランダム練習',
      statPlayed: 'プレイ',
      statWinRate: '勝率',
      statStreak: '連勝',
      statBest: '最高',
      ruleIntro: [['strong', '目的。'], 'ハ長調の5音メロディ（白鍵 C4–C5）を聴いて、6回以内に当てましょう。'],
      rule1: [['strong', '1. まず聴く。'], '「', ['strong', '聴く'], '」は何回でも押せます。必要なら ', ['strong', 'C4'], ' で基準音を確認してください。'],
      rule2: [['strong', '2. 弾いて決定。'], '8鍵エレピ（または ', ['strong', 'A–K'], ' キー）で入力し、「', ['strong', '決定'], '」を押します：'],
      ruleGreen: [['strong', '緑'], '：音も位置も正解です。'],
      ruleYellow: [['strong', '黄'], '：メロディに含まれますが位置が違います。'],
      ruleGray: [['strong', '灰'], '：このメロディには含まれません。'],
      ruleTip: [['strong', 'ヒント。'], '決定済みの行をタップすると何度でも聴き直せます。消音モードと音量にご注意ください。'],
      ruleAudioNote: [['strong', '音声とプライバシー。'], '音はブラウザ内でオフライン合成されます。外部音源や無音再生による維持は行いません。'],
      startPlay: '聴音スタート',
      shareTagPractice: '練習',
      rowReplayLabel: n => `${n}行目を再生`,
      shareFail: '共有がキャンセルまたは利用できません。',
      shareApp: 'EarWordle を共有',
      shareInvite: '今日の5音メロディ、耳だけで当てられる？EarWordle に挑戦！',
      linkCopied: 'リンクをコピーしました！',
      errorTitle: '問題が発生しました。再読み込みか設定リセットをお試しください。',
      errorReload: '再読み込み',
      errorReset: '設定をリセット',
      errorResetConfirm: 'もう一度押してリセット'
    },
    ko: {
      pageTitle: 'EarWordle 멜로디 퀴즈',
      playDaily: '듣기',
      playPractice: '연습 듣기',
      playing: '재생 중…',
      stopPlaying: '정지',
      melodySub: '다장조 · 5음 · 무한 다시 듣기',
      refC: '기준음',
      refCTitle: 'C4 기준음 재생',
      openResult: '전적・연습',
      backDailyShort: '오늘 문제',
      backToDaily: n => `오늘의 문제 #${n}로 돌아가기`,
      backToDailyToast: n => `오늘의 문제 #${n}로 돌아왔습니다`,
      del: '삭제',
      preview: '미리듣기',
      submit: '제출',
      kbdHint: '키: A–K(C4–C5) · Space 듣기 · Backspace 삭제 · Enter 제출',
      practiceBadge: '연습',
      needFive: '5개 음을 모두 입력한 뒤 제출하세요!',
      noNotesPreview: '먼저 음을 입력해 주세요.',
      copied: '스포일러 없는 결과를 복사했습니다!',
      copyFail: '복사에 실패했습니다. 위 텍스트를 직접 선택하세요.',
      newPracticeToast: '새 랜덤 문제가 준비됐어요! 듣기를 눌러 주세요.',
      audioBlocked: '소리를 재생할 수 없습니다. 무음 스위치와 음량을 확인하세요.',
      muteTip: 'iPhone/iPad: 소리가 안 나면 측면 무음 스위치를 끄고 음량을 높이세요.',
      muteTipClose: '무음 안내 닫기',
      winTitle: '완벽합니다!',
      winSub: n => `${n} / ${MAX_ATTEMPTS}번 만에 맞혔습니다`,
      loseTitle: '아쉬워요!',
      loseSub: '정답 멜로디를 들어 보고 새 문제에 도전해 보세요.',
      replaySolved: '정답 멜로디 다시 듣기',
      replayAnswer: '정답 멜로디 듣기',
      copyShare: '결과 복사',
      nativeShare: '공유',
      randomPractice: '랜덤 연습',
      statPlayed: '플레이',
      statWinRate: '승률',
      statStreak: '연승',
      statBest: '최고',
      ruleIntro: [['strong', '목표.'], ' 5음 다장조 멜로디(흰건반 C4–C5)를 듣고 6번 안에 맞히세요.'],
      rule1: [['strong', '1. 먼저 듣기.'], ' ', ['strong', '듣기'], '는 제한 없이 누를 수 있으며, 필요하면 ', ['strong', 'C4'], ' 기준음을 활용하세요.'],
      rule2: [['strong', '2. 연주 후 제출.'], ' 8건반 전자피아노(또는 ', ['strong', 'A–K'], ' 키)로 입력하고 ', ['strong', '제출'], '을 누르세요:'],
      ruleGreen: [['strong', '초록'], ': 음과 위치가 모두 맞음.'],
      ruleYellow: [['strong', '노랑'], ': 음은 있지만 위치가 다름.'],
      ruleGray: [['strong', '회색'], ': 멜로디에 없는 음.'],
      ruleTip: [['strong', '팁.'], ' 제출한 줄을 탭하면 다시 들을 수 있습니다. 무음 상태와 음량을 확인하세요.'],
      ruleAudioNote: [['strong', '오디오 및 개인정보.'], ' 모든 피아노 소리는 브라우저에서 오프라인 합성되며 외부 음원이나 무음 유지 오디오를 쓰지 않습니다.'],
      startPlay: '듣기 시작',
      shareTagPractice: '연습',
      rowReplayLabel: n => `${n}번째 줄 다시 듣기`,
      shareFail: '공유가 취소되었거나 사용할 수 없습니다.',
      shareApp: 'EarWordle 공유',
      shareInvite: '오늘의 5음 멜로디를 귀로 맞혀 보세요! EarWordle',
      linkCopied: '링크를 복사했습니다!',
      errorTitle: '오류가 발생했습니다. 새로고침하거나 설정을 초기화하세요.',
      errorReload: '새로고침',
      errorReset: '설정 초기화',
      errorResetConfirm: '한 번 더 눌러 초기화'
    },
    es: {
      pageTitle: 'EarWordle Melodía',
      playDaily: 'Escuchar',
      playPractice: 'Escuchar',
      playing: 'Sonando…',
      stopPlaying: 'Detener',
      melodySub: 'Do mayor · 5 notas · Repeticiones ilimitadas',
      refC: 'Ref',
      refCTitle: 'Reproducir nota de referencia C4',
      openResult: 'Resumen',
      backDailyShort: 'Hoy',
      backToDaily: n => `Volver al reto #${n}`,
      backToDailyToast: n => `Volviste al reto #${n}`,
      del: 'Borrar',
      preview: 'Oír',
      submit: 'Enviar',
      kbdHint: 'Teclas: A–K para C4–C5 · Espacio Escuchar · Retroceso Borrar · Enter Enviar',
      practiceBadge: 'Práctica',
      needFive: '¡Toca las 5 notas antes de enviar!',
      noNotesPreview: 'Toca algunas notas primero para oírlas.',
      copied: '¡Resultado sin spoilers copiado!',
      copyFail: 'No se pudo copiar. Selecciona el texto de arriba.',
      newPracticeToast: '¡Nueva melodía lista! Pulsa Escuchar.',
      audioBlocked: 'Audio no disponible. Revisa el modo silencio y el volumen.',
      muteTip: 'iPhone / iPad: desactiva el interruptor lateral de silencio y sube el volumen.',
      muteTipClose: 'Ocultar aviso de silencio',
      winTitle: '¡Oído perfecto!',
      winSub: n => `Resuelto en ${n} / ${MAX_ATTEMPTS} intentos`,
      loseTitle: '¡Casi!',
      loseSub: 'Escucha la respuesta y prueba otra melodía.',
      replaySolved: 'Repetir melodía ganadora',
      replayAnswer: 'Escuchar la respuesta',
      copyShare: 'Copiar resultado',
      nativeShare: 'Compartir',
      randomPractice: 'Práctica aleatoria',
      statPlayed: 'Jugadas',
      statWinRate: '% Victorias',
      statStreak: 'Racha',
      statBest: 'Mejor',
      ruleIntro: [['strong', 'Objetivo.'], ' Escucha la melodía de 5 notas en Do mayor (teclas blancas C4–C5) y adivínala en 6 intentos.'],
      rule1: [['strong', '1. Escucha primero.'], ' Pulsa ', ['strong', 'Escuchar'], ' cuantas veces quieras. Usa ', ['strong', 'C4'], ' como referencia si lo necesitas.'],
      rule2: [['strong', '2. Toca y envía.'], ' Usa el piano de 8 teclas (o las teclas ', ['strong', 'A–K'], ') y pulsa ', ['strong', 'Enviar'], ':'],
      ruleGreen: [['strong', 'Verde'], ': nota correcta en el lugar exacto.'],
      ruleYellow: [['strong', 'Amarillo'], ': la nota está en la melodía, en otro lugar.'],
      ruleGray: [['strong', 'Gris'], ': la nota no está en la melodía.'],
      ruleTip: [['strong', 'Consejo.'], ' Toca cualquier fila enviada para volver a oírla. Revisa que el dispositivo no esté en silencio.'],
      ruleAudioNote: [['strong', 'Privacidad de audio.'], ' Todo el sonido se sintetiza sin conexión en tu navegador, sin archivos externos ni audio silencioso de relleno.'],
      startPlay: 'Empezar a escuchar',
      shareTagPractice: 'Práctica',
      rowReplayLabel: n => `Fila ${n} — toca para repetir`,
      shareFail: 'Compartir cancelado o no disponible.',
      shareApp: 'Compartir EarWordle',
      shareInvite: '¿Puedes adivinar de oído la melodía de 5 notas de hoy? ¡Juega EarWordle!',
      linkCopied: '¡Enlace copiado!',
      errorTitle: 'Algo salió mal. Recarga o restablece los ajustes locales.',
      errorReload: 'Recargar',
      errorReset: 'Restablecer',
      errorResetConfirm: 'Pulsa de nuevo para confirmar'
    },
    pt: {
      pageTitle: 'EarWordle Melodia',
      playDaily: 'Ouvir',
      playPractice: 'Ouvir',
      playing: 'Tocando…',
      stopPlaying: 'Parar',
      melodySub: 'Dó maior · 5 notas · Repetições ilimitadas',
      refC: 'Ref',
      refCTitle: 'Tocar nota de referência C4',
      openResult: 'Resumo',
      backDailyShort: 'Hoje',
      backToDaily: n => `Voltar ao desafio #${n}`,
      backToDailyToast: n => `Voltou ao desafio #${n}`,
      del: 'Apagar',
      preview: 'Testar',
      submit: 'Enviar',
      kbdHint: 'Teclas: A–K para C4–C5 · Espaço Ouvir · Backspace Apagar · Enter Enviar',
      practiceBadge: 'Treino',
      needFive: 'Toque as 5 notas antes de enviar!',
      noNotesPreview: 'Toque algumas notas primeiro para ouvir.',
      copied: 'Resultado sem spoilers copiado!',
      copyFail: 'Falha ao copiar. Selecione o texto acima.',
      newPracticeToast: 'Nova melodia pronta! Toque em Ouvir.',
      audioBlocked: 'Som indisponível. Verifique o modo silencioso e o volume.',
      muteTip: 'iPhone / iPad: desligue a chave lateral de silêncio e aumente o volume.',
      muteTipClose: 'Fechar aviso de silêncio',
      winTitle: 'Ouvido perfeito!',
      winSub: n => `Acertou em ${n} / ${MAX_ATTEMPTS} tentativas`,
      loseTitle: 'Quase lá!',
      loseSub: 'Ouça a resposta e tente outra melodia.',
      replaySolved: 'Ouvir melodia vencedora',
      replayAnswer: 'Ouvir a resposta',
      copyShare: 'Copiar resultado',
      nativeShare: 'Compartilhar',
      randomPractice: 'Treino aleatório',
      statPlayed: 'Jogadas',
      statWinRate: '% Vitórias',
      statStreak: 'Sequência',
      statBest: 'Recorde',
      ruleIntro: [['strong', 'Objetivo.'], ' Ouça a melodia de 5 notas em Dó maior (teclas brancas C4–C5) e descubra em 6 tentativas.'],
      rule1: [['strong', '1. Ouça primeiro.'], ' Toque em ', ['strong', 'Ouvir'], ' quantas vezes quiser. Use ', ['strong', 'C4'], ' como nota de referência.'],
      rule2: [['strong', '2. Toque e envie.'], ' Use o piano de 8 teclas (ou teclas ', ['strong', 'A–K'], ') e pressione ', ['strong', 'Enviar'], ':'],
      ruleGreen: [['strong', 'Verde'], ': nota certa no lugar exato.'],
      ruleYellow: [['strong', 'Amarelo'], ': nota presente na melodia, mas em outro lugar.'],
      ruleGray: [['strong', 'Cinza'], ': nota ausente da melodia.'],
      ruleTip: [['strong', 'Dica.'], ' Toque em qualquer linha enviada para ouvir novamente. Confira se o aparelho não está no silencioso.'],
      ruleAudioNote: [['strong', 'Privacidade de áudio.'], ' Todo o som é sintetizado offline no navegador, sem arquivos externos nem áudio silencioso para manter ativo.'],
      startPlay: 'Começar a ouvir',
      shareTagPractice: 'Treino',
      rowReplayLabel: n => `Linha ${n} — toque para ouvir`,
      shareFail: 'Compartilhamento cancelado ou indisponível.',
      shareApp: 'Compartilhar EarWordle',
      shareInvite: 'Consegue adivinhar de ouvido a melodia de 5 notas de hoje? Jogue EarWordle!',
      linkCopied: 'Link copiado!',
      errorTitle: 'Algo deu errado. Recarregue ou redefina os ajustes locais.',
      errorReload: 'Recarregar',
      errorReset: 'Redefinir',
      errorResetConfirm: 'Toque novamente para redefinir'
    },
    fr: {
      pageTitle: 'EarWordle Mélodie',
      playDaily: 'Écouter',
      playPractice: 'Écouter',
      playing: 'Lecture…',
      stopPlaying: 'Arrêter',
      melodySub: 'Do majeur · 5 notes · Écoutes illimitées',
      refC: 'Réf',
      refCTitle: 'Jouer la note de référence C4',
      openResult: 'Bilan',
      backDailyShort: 'Du jour',
      backToDaily: n => `Retour au défi #${n}`,
      backToDailyToast: n => `Retour au défi #${n}`,
      del: 'Effacer',
      preview: 'Tester',
      submit: 'Valider',
      kbdHint: 'Touches : A–K pour C4–C5 · Espace Écouter · Retour Effacer · Entrée Valider',
      practiceBadge: 'Essai',
      needFive: 'Jouez les 5 notes avant de valider !',
      noNotesPreview: 'Jouez d’abord quelques notes.',
      copied: 'Résultat sans spoiler copié !',
      copyFail: 'Échec de copie. Sélectionnez le texte ci-dessus.',
      newPracticeToast: 'Nouvelle mélodie prête ! Appuyez sur Écouter.',
      audioBlocked: 'Son indisponible. Vérifiez le mode silencieux et le volume.',
      muteTip: 'iPhone / iPad : désactivez le bouton latéral Silence et montez le volume.',
      muteTipClose: 'Fermer l’avis silence',
      winTitle: 'Oreille parfaite !',
      winSub: n => `Trouvé en ${n} / ${MAX_ATTEMPTS} essais`,
      loseTitle: 'Presque !',
      loseSub: 'Écoutez la réponse puis essayez un autre air.',
      replaySolved: 'Réécouter la mélodie',
      replayAnswer: 'Écouter la réponse',
      copyShare: 'Copier le résultat',
      nativeShare: 'Partager',
      randomPractice: 'Mélodie aléatoire',
      statPlayed: 'Parties',
      statWinRate: '% Réussite',
      statStreak: 'Série',
      statBest: 'Record',
      ruleIntro: [['strong', 'But.'], ' Écoutez la mélodie de 5 notes en Do majeur (touches blanches C4–C5) et trouvez-la en 6 essais.'],
      rule1: [['strong', '1. Écoutez d’abord.'], ' Touchez ', ['strong', 'Écouter'], ' autant que vous voulez. Servez-vous de ', ['strong', 'C4'], ' comme repère.'],
      rule2: [['strong', '2. Jouez et validez.'], ' Utilisez le piano à 8 touches (ou ', ['strong', 'A–K'], ') puis appuyez sur ', ['strong', 'Valider'], ' :'],
      ruleGreen: [['strong', 'Vert'], ' : bonne note au bon endroit.'],
      ruleYellow: [['strong', 'Jaune'], ' : note présente, mais mal placée.'],
      ruleGray: [['strong', 'Gris'], ' : note absente de la mélodie.'],
      ruleTip: [['strong', 'Astuce.'], ' Touchez une ligne validée pour la réécouter. Vérifiez que le mode silencieux est désactivé.'],
      ruleAudioNote: [['strong', 'Confidentialité audio.'], ' Les sons sont synthétisés hors ligne dans le navigateur, sans fichier externe ni audio muet de maintien.'],
      startPlay: 'Commencer l’écoute',
      shareTagPractice: 'Essai',
      rowReplayLabel: n => `Ligne ${n} — toucher pour réécouter`,
      shareFail: 'Partage annulé ou indisponible.',
      shareApp: 'Partager EarWordle',
      shareInvite: 'Saurez-vous deviner à l’oreille la mélodie de 5 notes du jour ? Jouez à EarWordle !',
      linkCopied: 'Lien copié !',
      errorTitle: 'Une erreur s’est produite. Rechargez ou réinitialisez les réglages.',
      errorReload: 'Recharger',
      errorReset: 'Réinitialiser',
      errorResetConfirm: 'Appuyez encore pour confirmer'
    },
    de: {
      pageTitle: 'EarWordle Melodie',
      playDaily: 'Anhören',
      playPractice: 'Anhören',
      playing: 'Läuft…',
      stopPlaying: 'Stopp',
      melodySub: 'C-Dur · 5 Töne · Unbegrenzt anhören',
      refC: 'Ref',
      refCTitle: 'Referenzton C4 abspielen',
      openResult: 'Bilanz',
      backDailyShort: 'Heute',
      backToDaily: n => `Zurück zu #${n}`,
      backToDailyToast: n => `Zurück zu Tagesrätsel #${n}`,
      del: 'Löschen',
      preview: 'Testen',
      submit: 'Prüfen',
      kbdHint: 'Tasten: A–K für C4–C5 · Leertaste Anhören · Backspace Löschen · Enter Prüfen',
      practiceBadge: 'Übung',
      needFive: 'Bitte alle 5 Töne vor dem Prüfen spielen!',
      noNotesPreview: 'Spiele zuerst einige Töne.',
      copied: 'Spoilerfreies Ergebnis kopiert!',
      copyFail: 'Kopieren fehlgeschlagen. Bitte Text oben markieren.',
      newPracticeToast: 'Neue Übungsmelodie bereit! Drücke Anhören.',
      audioBlocked: 'Kein Ton verfügbar. Stummschalter und Lautstärke prüfen.',
      muteTip: 'iPhone / iPad: Seitlichen Stummschalter ausschalten und Lautstärke erhöhen.',
      muteTipClose: 'Stumm-Hinweis schließen',
      winTitle: 'Perfektes Gehör!',
      winSub: n => `In ${n} / ${MAX_ATTEMPTS} Versuchen gelöst`,
      loseTitle: 'Knapp vorbei!',
      loseSub: 'Höre die Lösung an und probiere eine neue Melodie.',
      replaySolved: 'Gelöste Melodie abspielen',
      replayAnswer: 'Lösung anhören',
      copyShare: 'Ergebnis kopieren',
      nativeShare: 'Teilen',
      randomPractice: 'Zufällige Übung',
      statPlayed: 'Gespielt',
      statWinRate: 'Quote',
      statStreak: 'Serie',
      statBest: 'Beste',
      ruleIntro: [['strong', 'Ziel.'], ' Höre die 5-Ton-Melodie in C-Dur (weiße Tasten C4–C5) und errate sie in 6 Versuchen.'],
      rule1: [['strong', '1. Zuerst hören.'], ' Tippe beliebig oft auf ', ['strong', 'Anhören'], '. Nutze ', ['strong', 'C4'], ' als Referenzton.'],
      rule2: [['strong', '2. Spielen & prüfen.'], ' Nutze das 8-Tasten-Piano (oder ', ['strong', 'A–K'], ') und tippe auf ', ['strong', 'Prüfen'], ':'],
      ruleGreen: [['strong', 'Grün'], ': richtiger Ton an der exakten Stelle.'],
      ruleYellow: [['strong', 'Gelb'], ': Ton kommt vor, aber an anderer Stelle.'],
      ruleGray: [['strong', 'Grau'], ': Ton kommt nicht vor.'],
      ruleTip: [['strong', 'Tipp.'], ' Tippe auf eine geprüfte Zeile zum erneuten Anhören. Prüfe Stummschalter und Lautstärke.'],
      ruleAudioNote: [['strong', 'Audio-Datenschutz.'], ' Alle Klänge werden offline im Browser erzeugt – ohne externe Audiodateien oder stummes Wachhalten.'],
      startPlay: 'Jetzt anhören',
      shareTagPractice: 'Übung',
      rowReplayLabel: n => `Zeile ${n} — erneut abspielen`,
      shareFail: 'Teilen abgebrochen oder nicht verfügbar.',
      shareApp: 'EarWordle teilen',
      shareInvite: 'Errätst du die heutige 5-Ton-Melodie nach Gehör? Spiele EarWordle!',
      linkCopied: 'Link kopiert!',
      errorTitle: 'Etwas ist schiefgelaufen. Neu laden oder Einstellungen zurücksetzen.',
      errorReload: 'Neu laden',
      errorReset: 'Zurücksetzen',
      errorResetConfirm: 'Erneut tippen zum Bestätigen'
    },
    it: {
      pageTitle: 'EarWordle Melodia',
      playDaily: 'Ascolta',
      playPractice: 'Ascolta',
      playing: 'In corso…',
      stopPlaying: 'Ferma',
      melodySub: 'Do maggiore · 5 note · Ascolti illimitati',
      refC: 'Rif',
      refCTitle: 'Riproduci nota di riferimento C4',
      openResult: 'Riepilogo',
      backDailyShort: 'Oggi',
      backToDaily: n => `Torna alla sfida #${n}`,
      backToDailyToast: n => `Tornato alla sfida #${n}`,
      del: 'Cancella',
      preview: 'Prova',
      submit: 'Invia',
      kbdHint: 'Tasti: A–K per C4–C5 · Spazio Ascolta · Backspace Cancella · Invio Invia',
      practiceBadge: 'Pratica',
      needFive: 'Suona tutte le 5 note prima di inviare!',
      noNotesPreview: 'Suona prima qualche nota.',
      copied: 'Risultato senza spoiler copiato!',
      copyFail: 'Copia non riuscita. Seleziona il testo qui sopra.',
      newPracticeToast: 'Nuova melodia pronta! Premi Ascolta.',
      audioBlocked: 'Audio non disponibile. Controlla modalità silenziosa e volume.',
      muteTip: 'iPhone / iPad: disattiva il tasto laterale silenzioso e alza il volume.',
      muteTipClose: 'Chiudi avviso silenzioso',
      winTitle: 'Orecchio perfetto!',
      winSub: n => `Indovinato in ${n} / ${MAX_ATTEMPTS} tentativi`,
      loseTitle: 'Quasi!',
      loseSub: 'Ascolta la soluzione e prova un’altra melodia.',
      replaySolved: 'Riascolta la melodia',
      replayAnswer: 'Ascolta la risposta',
      copyShare: 'Copia risultato',
      nativeShare: 'Condividi',
      randomPractice: 'Pratica casuale',
      statPlayed: 'Giocate',
      statWinRate: '% Vittorie',
      statStreak: 'Serie',
      statBest: 'Record',
      ruleIntro: [['strong', 'Obiettivo.'], ' Ascolta la melodia di 5 note in Do maggiore (tasti bianchi C4–C5) e indovinala in 6 tentativi.'],
      rule1: [['strong', '1. Ascolta prima.'], ' Tocca ', ['strong', 'Ascolta'], ' quante volte vuoi. Usa ', ['strong', 'C4'], ' come nota di riferimento.'],
      rule2: [['strong', '2. Suona e invia.'], ' Usa il piano a 8 tasti (o ', ['strong', 'A–K'], ') poi premi ', ['strong', 'Invia'], ':'],
      ruleGreen: [['strong', 'Verde'], ': nota giusta nel posto esatto.'],
      ruleYellow: [['strong', 'Giallo'], ': nota presente, ma nel posto sbagliato.'],
      ruleGray: [['strong', 'Grigio'], ': nota assente dalla melodia.'],
      ruleTip: [['strong', 'Suggerimento.'], ' Tocca una riga inviata per riascoltarla. Controlla silenzioso e volume.'],
      ruleAudioNote: [['strong', 'Privacy audio.'], ' I suoni sono sintetizzati offline nel browser, senza file esterni né audio silenzioso di mantenimento.'],
      startPlay: 'Inizia ad ascoltare',
      shareTagPractice: 'Pratica',
      rowReplayLabel: n => `Riga ${n} — tocca per riascoltare`,
      shareFail: 'Condivisione annullata o non disponibile.',
      shareApp: 'Condividi EarWordle',
      shareInvite: 'Riesci a indovinare a orecchio la melodia di 5 note di oggi? Gioca a EarWordle!',
      linkCopied: 'Link copiato!',
      errorTitle: 'Qualcosa è andato storto. Ricarica o reimposta le impostazioni.',
      errorReload: 'Ricarica',
      errorReset: 'Reimposta',
      errorResetConfirm: 'Tocca di nuovo per confermare'
    },
    ru: {
      pageTitle: 'EarWordle Угадай мелодию',
      playDaily: 'Слушать',
      playPractice: 'Слушать',
      playing: 'Играет…',
      stopPlaying: 'Стоп',
      melodySub: 'До мажор · 5 нот · Без лимита повторов',
      refC: 'Тон',
      refCTitle: 'Сыграть опорную ноту C4',
      openResult: 'Итоги',
      backDailyShort: 'Сегодня',
      backToDaily: n => `К загадке дня #${n}`,
      backToDailyToast: n => `Возврат к загадке #${n}`,
      del: 'Стереть',
      preview: 'Проба',
      submit: 'Готово',
      kbdHint: 'Клавиши: A–K для C4–C5 · Пробел Слушать · Backspace Стереть · Enter Готово',
      practiceBadge: 'Тренир.',
      needFive: 'Сыграйте все 5 нот перед отправкой!',
      noNotesPreview: 'Сначала сыграйте несколько нот.',
      copied: 'Результат без спойлеров скопирован!',
      copyFail: 'Не удалось скопировать. Выделите текст выше.',
      newPracticeToast: 'Новая мелодия готова! Нажмите «Слушать».',
      audioBlocked: 'Нет звука. Проверьте беззвучный режим и громкость.',
      muteTip: 'iPhone / iPad: выключите боковой переключатель звука и прибавьте громкость.',
      muteTipClose: 'Скрыть подсказку о звуке',
      winTitle: 'Точно в ноты!',
      winSub: n => `Угадано за ${n} / ${MAX_ATTEMPTS} попыток`,
      loseTitle: 'Почти!',
      loseSub: 'Послушайте ответ и попробуйте другую мелодию.',
      replaySolved: 'Повторить мелодию',
      replayAnswer: 'Послушать ответ',
      copyShare: 'Копировать итог',
      nativeShare: 'Поделиться',
      randomPractice: 'Случайная мелодия',
      statPlayed: 'Игр',
      statWinRate: '% Побед',
      statStreak: 'Серия',
      statBest: 'Рекорд',
      ruleIntro: [['strong', 'Цель.'], ' Прослушайте мелодию из 5 нот до мажора (белые клавиши C4–C5) и угадайте её за 6 попыток.'],
      rule1: [['strong', '1. Сначала слушайте.'], ' Нажимайте ', ['strong', 'Слушать'], ' сколько угодно. Нота ', ['strong', 'C4'], ' служит ориентиром.'],
      rule2: [['strong', '2. Сыграйте и отправьте.'], ' Используйте 8 клавиш пианино (или ', ['strong', 'A–K'], ') и нажмите ', ['strong', 'Готово'], ':'],
      ruleGreen: [['strong', 'Зелёный'], ': верная нота на своём месте.'],
      ruleYellow: [['strong', 'Жёлтый'], ': нота есть, но на другом месте.'],
      ruleGray: [['strong', 'Серый'], ': этой ноты нет в мелодии.'],
      ruleTip: [['strong', 'Совет.'], ' Нажмите на любую отправленную строку, чтобы переслушать её. Проверьте громкость.'],
      ruleAudioNote: [['strong', 'Приватность звука.'], ' Звук синтезируется офлайн в браузере без внешних файлов и бесшумного удержания.'],
      startPlay: 'Начать прослушивание',
      shareTagPractice: 'Тренировка',
      rowReplayLabel: n => `Строка ${n} — нажать для повтора`,
      shareFail: 'Поделиться отменено или недоступно.',
      shareApp: 'Поделиться EarWordle',
      shareInvite: 'Сможете угадать сегодняшнюю мелодию из 5 нот на слух? Сыграйте в EarWordle!',
      linkCopied: 'Ссылка скопирована!',
      errorTitle: 'Произошла ошибка. Перезагрузите или сбросьте настройки.',
      errorReload: 'Обновить',
      errorReset: 'Сбросить',
      errorResetConfirm: 'Нажмите ещё раз для сброса'
    },
    tr: {
      pageTitle: 'EarWordle Melodi',
      playDaily: 'Dinle',
      playPractice: 'Dinle',
      playing: 'Çalıyor…',
      stopPlaying: 'Durdur',
      melodySub: 'Do majör · 5 nota · Sınırsız tekrar',
      refC: 'Ref',
      refCTitle: 'C4 referans notasını çal',
      openResult: 'Sonuç',
      backDailyShort: 'Günlük',
      backToDaily: n => `Günlük #${n} bulmacasına dön`,
      backToDailyToast: n => `Günlük #${n} bulmacasına dönüldü`,
      del: 'Sil',
      preview: 'Dene',
      submit: 'Gönder',
      kbdHint: 'Tuşlar: C4–C5 için A–K · Boşluk Dinle · Backspace Sil · Enter Gönder',
      practiceBadge: 'Alıştırma',
      needFive: 'Göndermeden önce 5 notayı da çal!',
      noNotesPreview: 'Önizlemek için önce birkaç nota çal.',
      copied: 'Sürpriz bozmayan skor kopyalandı!',
      copyFail: 'Kopyalanamadı. Yukarıdaki metni seçin.',
      newPracticeToast: 'Yeni melodi hazır! Dinle tuşuna basın.',
      audioBlocked: 'Ses yok. Sessiz anahtarını ve ses düzeyini kontrol edin.',
      muteTip: 'iPhone / iPad: yan sessiz anahtarını kapatıp sesi açın.',
      muteTipClose: 'Sessiz uyarısını kapat',
      winTitle: 'Harika kulak!',
      winSub: n => `${n} / ${MAX_ATTEMPTS} denemede bildin`,
      loseTitle: 'Çok yaklaştın!',
      loseSub: 'Doğru cevabı dinle ve yeni bir melodi dene.',
      replaySolved: 'Çözülen melodiyi çal',
      replayAnswer: 'Doğru cevabı dinle',
      copyShare: 'Sonucu kopyala',
      nativeShare: 'Paylaş',
      randomPractice: 'Rastgele alıştırma',
      statPlayed: 'Oynanan',
      statWinRate: '% Başarı',
      statStreak: 'Seri',
      statBest: 'En iyi',
      ruleIntro: [['strong', 'Amaç.'], ' 5 notalık Do majör melodiyi (beyaz tuşlar C4–C5) dinle ve 6 denemede bul.'],
      rule1: [['strong', '1. Önce dinle.'], ' ', ['strong', 'Dinle'], ' tuşuna istediğin kadar bas. Gerekirse ', ['strong', 'C4'], ' referans sesini kullan.'],
      rule2: [['strong', '2. Çal ve gönder.'], ' 8 tuşlu piyanoyu (veya ', ['strong', 'A–K'], ') kullanıp ', ['strong', 'Gönder'], 'e bas:'],
      ruleGreen: [['strong', 'Yeşil'], ': doğru nota, doğru yer.'],
      ruleYellow: [['strong', 'Sarı'], ': nota var ama yeri yanlış.'],
      ruleGray: [['strong', 'Gri'], ': nota melodide yok.'],
      ruleTip: [['strong', 'İpucu.'], ' Tekrar dinlemek için gönderilmiş satıra dokun. Sessiz modun kapalı olduğundan emin ol.'],
      ruleAudioNote: [['strong', 'Ses gizliliği.'], ' Tüm sesler tarayıcıda çevrimdışı üretilir; harici ses dosyası veya sessiz koruma sesi yoktur.'],
      startPlay: 'Dinlemeye başla',
      shareTagPractice: 'Alıştırma',
      rowReplayLabel: n => `${n}. satır — tekrar dinle`,
      shareFail: 'Paylaşım iptal edildi veya kullanılamıyor.',
      shareApp: 'EarWordle’ı paylaş',
      shareInvite: 'Bugünün 5 notalık melodisini kulaktan bulabilir misin? EarWordle oyna!',
      linkCopied: 'Bağlantı kopyalandı!',
      errorTitle: 'Bir sorun oluştu. Yeniden yükleyin veya ayarları sıfırlayın.',
      errorReload: 'Yeniden yükle',
      errorReset: 'Ayarları sıfırla',
      errorResetConfirm: 'Sıfırlamak için tekrar dokun'
    },
    ar: {
      pageTitle: 'EarWordle خمن اللحن',
      playDaily: 'استمع',
      playPractice: 'استمع',
      playing: 'جارٍ التشغيل…',
      stopPlaying: 'إيقاف',
      melodySub: 'سلم دو الكبير · 5 نغمات · إعادة بلا حدود',
      refC: 'مرجع',
      refCTitle: 'تشغيل نغمة C4 المرجعية',
      openResult: 'النتائج',
      backDailyShort: 'اليومي',
      backToDaily: n => `العودة إلى لحن اليوم #${n}`,
      backToDailyToast: n => `تم الرجوع إلى لحن اليوم #${n}`,
      del: 'حذف',
      preview: 'معاينة',
      submit: 'إرسال',
      kbdHint: 'المفاتيح: A–K للنغمات C4–C5 · مسافة استمع · Backspace حذف · Enter إرسال',
      practiceBadge: 'تدريب',
      needFive: 'اعزف النغمات الخمس كلها قبل الإرسال!',
      noNotesPreview: 'اعزف بعض النغمات أولًا للمعاينة.',
      copied: 'تم نسخ النتيجة بدون حرق!',
      copyFail: 'فشل النسخ. يرجى تحديد النص أعلاه.',
      newPracticeToast: 'لحن عشوائي جديد جاهز! اضغط استمع.',
      audioBlocked: 'الصوت غير متاح. تحقّق من مفتاح الصامت ومستوى الصوت.',
      muteTip: 'iPhone / iPad: أوقف زر الصامت الجانبي وارفع مستوى الصوت.',
      muteTipClose: 'إخفاء تنبيه الصامت',
      winTitle: 'أذن موسيقية رائعة!',
      winSub: n => `تم الحل في ${n} / ${MAX_ATTEMPTS} محاولات`,
      loseTitle: 'اقتربت جدًا!',
      loseSub: 'استمع إلى الإجابة وجرّب لحنًا آخر.',
      replaySolved: 'إعادة اللحن الصحيح',
      replayAnswer: 'الاستماع إلى الإجابة',
      copyShare: 'نسخ النتيجة',
      nativeShare: 'مشاركة',
      randomPractice: 'تدريب عشوائي',
      statPlayed: 'لُعبت',
      statWinRate: '% الفوز',
      statStreak: 'التتابع',
      statBest: 'الأفضل',
      ruleIntro: [['strong', 'الهدف.'], ' استمع إلى لحن من 5 نغمات في سلم دو الكبير (المفاتيح البيضاء C4–C5) وخمّنه في 6 محاولات.'],
      rule1: [['strong', '1. استمع أولًا.'], ' اضغط ', ['strong', 'استمع'], ' بلا حدود، واستخدم ', ['strong', 'C4'], ' كنغمة مرجعية.'],
      rule2: [['strong', '2. اعزف وأرسل.'], ' استخدم مفاتيح البيانو الثمانية (أو ', ['strong', 'A–K'], ') ثم اضغط ', ['strong', 'إرسال'], ':'],
      ruleGreen: [['strong', 'أخضر'], ': النغمة صحيحة وفي مكانها.'],
      ruleYellow: [['strong', 'أصفر'], ': النغمة موجودة ولكن في موضع مختلف.'],
      ruleGray: [['strong', 'رمادي'], ': النغمة ليست في اللحن.'],
      ruleTip: [['strong', 'تلميح.'], ' اضغط أي صف مرسل لإعادة الاستماع إليه. تأكد أن الجهاز غير صامت.'],
      ruleAudioNote: [['strong', 'خصوصية الصوت.'], ' تُولَّد جميع الأصوات دون اتصال داخل المتصفح دون ملفات خارجية أو صوت صامت لإبقاء التشغيل.'],
      startPlay: 'ابدأ الاستماع',
      shareTagPractice: 'تدريب',
      rowReplayLabel: n => `الصف ${n} — اضغط لإعادة الاستماع`,
      shareFail: 'تم إلغاء المشاركة أو أنها غير متاحة.',
      shareApp: 'مشاركة EarWordle',
      shareInvite: 'هل يمكنك تخمين لحن اليوم المكوّن من 5 نغمات سمعًا؟ العب EarWordle!',
      linkCopied: 'تم نسخ الرابط!',
      errorTitle: 'حدث خطأ غير متوقع. أعد التحميل أو أعد ضبط الإعدادات.',
      errorReload: 'إعادة التحميل',
      errorReset: 'إعادة الضبط',
      errorResetConfirm: 'اضغط مجددًا لتأكيد إعادة الضبط'
    },
    hi: {
      pageTitle: 'EarWordle धुन पहचानो',
      playDaily: 'सुनें',
      playPractice: 'सुनें',
      playing: 'चल रहा है…',
      stopPlaying: 'रोकें',
      melodySub: 'C मेजर · 5 सुर · अनगिनत बार सुनें',
      refC: 'संदर्भ',
      refCTitle: 'C4 संदर्भ सुर बजाएँ',
      openResult: 'परिणाम',
      backDailyShort: 'आज का',
      backToDaily: n => `आज की पहेली #${n} पर लौटें`,
      backToDailyToast: n => `आज की पहेली #${n} पर लौट आए`,
      del: 'मिटाएँ',
      preview: 'सुनकर देखें',
      submit: 'भेजें',
      kbdHint: 'कुंजियाँ: C4–C5 के लिए A–K · Space सुनें · Backspace मिटाएँ · Enter भेजें',
      practiceBadge: 'अभ्यास',
      needFive: 'भेजने से पहले सभी 5 सुर बजाएँ!',
      noNotesPreview: 'पहले कुछ सुर बजाएँ।',
      copied: 'बिना स्पॉइलर परिणाम कॉपी हो गया!',
      copyFail: 'कॉपी नहीं हुआ। ऊपर का टेक्स्ट चुनकर कॉपी करें।',
      newPracticeToast: 'नई धुन तैयार है! सुनें दबाएँ।',
      audioBlocked: 'आवाज़ नहीं आ रही। म्यूट स्विच और वॉल्यूम जाँचें।',
      muteTip: 'iPhone / iPad: साइड साइलेंट स्विच बंद करें और वॉल्यूम बढ़ाएँ।',
      muteTipClose: 'म्यूट सूचना बंद करें',
      winTitle: 'बिलकुल सही!',
      winSub: n => `${n} / ${MAX_ATTEMPTS} प्रयास में हल किया`,
      loseTitle: 'बहुत करीब थे!',
      loseSub: 'सही धुन सुनें और अगली धुन आज़माएँ।',
      replaySolved: 'सही धुन दोबारा सुनें',
      replayAnswer: 'सही उत्तर सुनें',
      copyShare: 'परिणाम कॉपी करें',
      nativeShare: 'शेयर',
      randomPractice: 'नया अभ्यास',
      statPlayed: 'खेले',
      statWinRate: 'जीत %',
      statStreak: 'लगातार',
      statBest: 'सर्वश्रेष्ठ',
      ruleIntro: [['strong', 'लक्ष्य।'], ' 5 सुरों की C मेजर धुन (सफ़ेद कुंजियाँ C4–C5) सुनें और 6 प्रयासों में पहचानें।'],
      rule1: [['strong', '1. पहले सुनें।'], ' जितनी बार चाहें ', ['strong', 'सुनें'], ' दबाएँ। ज़रूरत हो तो ', ['strong', 'C4'], ' संदर्भ सुर लें।'],
      rule2: [['strong', '2. बजाएँ और भेजें।'], ' 8 कुंजी वाले पियानो (या ', ['strong', 'A–K'], ') से बजाकर ', ['strong', 'भेजें'], ' दबाएँ:'],
      ruleGreen: [['strong', 'हरा'], ': सही सुर, सही जगह।'],
      ruleYellow: [['strong', 'पीला'], ': सुर धुन में है, पर जगह गलत है।'],
      ruleGray: [['strong', 'धूसर'], ': यह सुर धुन में नहीं है।'],
      ruleTip: [['strong', 'सुझाव।'], ' किसी भी भेजी गई पंक्ति पर टैप करके दोबारा सुनें। वॉल्यूम चालू रखें।'],
      ruleAudioNote: [['strong', 'ऑडियो गोपनीयता।'], ' सभी सुर ब्राउज़र में ऑफ़लाइन बनते हैं — कोई बाहरी ऑडियो फ़ाइल या साइलेंट कीप-अलाइव नहीं।'],
      startPlay: 'सुनना शुरू करें',
      shareTagPractice: 'अभ्यास',
      rowReplayLabel: n => `पंक्ति ${n} — दोबारा सुनने के लिए टैप करें`,
      shareFail: 'शेयर रद्द हुआ या उपलब्ध नहीं है।',
      shareApp: 'EarWordle शेयर करें',
      shareInvite: 'क्या आप आज की 5 सुरों की धुन सुनकर पहचान सकते हैं? EarWordle खेलें!',
      linkCopied: 'लिंक कॉपी हो गया!',
      errorTitle: 'कुछ गड़बड़ हो गई। रीलोड करें या सेटिंग्स रीसेट करें।',
      errorReload: 'रीलोड करें',
      errorReset: 'सेटिंग्स रीसेट',
      errorResetConfirm: 'पुष्टि के लिए फिर दबाएँ'
    },
    bn: {
      pageTitle: 'EarWordle সুর চেনা',
      playDaily: 'শুনুন',
      playPractice: 'শুনুন',
      playing: 'চলছে…',
      stopPlaying: 'থামুন',
      melodySub: 'C মেজর · ৫টি সুর · যতবার খুশি শুনুন',
      refC: 'রেফ',
      refCTitle: 'C4 রেফারেন্স সুর বাজান',
      openResult: 'ফলাফল',
      backDailyShort: 'আজকের',
      backToDaily: n => `আজকের পাজল #${n}-এ ফিরুন`,
      backToDailyToast: n => `আজকের পাজল #${n}-এ ফিরেছেন`,
      del: 'মুছুন',
      preview: 'প্রিভিউ',
      submit: 'জমা দিন',
      kbdHint: 'কী: C4–C5 এর জন্য A–K · Space শুনুন · Backspace মুছুন · Enter জমা',
      practiceBadge: 'অনুশীলন',
      needFive: 'জমা দেওয়ার আগে ৫টি সুর বাজান!',
      noNotesPreview: 'প্রথমে কয়েকটি সুর বাজান।',
      copied: 'স্পয়লার ছাড়া ফলাফল কপি হয়েছে!',
      copyFail: 'কপি হয়নি। উপরের লেখা নির্বাচন করুন।',
      newPracticeToast: 'নতুন সুর তৈরি! শুনুন চাপুন।',
      audioBlocked: 'শব্দ শোনা যাচ্ছে না। মিউট সুইচ ও ভলিউম দেখুন।',
      muteTip: 'iPhone / iPad: পাশের সাইলেন্ট সুইচ বন্ধ করুন ও ভলিউম বাড়ান।',
      muteTipClose: 'মিউট নির্দেশনা বন্ধ করুন',
      winTitle: 'দারুণ শুনেছেন!',
      winSub: n => `${n} / ${MAX_ATTEMPTS} চেষ্টায় সঠিক হয়েছে`,
      loseTitle: 'খুব কাছাকাছি!',
      loseSub: 'সঠিক সুর শুনে নতুন একটি সুর চেষ্টা করুন।',
      replaySolved: 'সঠিক সুর আবার শুনুন',
      replayAnswer: 'উত্তরের সুর শুনুন',
      copyShare: 'ফলাফল কপি করুন',
      nativeShare: 'শেয়ার',
      randomPractice: 'নতুন অনুশীলন',
      statPlayed: 'খেলা',
      statWinRate: 'জয় %',
      statStreak: 'টানা',
      statBest: 'সেরা',
      ruleIntro: [['strong', 'লক্ষ্য।'], ' ৫টি সুরের C মেজর মেলোডি (সাদা কী C4–C5) শুনে ৬ চেষ্টায় অনুমান করুন।'],
      rule1: [['strong', '১. আগে শুনুন।'], ' যতবার খুশি ', ['strong', 'শুনুন'], ' চাপুন। প্রয়োজনে ', ['strong', 'C4'], ' রেফারেন্স সুর ব্যবহার করুন।'],
      rule2: [['strong', '২. বাজিয়ে জমা দিন।'], ' ৮-কী পিয়ানো (বা ', ['strong', 'A–K'], ') ব্যবহার করে ', ['strong', 'জমা দিন'], ' চাপুন:'],
      ruleGreen: [['strong', 'সবুজ'], ': সঠিক সুর, সঠিক জায়গা।'],
      ruleYellow: [['strong', 'হলুদ'], ': সুরটি আছে, কিন্তু জায়গা ভুল।'],
      ruleGray: [['strong', 'ধূসর'], ': সুরটি মেলোডিতে নেই।'],
      ruleTip: [['strong', 'টিপস।'], ' জমা দেওয়া যেকোনো সারিতে ট্যাপ করে আবার শুনুন। ডিভাইস আনমিউট রাখুন।'],
      ruleAudioNote: [['strong', 'অডিও গোপনীয়তা।'], ' সব শব্দ ব্রাউজারে অফলাইনে তৈরি হয়; কোনো বাহ্যিক অডিও বা নীরব কিপ-অ্যালাইভ নেই।'],
      startPlay: 'শোনা শুরু করুন',
      shareTagPractice: 'অনুশীলন',
      rowReplayLabel: n => `সারি ${n} — আবার শুনতে ট্যাপ করুন`,
      shareFail: 'শেয়ার বাতিল বা অনুপলব্ধ।',
      shareApp: 'EarWordle শেয়ার করুন',
      shareInvite: 'আজকের ৫টি সুরের মেলোডি কি শুনে ধরতে পারবেন? EarWordle খেলুন!',
      linkCopied: 'লিঙ্ক কপি হয়েছে!',
      errorTitle: 'একটি সমস্যা হয়েছে। রিলোড করুন বা সেটিংস রিসেট করুন।',
      errorReload: 'রিলোড',
      errorReset: 'সেটিংস রিসেট',
      errorResetConfirm: 'নিশ্চিত করতে আবার চাপুন'
    },
    id: {
      pageTitle: 'EarWordle Tebak Melodi',
      playDaily: 'Dengar',
      playPractice: 'Dengar',
      playing: 'Memutar…',
      stopPlaying: 'Berhenti',
      melodySub: 'C mayor · 5 nada · Putar tanpa batas',
      refC: 'Ref',
      refCTitle: 'Putar nada acuan C4',
      openResult: 'Hasil',
      backDailyShort: 'Harian',
      backToDaily: n => `Kembali ke Harian #${n}`,
      backToDailyToast: n => `Kembali ke Harian #${n}`,
      del: 'Hapus',
      preview: 'Coba',
      submit: 'Kirim',
      kbdHint: 'Tombol: A–K untuk C4–C5 · Spasi Dengar · Backspace Hapus · Enter Kirim',
      practiceBadge: 'Latihan',
      needFive: 'Mainkan semua 5 nada sebelum mengirim!',
      noNotesPreview: 'Mainkan beberapa nada dulu.',
      copied: 'Hasil tanpa spoiler disalin!',
      copyFail: 'Gagal menyalin. Pilih teks di atas.',
      newPracticeToast: 'Melodi acak baru siap! Tekan Dengar.',
      audioBlocked: 'Suara tidak tersedia. Cek tombol senyap dan volume.',
      muteTip: 'iPhone / iPad: matikan sakelar senyap samping dan naikkan volume.',
      muteTipClose: 'Tutup pengingat senyap',
      winTitle: 'Pendengaran tajam!',
      winSub: n => `Terjawab dalam ${n} / ${MAX_ATTEMPTS} percobaan`,
      loseTitle: 'Hampir benar!',
      loseSub: 'Dengarkan jawabannya lalu coba melodi lain.',
      replaySolved: 'Putar ulang melodi',
      replayAnswer: 'Dengarkan jawaban',
      copyShare: 'Salin hasil',
      nativeShare: 'Bagikan',
      randomPractice: 'Latihan acak',
      statPlayed: 'Main',
      statWinRate: '% Menang',
      statStreak: 'Beruntun',
      statBest: 'Terbaik',
      ruleIntro: [['strong', 'Tujuan.'], ' Dengarkan melodi 5 nada C mayor (tuts putih C4–C5) dan tebak dalam 6 percobaan.'],
      rule1: [['strong', '1. Dengarkan dulu.'], ' Ketuk ', ['strong', 'Dengar'], ' sesuka hati. Gunakan ', ['strong', 'C4'], ' sebagai nada acuan.'],
      rule2: [['strong', '2. Mainkan & kirim.'], ' Ketuk 8 tuts piano (atau tombol ', ['strong', 'A–K'], '), lalu tekan ', ['strong', 'Kirim'], ':'],
      ruleGreen: [['strong', 'Hijau'], ': nada benar di posisi tepat.'],
      ruleYellow: [['strong', 'Kuning'], ': nada ada di melodi, posisi salah.'],
      ruleGray: [['strong', 'Abu-abu'], ': nada tidak ada di melodi.'],
      ruleTip: [['strong', 'Tips.'], ' Ketuk baris yang sudah dikirim untuk memutar ulang. Pastikan perangkat tidak senyap.'],
      ruleAudioNote: [['strong', 'Privasi audio.'], ' Semua suara disintesis luring di peramban tanpa berkas audio luar atau audio senyap penjaga.'],
      startPlay: 'Mulai mendengar',
      shareTagPractice: 'Latihan',
      rowReplayLabel: n => `Baris ${n} — ketuk untuk putar ulang`,
      shareFail: 'Berbagi dibatalkan atau tidak tersedia.',
      shareApp: 'Bagikan EarWordle',
      shareInvite: 'Bisa menebak melodi 5 nada hari ini lewat pendengaran? Mainkan EarWordle!',
      linkCopied: 'Tautan disalin!',
      errorTitle: 'Terjadi kesalahan. Muat ulang atau atur ulang setelan lokal.',
      errorReload: 'Muat ulang',
      errorReset: 'Atur ulang',
      errorResetConfirm: 'Ketuk lagi untuk konfirmasi'
    },
    vi: {
      pageTitle: 'EarWordle Đoán Giai Điệu',
      playDaily: 'Nghe',
      playPractice: 'Nghe',
      playing: 'Đang phát…',
      stopPlaying: 'Dừng',
      melodySub: 'Đô trưởng · 5 nốt · Nghe lại thoải mái',
      refC: 'Chuẩn',
      refCTitle: 'Phát nốt chuẩn C4',
      openResult: 'Kết quả',
      backDailyShort: 'Hôm nay',
      backToDaily: n => `Quay lại câu đố #${n}`,
      backToDailyToast: n => `Đã quay lại câu đố #${n}`,
      del: 'Xóa',
      preview: 'Nghe thử',
      submit: 'Gửi',
      kbdHint: 'Phím: A–K cho C4–C5 · Space Nghe · Backspace Xóa · Enter Gửi',
      practiceBadge: 'Luyện tập',
      needFive: 'Hãy đánh đủ 5 nốt trước khi gửi!',
      noNotesPreview: 'Hãy đánh vài nốt trước khi nghe thử.',
      copied: 'Đã chép kết quả không lộ đáp án!',
      copyFail: 'Không thể sao chép. Hãy chọn văn bản bên trên.',
      newPracticeToast: 'Đã có giai điệu mới! Nhấn Nghe.',
      audioBlocked: 'Không phát được âm thanh. Kiểm tra nút im lặng và âm lượng.',
      muteTip: 'iPhone / iPad: tắt công tắc im lặng bên hông và tăng âm lượng.',
      muteTipClose: 'Ẩn nhắc im lặng',
      winTitle: 'Cảm âm tuyệt vời!',
      winSub: n => `Đoán đúng sau ${n} / ${MAX_ATTEMPTS} lượt`,
      loseTitle: 'Suýt nữa thôi!',
      loseSub: 'Nghe lại đáp án rồi thử giai điệu khác nhé.',
      replaySolved: 'Phát lại giai điệu đúng',
      replayAnswer: 'Nghe đáp án đúng',
      copyShare: 'Sao chép kết quả',
      nativeShare: 'Chia sẻ',
      randomPractice: 'Luyện ngẫu nhiên',
      statPlayed: 'Đã chơi',
      statWinRate: '% Thắng',
      statStreak: 'Chuỗi',
      statBest: 'Cao nhất',
      ruleIntro: [['strong', 'Mục tiêu.'], ' Nghe giai điệu 5 nốt Đô trưởng (phím trắng C4–C5) và đoán trong 6 lượt.'],
      rule1: [['strong', '1. Nghe trước.'], ' Nhấn ', ['strong', 'Nghe'], ' bao nhiêu lần tùy thích. Dùng ', ['strong', 'C4'], ' làm nốt chuẩn.'],
      rule2: [['strong', '2. Đánh & gửi.'], ' Dùng 8 phím đàn điện (hoặc phím ', ['strong', 'A–K'], '), rồi nhấn ', ['strong', 'Gửi'], ':'],
      ruleGreen: [['strong', 'Xanh lá'], ': đúng nốt, đúng vị trí.'],
      ruleYellow: [['strong', 'Vàng'], ': có nốt này nhưng sai vị trí.'],
      ruleGray: [['strong', 'Xám'], ': không có nốt này trong giai điệu.'],
      ruleTip: [['strong', 'Mẹo.'], ' Chạm vào bất kỳ hàng đã gửi để nghe lại. Đảm bảo thiết bị không ở chế độ im lặng.'],
      ruleAudioNote: [['strong', 'Quyền riêng tư âm thanh.'], ' Mọi âm thanh được tổng hợp ngoại tuyến ngay trên trình duyệt, không tệp ngoài và không âm thanh im lặng giữ thức.'],
      startPlay: 'Bắt đầu nghe',
      shareTagPractice: 'Luyện tập',
      rowReplayLabel: n => `Hàng ${n} — chạm để nghe lại`,
      shareFail: 'Đã hủy chia sẻ hoặc không khả dụng.',
      shareApp: 'Chia sẻ EarWordle',
      shareInvite: 'Bạn có thể nghe và đoán giai điệu 5 nốt hôm nay không? Chơi EarWordle!',
      linkCopied: 'Đã sao chép liên kết!',
      errorTitle: 'Đã xảy ra lỗi. Tải lại hoặc đặt lại cài đặt cục bộ.',
      errorReload: 'Tải lại',
      errorReset: 'Đặt lại',
      errorResetConfirm: 'Chạm lại để xác nhận'
    },
    th: {
      pageTitle: 'EarWordle ทายทำนอง',
      playDaily: 'ฟัง',
      playPractice: 'ฟัง',
      playing: 'กำลังเล่น…',
      stopPlaying: 'หยุด',
      melodySub: 'C เมเจอร์ · 5 โน้ต · ฟังซ้ำได้ไม่จำกัด',
      refC: 'อ้างอิง',
      refCTitle: 'เล่นโน้ตอ้างอิง C4',
      openResult: 'สรุปผล',
      backDailyShort: 'รายวัน',
      backToDaily: n => `กลับไปโจทย์วันนี้ #${n}`,
      backToDailyToast: n => `กลับสู่โจทย์วันนี้ #${n} แล้ว`,
      del: 'ลบ',
      preview: 'ลองฟัง',
      submit: 'ส่ง',
      kbdHint: 'คีย์: A–K สำหรับ C4–C5 · Space ฟัง · Backspace ลบ · Enter ส่ง',
      practiceBadge: 'ฝึกซ้อม',
      needFive: 'กรุณากดให้ครบ 5 โน้ตก่อนส่ง!',
      noNotesPreview: 'กดโน้ตสักหน่อยก่อนลองฟัง',
      copied: 'คัดลอกผลแบบไม่สปอยล์แล้ว!',
      copyFail: 'คัดลอกไม่สำเร็จ กรุณาเลือกข้อความด้านบน',
      newPracticeToast: 'โจทย์ใหม่พร้อมแล้ว! กดปุ่มฟังเลย',
      audioBlocked: 'ไม่มีเสียง กรุณาตรวจสอบปุ่มปิดเสียงและระดับเสียง',
      muteTip: 'iPhone / iPad: ปิดสวิตช์ปิดเสียงด้านข้างแล้วเพิ่มเสียง',
      muteTipClose: 'ปิดคำเตือนเสียงเงียบ',
      winTitle: 'หูแม่นมาก!',
      winSub: n => `ทายถูกใน ${n} / ${MAX_ATTEMPTS} ครั้ง`,
      loseTitle: 'เกือบแล้ว!',
      loseSub: 'ฟังเฉลยแล้วลองทายทำนองใหม่ดูนะ',
      replaySolved: 'เล่นทำนองที่ทายถูกอีกครั้ง',
      replayAnswer: 'ฟังทำนองเฉลย',
      copyShare: 'คัดลอกผลลัพธ์',
      nativeShare: 'แชร์',
      randomPractice: 'สุ่มฝึกซ้อม',
      statPlayed: 'เล่นแล้ว',
      statWinRate: '% ชนะ',
      statStreak: 'ต่อเนื่อง',
      statBest: 'ดีที่สุด',
      ruleIntro: [['strong', 'เป้าหมาย'], ' ฟังทำนอง 5 โน้ตคีย์ C เมเจอร์ (คีย์ขาว C4–C5) และทายให้ถูกใน 6 ครั้ง'],
      rule1: [['strong', '1. ฟังก่อน'], ' กด ', ['strong', 'ฟัง'], ' ซ้ำได้ไม่จำกัด ใช้ ', ['strong', 'C4'], ' เป็นโน้ตอ้างอิงได้'],
      rule2: [['strong', '2. เล่นแล้วส่ง'], ' กดคีย์เปียโน 8 คีย์ (หรือปุ่ม ', ['strong', 'A–K'], ') แล้วกด ', ['strong', 'ส่ง'], ':'],
      ruleGreen: [['strong', 'สีเขียว'], ': โน้ตถูกและตรงตำแหน่ง'],
      ruleYellow: [['strong', 'สีเหลือง'], ': มีโน้ตนี้แต่ผิดตำแหน่ง'],
      ruleGray: [['strong', 'สีเทา'], ': ไม่มีโน้ตนี้ในทำนอง'],
      ruleTip: [['strong', 'เคล็ดลับ'], ' แตะแถวที่ส่งแล้วเพื่อฟังซ้ำได้ อย่าลืมปิดโหมดเงียบและเพิ่มเสียง'],
      ruleAudioNote: [['strong', 'ความเป็นส่วนตัวของเสียง'], ' เสียงทั้งหมดสังเคราะห์ออฟไลน์ในเบราว์เซอร์ ไม่มีไฟล์เสียงภายนอกและไม่ใช้เสียงเงียบกันพักเครื่อง'],
      startPlay: 'เริ่มฟังเสียง',
      shareTagPractice: 'ฝึกซ้อม',
      rowReplayLabel: n => `แถวที่ ${n} — แตะเพื่อฟังซ้ำ`,
      shareFail: 'ยกเลิกการแชร์หรือไม่พร้อมใช้งาน',
      shareApp: 'แชร์ EarWordle',
      shareInvite: 'คุณทายทำนอง 5 โน้ตวันนี้จากเสียงได้ไหม? มาเล่น EarWordle กัน!',
      linkCopied: 'คัดลอกลิงก์แล้ว!',
      errorTitle: 'เกิดข้อผิดพลาด ลองโหลดใหม่หรือรีเซ็ตการตั้งค่า',
      errorReload: 'โหลดใหม่',
      errorReset: 'รีเซ็ตการตั้งค่า',
      errorResetConfirm: 'แตะอีกครั้งเพื่อยืนยัน'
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
        this.ctx.resume().catch(() => {
          if (typeof this.onError === 'function') this.onError();
        });
      }
      return this.ctx;
    }

    playNote(noteId, duration = 0.72, velocity = 0.9) {
      const note = NOTE_MAP[noteId];
      if (!note) return false;
      const ctx = this.ensureContext();
      if (!ctx) {
        if (typeof this.onError === 'function') this.onError();
        return false;
      }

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
  const MUTE_TIP_KEY = 'ear-wordle:mute-tip-dismissed';
  const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent || '') ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let lastAudioWarnAt = 0;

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
    shareAppBtn: document.getElementById('shareAppBtn'),
    helpBtn: document.getElementById('help'),
    playTargetBtn: document.getElementById('playTargetBtn'),
    playIcon: document.getElementById('playIcon'),
    playBtnText: document.getElementById('playBtnText'),
    melodyDots: Array.from(document.querySelectorAll('#melodyDots .melody-dot')),
    melodySub: document.getElementById('melodySub'),
    openResultBtn: document.getElementById('openResultBtn'),
    openResultText: document.getElementById('openResultText'),
    backDailyStripBtn: document.getElementById('backDailyStripBtn'),
    backDailyStripText: document.getElementById('backDailyStripText'),
    refCBtn: document.getElementById('refCBtn'),
    refCLabel: document.getElementById('refCLabel'),
    muteTip: document.getElementById('muteTip'),
    muteTipText: document.getElementById('muteTipText'),
    muteTipClose: document.getElementById('muteTipClose'),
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
    backToDailyBtn: document.getElementById('backToDailyBtn'),
    backToDailyText: document.getElementById('backToDailyText'),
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
  let toastHideTimer = null;
  function showToast(msg, duration = 1800) {
    el.toast.textContent = msg;
    clearTimeout(toastTimer);
    clearTimeout(toastHideTimer);
    try {
      if (typeof el.toast.showPopover === 'function' && !el.toast.matches(':popover-open')) {
        el.toast.showPopover();
      }
    } catch { /* fallback to regular fixed positioning */ }
    el.toast.classList.add('show');
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
      toastHideTimer = setTimeout(() => {
        try {
          if (typeof el.toast.hidePopover === 'function' && el.toast.matches(':popover-open')) {
            el.toast.hidePopover();
          }
        } catch { /* ignore */ }
      }, 220);
    }, duration);
  }

  synth.onError = () => {
    const now = Date.now();
    if (now - lastAudioWarnAt < 4000) return;
    lastAudioWarnAt = now;
    showToast(getGameText(currentLang).audioBlocked, 2600);
  };

  function isMuteTipDismissed() {
    return storageGet(MUTE_TIP_KEY) === '1';
  }

  function updateMuteTipVisibility() {
    if (!el.muteTip) return;
    el.muteTip.hidden = !isIOSDevice || isMuteTipDismissed();
  }

  /* ========================
     7. Language Handling (webapp-kit 18-locale rules)
     ======================== */
  function readSavedLang() {
    const value = storageGet(LANG_KEY);
    return value && Object.hasOwn(messages, value) ? value : null;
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
    if (el.shareAppBtn) {
      el.shareAppBtn.setAttribute('aria-label', gt.shareApp);
      el.shareAppBtn.title = gt.shareApp;
    }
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
      el.playBtnText.textContent = gt.stopPlaying;
    }

    el.melodySub.textContent = gt.melodySub;
    el.refCLabel.textContent = gt.refC;
    el.refCBtn.title = gt.refCTitle;
    if (el.muteTipText) el.muteTipText.textContent = gt.muteTip;
    if (el.muteTipClose) el.muteTipClose.setAttribute('aria-label', gt.muteTipClose);
    el.openResultText.textContent = gt.openResult;
    el.openResultBtn.setAttribute('aria-label', gt.openResult);
    if (el.backDailyStripText) el.backDailyStripText.textContent = gt.backDailyShort;
    if (el.backDailyStripBtn) {
      const backLabel = gt.backToDaily(daily.puzzleNum);
      el.backDailyStripBtn.setAttribute('aria-label', backLabel);
      el.backDailyStripBtn.title = backLabel;
    }
    el.deleteText.textContent = gt.del;
    el.previewText.textContent = gt.preview;
    el.submitText.textContent = gt.submit;
    el.kbdHint.textContent = gt.kbdHint;

    if (mode === 'daily') {
      el.puzzleBadge.textContent = `#${daily.puzzleNum}`;
      el.puzzleBadge.classList.remove('practice');
      el.puzzleBadge.removeAttribute('title');
      el.puzzleBadge.removeAttribute('role');
      el.puzzleBadge.removeAttribute('tabindex');
    } else {
      el.puzzleBadge.textContent = `${gt.practiceBadge} #${practiceCounter}`;
      el.puzzleBadge.classList.add('practice');
      el.puzzleBadge.title = gt.backToDaily(daily.puzzleNum);
      el.puzzleBadge.setAttribute('role', 'button');
      el.puzzleBadge.setAttribute('tabindex', '0');
    }

    el.statPlayedLabel.textContent = gt.statPlayed;
    el.statWinRateLabel.textContent = gt.statWinRate;
    el.statStreakLabel.textContent = gt.statStreak;
    el.statMaxStreakLabel.textContent = gt.statBest;

    el.copyShareText.textContent = gt.copyShare;
    el.nativeShareText.textContent = gt.nativeShare;
    el.randomPracticeText.textContent = gt.randomPractice;
    if (el.backToDailyText) el.backToDailyText.textContent = gt.backToDaily(daily.puzzleNum);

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
    storageSet(DAILY_KEY, JSON.stringify({
      schemaVersion: SCHEMA_VERSION,
      guesses,
      evaluations,
      gameStatus
    }));
  }

  function loadDailyState() {
    try {
      const raw = storageGet(DAILY_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object' || Array.isArray(data)) return;
      if (data.schemaVersion !== undefined && data.schemaVersion !== SCHEMA_VERSION) return;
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
    const empty = { schemaVersion: SCHEMA_VERSION, played: 0, won: 0, streak: 0, maxStreak: 0, lastDate: '' };
    try {
      const raw = storageGet(STATS_KEY);
      if (!raw) return empty;
      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object' || Array.isArray(data)) return empty;
      if (data.schemaVersion !== undefined && data.schemaVersion !== SCHEMA_VERSION) return empty;
      return {
        schemaVersion: SCHEMA_VERSION,
        played: Number.isInteger(data.played) && data.played >= 0 ? data.played : 0,
        won: Number.isInteger(data.won) && data.won >= 0 ? data.won : 0,
        streak: Number.isInteger(data.streak) && data.streak >= 0 ? data.streak : 0,
        maxStreak: Number.isInteger(data.maxStreak) && data.maxStreak >= 0 ? data.maxStreak : 0,
        lastDate: typeof data.lastDate === 'string' ? data.lastDate : ''
      };
    } catch {
      return empty;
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
    stats.schemaVersion = SCHEMA_VERSION;
    storageSet(STATS_KEY, JSON.stringify(stats));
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
      row.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && r < guesses.length && !isAnimating) {
          e.preventDefault();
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
        rowEl.setAttribute('role', 'button');
        rowEl.setAttribute('tabindex', '0');
      } else {
        rowEl.removeAttribute('aria-label');
        rowEl.removeAttribute('role');
        rowEl.removeAttribute('tabindex');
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
    el.previewBtn.disabled = disabled || currentGuess.length === 0;
    el.submitBtn.disabled = disabled || currentGuess.length < MELODY_LEN;
    el.openResultBtn.hidden = gameStatus === 'playing';
    if (el.backDailyStripBtn) {
      el.backDailyStripBtn.hidden = mode !== 'practice' || gameStatus !== 'playing';
    }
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
    el.melodyDots.forEach(d => {
      d.classList.remove('active');
      d.style.removeProperty('--dot-y');
    });
    el.board.querySelectorAll('.tile.playing-note').forEach(t => t.classList.remove('playing-note'));
    el.answerStrip.querySelectorAll('.answer-pill.playing-note').forEach(p => p.classList.remove('playing-note'));
  }

  function stopPlayback() {
    synth.stopAll();
    clearPlaybackVisuals();
  }

  function playTargetMelody() {
    if (isAnimating) return;
    if (isPlayingTarget) {
      stopPlayback();
      return;
    }
    stopPlayback();
    const gt = getGameText(currentLang);
    isPlayingTarget = true;
    el.playTargetBtn.classList.add('playing');
    el.vinylIcon.classList.add('spinning');
    el.playIcon.textContent = '■';
    el.playBtnText.textContent = gt.stopPlaying;

    synth.playSequence(
      targetMelody,
      NOTE_STEP_MS,
      (idx, noteId) => {
        el.melodyDots.forEach(d => {
          d.classList.remove('active');
          d.style.removeProperty('--dot-y');
        });
        const dot = el.melodyDots[idx];
        if (dot) {
          const deg = Object.hasOwn(NOTE_DEGREE, noteId) ? NOTE_DEGREE[noteId] : 3.5;
          const offsetY = Math.round((3.5 - deg) * 1.4);
          dot.style.setProperty('--dot-y', `${offsetY}px`);
          dot.classList.add('active');
        }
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
      NOTE_STEP_MS,
      colIdx => {
        el.board.querySelectorAll('.tile.playing-note').forEach(t => t.classList.remove('playing-note'));
        const tile = getTile(rowIdx, colIdx);
        if (tile) tile.classList.add('playing-note');
      },
      () => clearPlaybackVisuals()
    );
  }

  function previewCurrentInput() {
    if (isAnimating || gameStatus !== 'playing') return;
    if (currentGuess.length === 0) {
      showToast(getGameText(currentLang).noNotesPreview);
      return;
    }
    stopPlayback();
    const rowIdx = guesses.length;
    el.vinylIcon.classList.add('spinning');
    synth.playSequence(
      currentGuess,
      NOTE_STEP_MS,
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
      NOTE_STEP_MS,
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
      }, colIdx * FLIP_STEP_MS);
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
    }, MELODY_LEN * FLIP_STEP_MS + 360);
    flipTimers.push(tEnd);
  }

  /* ========================
     12. Share & Result Dialog
     ======================== */
  function buildShareText(includeUrl = true) {
    const gt = getGameText(currentLang);
    const score = gameStatus === 'won' ? `${guesses.length}/${MAX_ATTEMPTS}` : `X/${MAX_ATTEMPTS}`;
    const tag = mode === 'daily'
      ? `#${daily.puzzleNum}`
      : `${gt.shareTagPractice} #${practiceCounter}`;
    const rows = evaluations.map(row =>
      row.map(st => st === 'correct' ? '🟩' : st === 'present' ? '🟨' : '⬜').join('')
    );
    const urlLine = includeUrl ? `\n${CANONICAL_URL}` : '';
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
    if (el.backToDailyBtn) {
      el.backToDailyBtn.hidden = mode !== 'practice';
      if (el.backToDailyText) el.backToDailyText.textContent = gt.backToDaily(daily.puzzleNum);
    }
  }

  function openResultModal() {
    updateResultContent();
    if (!el.resultDialog.open) {
      el.resultDialog.showModal();
    }
  }

  function copyText(text, successMsg) {
    const gt = getGameText(currentLang);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg, 1800))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function copyShareResult() {
    copyText(buildShareText(true), getGameText(currentLang).copied);
  }

  function fallbackCopy(text, successMsg) {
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
      showToast(ok ? (successMsg || gt.copied) : gt.copyFail, 1800);
    } catch {
      showToast(gt.copyFail, 1800);
    }
  }

  async function shareNativeResult() {
    const gt = getGameText(currentLang);
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: gt.pageTitle, text: buildShareText(false), url: CANONICAL_URL });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    copyShareResult();
  }

  async function shareApp() {
    const gt = getGameText(currentLang);
    const finished = gameStatus !== 'playing';
    const textBody = finished ? buildShareText(false) : gt.shareInvite;
    const copyPayload = finished ? buildShareText(true) : CANONICAL_URL;
    const okMsg = finished ? gt.copied : gt.linkCopied;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: gt.pageTitle, text: textBody, url: CANONICAL_URL });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    copyText(copyPayload, okMsg);
  }

  // Generate an original 5-note C major practice motif outside the 60-day daily pool
  // so unlimited practice never spoils upcoming daily puzzles.
  function generatePracticeMelody(excludeKey) {
    const tonicStarts = [0, 2, 4, 7]; // C4, E4, G4, C5
    for (let attempt = 0; attempt < 120; attempt++) {
      const idxs = [tonicStarts[Math.floor(Math.random() * tonicStarts.length)]];
      for (let i = 1; i < MELODY_LEN; i++) {
        const prev = idxs[i - 1];
        const choices = [];
        for (let d = 0; d < NOTES.length; d++) {
          const leap = Math.abs(d - prev);
          if (leap >= 1 && leap <= 4) choices.push(d);
        }
        idxs.push(choices[Math.floor(Math.random() * choices.length)]);
      }
      if (new Set(idxs).size < 3) continue;
      const melody = idxs.map(i => NOTES[i].id);
      const key = melody.join('-');
      if (key !== excludeKey && !DAILY_MELODY_SET.has(key)) {
        return melody;
      }
    }
    return ['C4', 'D4', 'F4', 'E4', 'G4'];
  }

  function startRandomPractice() {
    if (el.resultDialog.open) el.resultDialog.close();
    stopPlayback();
    while (flipTimers.length) clearTimeout(flipTimers.pop());
    isAnimating = false;

    mode = 'practice';
    practiceCounter += 1;

    targetMelody = generatePracticeMelody(targetMelody.join('-'));
    guesses = [];
    evaluations = [];
    currentGuess = [];
    gameStatus = 'playing';

    applyLanguage(currentLang);
    renderBoard();
    showToast(getGameText(currentLang).newPracticeToast);
    setTimeout(() => playTargetMelody(), 260);
  }

  function returnToDaily() {
    if (mode === 'daily') return;
    if (el.resultDialog.open) el.resultDialog.close();
    stopPlayback();
    while (flipTimers.length) clearTimeout(flipTimers.pop());
    isAnimating = false;

    mode = 'daily';
    targetMelody = [...daily.melody];
    guesses = [];
    evaluations = [];
    currentGuess = [];
    gameStatus = 'playing';
    loadDailyState();

    applyLanguage(currentLang);
    renderBoard();
    showToast(getGameText(currentLang).backToDailyToast(daily.puzzleNum));
  }

  /* ========================
     13. Event Wiring
     ======================== */
  el.version.textContent = typeof RELEASE === 'string' ? RELEASE : 'v005';

  if (el.muteTipClose) {
    el.muteTipClose.addEventListener('click', () => {
      if (el.muteTip) el.muteTip.hidden = true;
      storageSet(MUTE_TIP_KEY, '1');
    });
  }

  el.language.addEventListener('change', () => {
    const val = el.language.value;
    if (val === 'auto') storageRemove(LANG_KEY);
    else storageSet(LANG_KEY, val);
    const next = val === 'auto'
      ? detectLanguage(navigator.languages, navigator.language)
      : val;
    applyLanguage(next);
  });

  if (el.shareAppBtn) {
    el.shareAppBtn.addEventListener('click', shareApp);
  }

  el.helpBtn.addEventListener('click', () => {
    if (!el.helpDialog.open) el.helpDialog.showModal();
  });
  el.startPlayBtn.addEventListener('click', () => {
    if (el.helpDialog.open) el.helpDialog.close();
    playTargetMelody();
  });

  el.playTargetBtn.addEventListener('click', playTargetMelody);
  el.openResultBtn.addEventListener('click', openResultModal);
  if (el.backDailyStripBtn) {
    el.backDailyStripBtn.addEventListener('click', returnToDaily);
  }
  el.puzzleBadge.addEventListener('click', () => {
    if (mode === 'practice') returnToDaily();
  });
  el.puzzleBadge.addEventListener('keydown', e => {
    if (mode === 'practice' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      returnToDaily();
    }
  });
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
  if (el.backToDailyBtn) {
    el.backToDailyBtn.addEventListener('click', returnToDaily);
  }

  // Close dialogs on backdrop click (native dialog target equals dialog itself)
  [el.resultDialog, el.helpDialog].forEach(dlg => {
    dlg.addEventListener('click', e => {
      if (e.target === dlg) dlg.close();
    });
  });

  window.addEventListener('keydown', e => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (el.resultDialog.open || el.helpDialog.open) {
      if (e.key === 'Escape') {
        if (el.helpDialog.open) el.helpDialog.close();
        if (el.resultDialog.open) el.resultDialog.close();
      }
      return;
    }
    const tag = e.target && e.target.tagName;
    if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.key === '?') {
      e.preventDefault();
      el.helpDialog.showModal();
      return;
    }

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
  updateMuteTipVisibility();
  renderBoard();

  if (gameStatus !== 'playing') {
    setTimeout(() => openResultModal(), 360);
  }
})();
