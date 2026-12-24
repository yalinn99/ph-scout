// ============================================================================
// pH Scout — Bilingual App, Daily Streak (+50 every 3 days), Morning
// Notifications, 9th Grade Turkish Chemistry Lessons, Scan Leaderboard,
// Enhanced Human Gender-Based SVG Character, Costume Shop & Settings
// ============================================================================

/* global I18N, CHEMISTRY_LESSONS, LEADERBOARD_RIVALS,
   UNIVERSAL_INDICATOR_COLORS, INDICATORS, EVERYDAY_SUBSTANCES,
   EXTREME_DANGER_WARNINGS, REWARD_CONFIG, LEVELS, MILESTONES,
   AVATAR_OPTIONS, SHOP_ITEMS, DAILY_QUEST_POOL, CHEMISTRY_QUIZ,
   ACHIEVEMENT_BADGES, ELEMENT_TYPES, PERIODIC_ELEMENTS */

const DATA_SOURCE =
  typeof INDICATORS !== "undefined"
    ? {
        I18N,
        CHEMISTRY_LESSONS,
        LEADERBOARD_RIVALS,
        UNIVERSAL_INDICATOR_COLORS,
        INDICATORS,
        EVERYDAY_SUBSTANCES,
        EXTREME_DANGER_WARNINGS,
        REWARD_CONFIG,
        LEVELS,
        MILESTONES,
        AVATAR_OPTIONS,
        SHOP_ITEMS,
        DAILY_QUEST_POOL,
        CHEMISTRY_QUIZ,
        ACHIEVEMENT_BADGES,
        ELEMENT_TYPES,
        PERIODIC_ELEMENTS
      }
    : typeof require === "function"
    ? require("./data.js")
    : {};

const STORE_KEY = "ph_scout_store_v3";

function locText(val, lang = "tr") {
  if (val && typeof val === "object") return val[lang] || val.tr || val.en || "";
  return val || "";
}

function trStr(lang, key, vars = {}) {
  const dict = DATA_SOURCE.I18N[lang] || DATA_SOURCE.I18N.tr;
  let s = dict[key] !== undefined ? dict[key] : key;
  Object.entries(vars).forEach(([k, v]) => {
    s = s.replace(`{${k}}`, v);
  });
  return s;
}

function getTimeGreeting(hour, lang, username) {
  const name = username || (lang === "en" ? "Scout" : "Kaşif");
  if (hour >= 5 && hour < 12) return `${trStr(lang, "greetMorning")}, ${name} ☀️`;
  if (hour >= 12 && hour < 18) return `${trStr(lang, "greetAfternoon")}, ${name} 👋`;
  if (hour >= 18 && hour < 23) return `${trStr(lang, "greetEvening")}, ${name} 🌙`;
  return `${trStr(lang, "greetNight")}, ${name} ✨`;
}

function getLocalDateKey(nowMs = Date.now()) {
  const d = new Date(nowMs);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getYesterdayDateKey(nowMs = Date.now()) {
  const d = new Date(nowMs);
  d.setDate(d.getDate() - 1);
  return getLocalDateKey(d.getTime());
}

// ============================================================================
// 1. Color Science & Indicator Matching (sRGB -> CIELAB)
// ============================================================================
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHex(r, g, b) {
  const toHex = (v) =>
    Math.max(0, Math.min(255, Math.round(v)))
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// White-Paper Calibration: compute per-channel gains under yellow/dim classroom light
function computeWhiteBalanceGains(r, g, b) {
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  // Reject very dark or strongly colored targets (not white paper)
  if (maxC < 85 || maxC - minC > 105) return null;
  const clampGain = (val) => Math.max(0.72, Math.min(1.65, 245 / Math.max(1, val)));
  return {
    r: clampGain(r),
    g: clampGain(g),
    b: clampGain(b)
  };
}

function applyWhiteBalance(rgb, gains) {
  if (!rgb || !gains) return rgb;
  return {
    r: Math.max(0, Math.min(255, Math.round(rgb.r * gains.r))),
    g: Math.max(0, Math.min(255, Math.round(rgb.g * gains.g))),
    b: Math.max(0, Math.min(255, Math.round(rgb.b * gains.b)))
  };
}

function rgbToLab(r, g, b) {
  let sr = r / 255;
  let sg = g / 255;
  let sb = b / 255;
  sr = sr > 0.04045 ? Math.pow((sr + 0.055) / 1.055, 2.4) : sr / 12.92;
  sg = sg > 0.04045 ? Math.pow((sg + 0.055) / 1.055, 2.4) : sg / 12.92;
  sb = sb > 0.04045 ? Math.pow((sb + 0.055) / 1.055, 2.4) : sb / 12.92;

  const x = (sr * 0.4124564 + sg * 0.3575761 + sb * 0.1804375) / 0.95047;
  const y = (sr * 0.2126729 + sg * 0.7151522 + sb * 0.072175) / 1.0;
  const z = (sr * 0.0193339 + sg * 0.119192 + sb * 0.9503041) / 1.08883;

  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x);
  const fy = f(y);
  const fz = f(z);

  const L = 116 * fy - 16;
  const a = 500 * (fx - fy);
  const bVal = 200 * (fy - fz);
  const C = Math.hypot(a, bVal);
  return { L, a, b: bVal, C };
}

function labDistance(lab1, lab2) {
  const dL = (lab1.L - lab2.L) * 0.55;
  const da = lab1.a - lab2.a;
  const db = lab1.b - lab2.b;
  return Math.sqrt(dL * dL + da * da + db * db);
}

Object.values(DATA_SOURCE.INDICATORS).forEach((indicator) => {
  indicator.stops.forEach((stop) => {
    const primaryRgb = hexToRgb(stop.hex);
    stop.lab = rgbToLab(primaryRgb.r, primaryRgb.g, primaryRgb.b);
    stop.sampleLabs = (stop.samples || [stop.hex]).map((h) => {
      const c = hexToRgb(h);
      return rgbToLab(c.r, c.g, c.b);
    });
  });
});

function describeDetectedRgb(r, g, b, lang = "tr") {
  const lab = rgbToLab(r, g, b);
  const isEn = lang === "en";
  if (lab.L < 14) return isEn ? "Very Dark" : "Çok Koyu";
  if (lab.C < 12) {
    if (lab.L > 82) return isEn ? "White / Clear" : "Beyaz / Renksiz";
    if (lab.L > 45) return isEn ? "Light Gray" : "Açık Gri";
    return isEn ? "Dark Gray" : "Koyu Gri";
  }
  const hue = ((Math.atan2(lab.b, lab.a) * 180) / Math.PI + 360) % 360;
  if (hue < 28 || hue >= 345) return isEn ? "Red" : "Kırmızı";
  if (hue < 52) return isEn ? "Orange-Red" : "Turuncu-Kırmızı";
  if (hue < 72) return isEn ? "Orange" : "Turuncu";
  if (hue < 105) return isEn ? "Yellow" : "Sarı";
  if (hue < 165) return isEn ? "Green" : "Yeşil";
  if (hue < 215) return isEn ? "Blue-Green" : "Mavi-Yeşil";
  if (hue < 275) return isEn ? "Blue" : "Mavi";
  if (hue < 305) return isEn ? "Indigo / Violet" : "Çivit / Mor";
  return isEn ? "Purple / Pink" : "Mor / Pembe";
}

function formatContinuousRange(ph) {
  if (ph < 2.0) return "pH 1–2";
  if (ph < 3.0) return "pH 2–3";
  if (ph < 4.0) return "pH 3–4";
  if (ph < 5.0) return "pH 4–5";
  if (ph <= 6.0) return "pH 5–6";
  if (ph < 8.0) return "pH 6–8";
  if (ph < 9.0) return "pH 8–9";
  if (ph < 10.0) return "pH 9–10";
  if (ph <= 11.0) return "pH 10–11";
  if (ph <= 12.0) return "pH 11–12";
  return "pH 12–14";
}

function classifyPh7Tier(ph, lang = "tr") {
  if (ph < 2.0) return { label: trStr(lang, "lblStronglyAcidic"), icon: "❗" };
  if (ph < 4.0) return { label: trStr(lang, "lblAcidic"), icon: "🧪" };
  if (ph < 6.5) return { label: trStr(lang, "lblWeaklyAcidic"), icon: "🧪" };
  if (ph <= 7.5) return { label: trStr(lang, "lblNeutral"), icon: "⚖" };
  if (ph <= 9.5) return { label: trStr(lang, "lblWeaklyBasic"), icon: "🧪" };
  if (ph <= 12.0) return { label: trStr(lang, "lblBasic"), icon: "🧪" };
  return { label: trStr(lang, "lblStronglyBasic"), icon: "❗" };
}

function getWarningTierForPh(ph) {
  if (ph < 2.0 || ph > 12.0) return "danger";
  if (ph < 4.0 || ph >= 10.0) return "caution";
  if (ph <= 6.0) return "mild-acid";
  if (ph < 8.0) return "neutral";
  return "mild-base";
}

function getClosestSubstances(ph, count = 3) {
  return [...DATA_SOURCE.EVERYDAY_SUBSTANCES]
    .sort((a, b) => Math.abs(a.ph - ph) - Math.abs(b.ph - ph))
    .slice(0, count);
}

function matchIndicatorColor(r, g, b, indicatorId = "universal", lang = "tr") {
  const indicator = DATA_SOURCE.INDICATORS[indicatorId] || DATA_SOURCE.INDICATORS.universal;
  const obsLab = rgbToLab(r, g, b);
  const detectedHex = rgbToHex(r, g, b);
  const detectedDesc = describeDetectedRgb(r, g, b, lang);

  if (obsLab.L < 12) {
    return { confident: false, detectedRgb: { r, g, b }, detectedHex, detectedName: `${detectedDesc} (${detectedHex})`, indicator };
  }
  if (!indicator.allowsAchromatic) {
    if (obsLab.C < 15 || (obsLab.L > 94 && obsLab.C < 24)) {
      return { confident: false, detectedRgb: { r, g, b }, detectedHex, detectedName: `${detectedDesc} (${detectedHex})`, indicator };
    }
  } else if (obsLab.C < 14 && obsLab.L < 58) {
    return { confident: false, detectedRgb: { r, g, b }, detectedHex, detectedName: `${detectedDesc} (${detectedHex})`, indicator };
  }

  const distances = indicator.stops.map((stop) => {
    if (stop.isAchromaticStop) {
      if (obsLab.C < 14 && obsLab.L >= 58) return Math.abs(obsLab.L - 88) * 0.35 + obsLab.C;
      return 999;
    }
    let minD = Infinity;
    for (const sLab of stop.sampleLabs) {
      const d = labDistance(obsLab, sLab);
      if (d < minD) minD = d;
    }
    return minD;
  });

  let bestIdx = 0;
  for (let i = 1; i < distances.length; i++) {
    if (distances[i] < distances[bestIdx]) bestIdx = i;
  }

  if (distances[bestIdx] > indicator.maxDistance) {
    return { confident: false, detectedRgb: { r, g, b }, detectedHex, detectedName: `${detectedDesc} (${detectedHex})`, indicator };
  }

  const bestStop = indicator.stops[bestIdx];
  let estimatedPh = bestStop.ph;
  let rangeText = bestStop.range;

  if (indicator.mode === "continuous") {
    const prevIdx = bestIdx > 0 ? bestIdx - 1 : -1;
    const nextIdx = bestIdx < indicator.stops.length - 1 ? bestIdx + 1 : -1;
    let nbrIdx = -1;
    if (prevIdx !== -1 && nextIdx !== -1) nbrIdx = distances[prevIdx] <= distances[nextIdx] ? prevIdx : nextIdx;
    else if (prevIdx !== -1) nbrIdx = prevIdx;
    else if (nextIdx !== -1) nbrIdx = nextIdx;

    if (nbrIdx !== -1 && obsLab.C > 1 && bestStop.lab.C > 1 && indicator.stops[nbrIdx].lab.C > 1) {
      const nbrStop = indicator.stops[nbrIdx];
      const bestUx = bestStop.lab.a / bestStop.lab.C;
      const bestUy = bestStop.lab.b / bestStop.lab.C;
      const nbrUx = nbrStop.lab.a / nbrStop.lab.C;
      const nbrUy = nbrStop.lab.b / nbrStop.lab.C;
      const obsUx = obsLab.a / obsLab.C;
      const obsUy = obsLab.b / obsLab.C;
      const va = nbrUx - bestUx;
      const vb = nbrUy - bestUy;
      const denom = va * va + vb * vb;
      if (denom > 0.0001) {
        const proj = Math.max(0, Math.min(0.5, ((obsUx - bestUx) * va + (obsUy - bestUy) * vb) / denom));
        estimatedPh = bestStop.ph + proj * (nbrStop.ph - bestStop.ph);
      }
    }
    rangeText = formatContinuousRange(estimatedPh);
  }

  const classification = bestStop.labelKey
    ? { label: trStr(lang, bestStop.labelKey), icon: bestStop.labelKey === "lblNeutral" ? "⚖" : "🧪" }
    : classifyPh7Tier(estimatedPh, lang);

  const tier = bestStop.tierOverride || getWarningTierForPh(estimatedPh);
  const similarSubstances = getClosestSubstances(estimatedPh, 3);

  return {
    confident: true,
    estimatedPh,
    rangeText,
    label: classification.label,
    classIcon: classification.icon,
    tier,
    noteOverride: bestStop.noteOverride ? locText(bestStop.noteOverride, lang) : null,
    matchedStop: bestStop,
    similarSubstances,
    detectedRgb: { r, g, b },
    detectedHex,
    detectedName: `${detectedDesc} (${detectedHex})`,
    indicator
  };
}

// ============================================================================
// 2. Account State, Daily Streak (+50 every 3 days), Leaderboard & Rewards
// ============================================================================
function createNewUserAccount(email, authMethod = "email") {
  return {
    email,
    authMethod,
    username: "",
    lang: "tr",
    theme: "light",
    vibrationEnabled: true,
    morningNotifEnabled: true,
    lastMorningNotifDate: "",
    rating: { stars: 0, comment: "" },
    tokens: 0,
    lifetimeTokens: 0,
    scanCount: 0,
    scanHistory: [],
    streakCount: 0,
    lastVisitDate: "",
    lastStreakRewardDate: "",
    welcomeClaimed: false,
    lastDailyGiftDate: "",
    dailyTokensDate: "",
    dailyScanTokens: 0,
    lastRewardedScanAt: 0,
    discoveredIds: [],
    claimedLevels: [1],
    claimedMilestones: [],
    unlockedBadges: [],
    lessonsReadIds: ["asit_baz"],
    viewedElementIds: [],
    quizzesPassedCount: 0,
    safetyReadCount: 0,
    totalQuestsCompleted: 0,
    dailyQuests: { date: "", progress: {}, claimedIds: [] },
    activeIndicatorId: "universal",
    ownedItems: [],
    equipped: {
      shirt: null,
      coat: null,
      eyewear: null,
      gloves: null,
      left_hand: null,
      right_hand: null,
      hair_special: null,
      back: null,
      pet: null,
      background: null
    },
    avatar: {
      gender: "male",
      skinTone: "tone_2",
      faceShape: "oval",
      eyeShape: "almond",
      mouthStyle: "smile",
      hairStyle: "m_fade",
      hairColor: "espresso",
      eyeColor: "brown",
      eyebrowStyle: "natural",
      facialExtra: "none",
      lashes: "natural",
      eyeliner: "none",
      eyeshadow: "none",
      lipColor: "natural",
      blushStyle: "none",
      outfitStyle: "tshirt",
      headAccessory: "none",
      glasses: "none",
      neckAccessory: "none",
      shirtColor: "sky",
      pantsColor: "navy",
      shoeColor: "dark"
    }
  };
}

// Upgrade legacy saved accounts seamlessly
function normalizeUserAccount(user) {
  if (!user.avatar) user.avatar = {};
  if (!user.avatar.gender) user.avatar.gender = "male";
  const validHairs = DATA_SOURCE.AVATAR_OPTIONS.hairStylesByGender[user.avatar.gender] || [];
  if (!validHairs.some((h) => h.id === user.avatar.hairStyle)) {
    user.avatar.hairStyle = validHairs[0] ? validHairs[0].id : "m_fade";
  }
  if (!user.avatar.faceShape) user.avatar.faceShape = "oval";
  if (!user.avatar.eyeShape) user.avatar.eyeShape = "almond";
  if (!user.avatar.mouthStyle) user.avatar.mouthStyle = "smile";
  if (!user.avatar.eyeColor) user.avatar.eyeColor = "brown";
  if (!user.avatar.eyebrowStyle) user.avatar.eyebrowStyle = "natural";
  if (user.avatar.facialExtra === "blush") {
    user.avatar.facialExtra = "none";
    if (!user.avatar.blushStyle) user.avatar.blushStyle = "soft";
  }
  if (!user.avatar.facialExtra) user.avatar.facialExtra = "none";
  if (!user.avatar.lashes) user.avatar.lashes = "natural";
  if (!user.avatar.eyeliner) user.avatar.eyeliner = "none";
  if (!user.avatar.eyeshadow) user.avatar.eyeshadow = "none";
  if (!user.avatar.lipColor) user.avatar.lipColor = "natural";
  if (!user.avatar.blushStyle) user.avatar.blushStyle = "none";
  if (!user.avatar.outfitStyle) user.avatar.outfitStyle = "tshirt";
  if (!user.avatar.headAccessory) user.avatar.headAccessory = "none";
  if (!user.avatar.glasses) user.avatar.glasses = "none";
  if (!user.avatar.neckAccessory) user.avatar.neckAccessory = "none";
  if (!user.avatar.shirtColor) user.avatar.shirtColor = "sky";
  if (!user.avatar.pantsColor) user.avatar.pantsColor = "navy";
  if (!user.avatar.shoeColor) user.avatar.shoeColor = "dark";
  if (typeof user.streakCount !== "number") user.streakCount = 0;
  if (user.morningNotifEnabled === undefined) user.morningNotifEnabled = true;
  if (!Array.isArray(user.scanHistory)) user.scanHistory = [];
  if (!Array.isArray(user.unlockedBadges)) user.unlockedBadges = [];
  if (!Array.isArray(user.lessonsReadIds)) user.lessonsReadIds = ["asit_baz"];
  if (!Array.isArray(user.viewedElementIds)) user.viewedElementIds = [];
  if (typeof user.quizzesPassedCount !== "number") user.quizzesPassedCount = 0;
  if (typeof user.safetyReadCount !== "number") user.safetyReadCount = 0;
  if (typeof user.totalQuestsCompleted !== "number") user.totalQuestsCompleted = 0;
  if (!user.dailyQuests || typeof user.dailyQuests !== "object") {
    user.dailyQuests = { date: "", progress: {}, claimedIds: [] };
  }
  if (!user.equipped) user.equipped = {};
  if (user.equipped.pet === undefined) user.equipped.pet = null;
  if (user.equipped.background === undefined) user.equipped.background = null;
  return user;
}

// ============================================================================
// 2B. Daily Quests (3 Rotating Goals Per Day) & Achievement Badges Engine
// ============================================================================
function getDailyQuestsForDate(dateKey) {
  const pool = DATA_SOURCE.DAILY_QUEST_POOL || [];
  if (pool.length <= 3) return pool;
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const picked = [];
  const used = new Set();
  for (let k = 0; k < 3; k++) {
    let idx = (hash + k * 2) % pool.length;
    while (used.has(idx)) idx = (idx + 1) % pool.length;
    used.add(idx);
    picked.push(pool[idx]);
  }
  return picked;
}

function ensureDailyQuestsForToday(user, nowMs = Date.now()) {
  const today = getLocalDateKey(nowMs);
  if (!user.dailyQuests || user.dailyQuests.date !== today) {
    user.dailyQuests = {
      date: today,
      progress: {
        neutralScans: 0,
        acidScans: 0,
        baseScans: 0,
        lessonsRead: 0,
        quizzesSolved: 0,
        elementsViewed: 0,
        totalScans: 0
      },
      claimedIds: []
    };
  }
  return getDailyQuestsForDate(today);
}

function incrementDailyQuestMetric(user, metric, amount = 1, nowMs = Date.now()) {
  ensureDailyQuestsForToday(user, nowMs);
  user.dailyQuests.progress[metric] = (user.dailyQuests.progress[metric] || 0) + amount;
}

function claimDailyQuestReward(user, questId, nowMs = Date.now()) {
  const todays = ensureDailyQuestsForToday(user, nowMs);
  const quest = todays.find((q) => q.id === questId);
  if (!quest) return { granted: 0, events: [] };
  if (user.dailyQuests.claimedIds.includes(questId)) return { granted: 0, events: [] };
  const progress = user.dailyQuests.progress[quest.metric] || 0;
  if (progress < quest.target) return { granted: 0, events: [] };

  user.dailyQuests.claimedIds.push(questId);
  user.totalQuestsCompleted = (user.totalQuestsCompleted || 0) + 1;
  user.tokens += quest.reward;
  user.lifetimeTokens += quest.reward;

  const events = checkUnlocksAndMilestones(user);
  return { granted: quest.reward, events };
}

function evaluateAchievementBadges(user) {
  const lang = user.lang || "tr";
  const newlyUnlocked = [];
  if (!Array.isArray(user.unlockedBadges)) user.unlockedBadges = [];

  const rules = {
    first_scan: () => (user.scanCount || 0) >= 1,
    streak_7: () => (user.streakCount || 0) >= 7,
    safety_champ: () => (user.safetyReadCount || 0) >= 1,
    chem_master_9: () => (user.lessonsReadIds || []).length >= 3 && (user.quizzesPassedCount || 0) >= 1,
    element_explorer: () => (user.viewedElementIds || []).length >= 5,
    quest_hero: () => (user.totalQuestsCompleted || 0) >= 3
  };

  (DATA_SOURCE.ACHIEVEMENT_BADGES || []).forEach((badge) => {
    if (user.unlockedBadges.includes(badge.id)) return;
    if (rules[badge.id] && rules[badge.id]()) {
      user.unlockedBadges.push(badge.id);
      newlyUnlocked.push({
        icon: badge.icon,
        message: trStr(lang, "badgeUnlockedToast", { name: locText(badge.name, lang) })
      });
    }
  });

  return newlyUnlocked;
}

// Daily Streak Processor: Opening app consecutive days builds streak; every 3 days -> +50 tokens!
function updateDailyStreak(user, nowMs = Date.now()) {
  const today = getLocalDateKey(nowMs);
  const yesterday = getYesterdayDateKey(nowMs);

  if (user.lastVisitDate === today) {
    return { streakUpdated: false, awardedTokens: 0, streakCount: user.streakCount || 1 };
  }

  if (user.lastVisitDate === yesterday) {
    user.streakCount = (user.streakCount || 0) + 1;
  } else {
    user.streakCount = 1;
  }
  user.lastVisitDate = today;

  let awardedTokens = 0;
  const interval = DATA_SOURCE.REWARD_CONFIG.streakIntervalDays;
  if (user.streakCount > 0 && user.streakCount % interval === 0 && user.lastStreakRewardDate !== today) {
    awardedTokens = DATA_SOURCE.REWARD_CONFIG.streakRewardTokens;
    user.tokens += awardedTokens;
    user.lifetimeTokens += awardedTokens;
    user.lastStreakRewardDate = today;
  }

  return { streakUpdated: true, awardedTokens, streakCount: user.streakCount };
}

function buildLeaderboardEntries(storeObj, remoteEntries = []) {
  const entriesMap = new Map();
  const currentAcc = storeObj.currentUserKey ? storeObj.accounts[storeObj.currentUserKey] : null;
  const currentUsernameLower = currentAcc && currentAcc.username ? currentAcc.username.toLowerCase() : "";

  // 1. Add Live Global Leaderboard rows from Netlify Database first
  if (Array.isArray(remoteEntries)) {
    remoteEntries.forEach((row) => {
      if (!row || !row.username) return;
      const key = row.username.toLowerCase();
      entriesMap.set(key, {
        username: row.username,
        scans: Number(row.scans) || 0,
        isCurrentUser: key === currentUsernameLower,
        avatarState: {
          avatar: row.avatar_json && typeof row.avatar_json === "object"
            ? row.avatar_json
            : { gender: "male", skinTone: "tone_2", hairStyle: "m_fade", hairColor: "espresso", eyeColor: "brown", facialExtra: "none" },
          equipped: row.equipped_json && typeof row.equipped_json === "object"
            ? row.equipped_json
            : { shirt: "basic_tshirt" }
        }
      });
    });
  }

  // 2. Merge local device accounts (taking highest scan count so local progress is always fresh)
  Object.entries(storeObj.accounts || {}).forEach(([email, acc]) => {
    if (!acc || !acc.username) return;
    normalizeUserAccount(acc);
    const key = acc.username.toLowerCase();
    const prev = entriesMap.get(key);
    entriesMap.set(key, {
      username: acc.username,
      scans: Math.max(acc.scanCount || 0, prev ? prev.scans : 0),
      isCurrentUser: email === storeObj.currentUserKey,
      avatarState: acc
    });
  });

  // 3. Add starter rivals only if global/local board has fewer than 5 competitors
  if (entriesMap.size < 5) {
    DATA_SOURCE.LEADERBOARD_RIVALS.forEach((rival) => {
      const key = rival.username.toLowerCase();
      if (entriesMap.has(key)) return;
      entriesMap.set(key, {
        username: rival.username,
        scans: rival.scans,
        isCurrentUser: false,
        avatarState: {
          avatar: {
            gender: rival.gender,
            skinTone: rival.skinTone,
            hairStyle: rival.hairStyle,
            hairColor: rival.hairColor,
            eyeColor: "brown",
            facialExtra: "none"
          },
          equipped: {
            shirt: "basic_tshirt",
            coat: rival.coat || null
          }
        }
      });
    });
  }

  const entries = Array.from(entriesMap.values());
  entries.sort((a, b) => {
    if (b.scans !== a.scans) return b.scans - a.scans;
    return a.isCurrentUser ? -1 : 1;
  });
  return entries;
}

function getLevelInfo(lifetimeTokens) {
  const levels = DATA_SOURCE.LEVELS;
  let current = levels[0];
  let next = null;
  for (let i = 0; i < levels.length; i++) {
    if (lifetimeTokens >= levels[i].minTokens) {
      current = levels[i];
      next = levels[i + 1] || null;
    }
  }
  let progressPct = 100;
  if (next) {
    progressPct = Math.max(0, Math.min(100, ((lifetimeTokens - current.minTokens) / (next.minTokens - current.minTokens)) * 100));
  }
  return { current, next, progressPct };
}

function checkUnlocksAndMilestones(state) {
  const lang = state.lang || "tr";
  const events = [];

  for (const ms of DATA_SOURCE.MILESTONES) {
    if (state.claimedMilestones.includes(ms.id)) continue;
    const value = ms.type === "scans" ? state.scanCount : state.discoveredIds.length;
    if (value >= ms.target) {
      state.claimedMilestones.push(ms.id);
      state.tokens += ms.giftTokens;
      state.lifetimeTokens += ms.giftTokens;
      events.push({ icon: "🏆", message: `${locText(ms.title, lang)}! +${ms.giftTokens} 🪙` });
    }
  }

  for (const lv of DATA_SOURCE.LEVELS) {
    if (lv.level <= 1) continue;
    if (state.lifetimeTokens >= lv.minTokens && !state.claimedLevels.includes(lv.level)) {
      state.claimedLevels.push(lv.level);
      const bonusTokens = lv.giftTokens || 0;
      let bonusItemText = "";
      if (lv.giftItemId) {
        const giftItem = DATA_SOURCE.SHOP_ITEMS.find((i) => i.id === lv.giftItemId);
        if (giftItem && !state.ownedItems.includes(giftItem.id)) {
          state.ownedItems.push(giftItem.id);
          if (!state.equipped[giftItem.slot]) state.equipped[giftItem.slot] = giftItem.id;
          bonusItemText = ` + ${locText(giftItem.name, lang)}`;
        }
      }
      state.tokens += bonusTokens;
      events.push({ icon: "🆙", message: `${trStr(lang, "levelLabel")} ${lv.level} (${locText(lv.title, lang)}): +${bonusTokens} 🪙${bonusItemText}!` });
    }
  }

  // Evaluate newly unlocked Achievement Badges
  const badgeEvents = evaluateAchievementBadges(state);
  badgeEvents.forEach((b) => events.push(b));
  return events;
}

function applyScanOutcome(state, match, nowMs = Date.now()) {
  const cfg = DATA_SOURCE.REWARD_CONFIG;
  const today = getLocalDateKey(nowMs);
  if (state.dailyTokensDate !== today) {
    state.dailyTokensDate = today;
    state.dailyScanTokens = 0;
  }

  if (!match.confident) {
    return { grantedTokens: 0, baseTokens: 0, discoveryBonus: 0, discoveredSubstance: null, reason: "low_confidence", waitSeconds: 0, events: [] };
  }

  state.scanCount += 1;

  // Record valid scan into user's Past Scans history
  if (!Array.isArray(state.scanHistory)) state.scanHistory = [];
  const phCat = match.estimatedPh < 6.5 ? "acidic" : match.estimatedPh > 7.5 ? "basic" : "neutral";
  incrementDailyQuestMetric(state, "totalScans", 1, nowMs);
  if (phCat === "acidic") incrementDailyQuestMetric(state, "acidScans", 1, nowMs);
  else if (phCat === "basic") incrementDailyQuestMetric(state, "baseScans", 1, nowMs);
  else incrementDailyQuestMetric(state, "neutralScans", 1, nowMs);

  state.scanHistory.unshift({
    ph: Number(match.estimatedPh.toFixed(1)),
    rangeText: match.rangeText,
    category: phCat,
    label: match.label,
    detectedHex: match.detectedHex,
    detectedName: match.detectedName,
    indicatorId: match.indicator ? match.indicator.id : "universal",
    timestamp: nowMs
  });
  if (state.scanHistory.length > 100) state.scanHistory.length = 100;

  if (match.tier === "danger") {
    return { grantedTokens: 0, baseTokens: 0, discoveryBonus: 0, discoveredSubstance: null, reason: "danger_safety_badge", waitSeconds: 0, events: checkUnlocksAndMilestones(state) };
  }

  const elapsed = nowMs - (state.lastRewardedScanAt || 0);
  if (state.lastRewardedScanAt > 0 && elapsed < cfg.cooldownSeconds * 1000) {
    return { grantedTokens: 0, baseTokens: 0, discoveryBonus: 0, discoveredSubstance: null, reason: "cooldown", waitSeconds: Math.ceil((cfg.cooldownSeconds * 1000 - elapsed) / 1000), events: checkUnlocksAndMilestones(state) };
  }

  if (state.dailyScanTokens >= cfg.dailyCapTokens) {
    return { grantedTokens: 0, baseTokens: 0, discoveryBonus: 0, discoveredSubstance: null, reason: "daily_cap", waitSeconds: 0, events: checkUnlocksAndMilestones(state) };
  }

  let baseTokens = cfg.neutralTokens;
  if (match.estimatedPh < 6.5) baseTokens = cfg.acidicTokens;
  else if (match.estimatedPh > 7.5) baseTokens = cfg.basicTokens;

  let discoveredSubstance = null;
  let discoveryBonus = 0;
  if (match.similarSubstances && match.similarSubstances.length > 0) {
    const primary = match.similarSubstances[0];
    if (!state.discoveredIds.includes(primary.id)) {
      state.discoveredIds.push(primary.id);
      discoveredSubstance = primary;
      discoveryBonus = cfg.newSubstanceBonus;
    } else {
      const secondary = match.similarSubstances[1];
      if (secondary && secondary.ph >= 2.0 && secondary.ph <= 12.0 && Math.abs(secondary.ph - match.estimatedPh) <= 0.75 && !state.discoveredIds.includes(secondary.id)) {
        state.discoveredIds.push(secondary.id);
        discoveredSubstance = secondary;
        discoveryBonus = cfg.newSubstanceBonus;
      }
    }
  }

  const grantedTokens = Math.min(baseTokens + discoveryBonus, cfg.dailyCapTokens - state.dailyScanTokens);
  state.tokens += grantedTokens;
  state.lifetimeTokens += grantedTokens;
  state.dailyScanTokens += grantedTokens;
  state.lastRewardedScanAt = nowMs;

  return { grantedTokens, baseTokens, discoveryBonus, discoveredSubstance, reason: "rewarded", waitSeconds: 0, events: checkUnlocksAndMilestones(state) };
}

function claimSafetyBadge(state, nowMs = Date.now()) {
  const cfg = DATA_SOURCE.REWARD_CONFIG;
  const today = getLocalDateKey(nowMs);
  if (state.dailyTokensDate !== today) {
    state.dailyTokensDate = today;
    state.dailyScanTokens = 0;
  }
  const elapsed = nowMs - (state.lastRewardedScanAt || 0);
  if (state.lastRewardedScanAt > 0 && elapsed < cfg.cooldownSeconds * 1000) return { granted: 0, reason: "cooldown" };
  if (state.dailyScanTokens >= cfg.dailyCapTokens) return { granted: 0, reason: "daily_cap" };

  const granted = Math.min(cfg.safetyBadgeTokens, cfg.dailyCapTokens - state.dailyScanTokens);
  state.tokens += granted;
  state.lifetimeTokens += granted;
  state.dailyScanTokens += granted;
  state.lastRewardedScanAt = nowMs;
  state.safetyReadCount = (state.safetyReadCount || 0) + 1;
  return { granted, reason: "claimed", events: checkUnlocksAndMilestones(state) };
}

// ============================================================================
// 3. Niche Studio Gender-Tailored Layered SVG Character Builder
// ============================================================================
function shadeHairHex(hex, amount) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || "#4E342E");
  if (!m) return hex || "#3E2723";
  const num = parseInt(m[1], 16);
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((num >> 16) & 255) * (1 + amount));
  const g = clamp(((num >> 8) & 255) * (1 + amount));
  const b = clamp((num & 255) * (1 + amount));
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function buildHairDefs(hairCol) {
  const uid = (hairCol.id || "def").replace(/[^a-z0-9_]/gi, "");
  const base = hairCol.hex || "#4E342E";
  const hi = hairCol.highlight || shadeHairHex(base, 0.25);
  const deep = shadeHairHex(base, -0.28);
  const deeper = shadeHairHex(base, -0.42);
  if (hairCol.splitHex) {
    const baseR = hairCol.splitHex;
    const deepR = shadeHairHex(baseR, -0.22);
    return `
      <defs>
        <linearGradient id="hairMainGrad_${uid}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="49.5%" stop-color="${base}"/>
          <stop offset="50.5%" stop-color="${baseR}"/>
        </linearGradient>
        <linearGradient id="hairBackGrad_${uid}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="49.5%" stop-color="${deep}"/>
          <stop offset="50.5%" stop-color="${deepR}"/>
        </linearGradient>
        <linearGradient id="hairSheenGrad_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
          <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
      </defs>`;
  }
  return `
    <defs>
      <linearGradient id="hairMainGrad_${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${deep}"/>
        <stop offset="28%" stop-color="${base}"/>
        <stop offset="68%" stop-color="${hi}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="${deep}"/>
      </linearGradient>
      <linearGradient id="hairBackGrad_${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${deeper}"/>
        <stop offset="45%" stop-color="${deep}"/>
        <stop offset="100%" stop-color="${deeper}"/>
      </linearGradient>
      <linearGradient id="hairSheenGrad_${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${hi}" stop-opacity="0"/>
        <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="${hi}" stop-opacity="0"/>
      </linearGradient>
    </defs>`;
}

function renderHumanHair(styleId, hairCol, part) {
  const uid = (hairCol.id || "def").replace(/[^a-z0-9_]/gi, "");
  const main = `url(#hairMainGrad_${uid})`;
  const backFill = `url(#hairBackGrad_${uid})`;
  const hi = hairCol.highlight || shadeHairHex(hairCol.hex, 0.25);
  const deep = shadeHairHex(hairCol.hex, -0.34);
  const crownSheen = `<path d="M92 52 Q106 44 120 47 Q134 44 148 52 Q134 50 120 52 Q106 50 92 52 Z" fill="url(#hairSheenGrad_${uid})"/>`;

  // ==================== BACK HAIR LAYER (Rendered BEHIND neck, shirt, coat & head!) ====================
  if (part === "back") {
    if (styleId === "f_wavy") {
      return `
        <path d="M74 74 C64 106 60 144 68 178 C74 172 78 164 81 182 C88 172 95 166 102 178 C110 168 118 166 120 176 C122 166 130 168 138 178 C145 166 152 172 159 182 C162 164 166 172 172 178 C180 144 176 106 166 74 C158 42 82 42 74 74 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M72 108 Q66 132 74 162 M82 118 Q77 146 84 172 M168 108 Q174 132 166 162 M158 118 Q163 146 156 172" fill="none" stroke="${hi}" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>`;
    }
    if (styleId === "f_wolfcut") {
      return `
        <path d="M74 70 C62 96 58 124 64 148 L75 138 L72 164 L85 152 L90 172 L106 160 L120 170 L134 160 L150 172 L155 152 L168 164 L165 138 L176 148 C182 124 178 96 166 70 C158 40 82 40 74 70 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M68 114 L76 144 M80 128 L88 158 M172 114 L164 144 M160 128 L152 158" fill="none" stroke="${hi}" stroke-width="1.5" stroke-linecap="round" opacity="0.48"/>`;
    }
    if (styleId === "f_hime") {
      return `
        <path d="M74 74 C68 118 68 158 72 188 L88 184 L104 190 L120 185 L136 190 L152 184 L168 188 C172 158 172 118 166 74 C158 42 82 42 74 74 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.3"/>
        <path d="M78 122 L76 178 M88 128 L87 180 M162 122 L164 178 M152 128 L153 180" fill="none" stroke="${hi}" stroke-width="1.4" stroke-linecap="round" opacity="0.4"/>`;
    }
    if (styleId === "f_twintails") {
      return `
        <path d="M84 58 C56 54 44 96 48 144 C50 162 56 178 62 186 C65 170 68 156 71 172 C76 148 78 116 82 88 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.3"/>
        <path d="M156 58 C184 54 196 96 192 144 C190 162 184 178 178 186 C175 170 172 156 169 172 C164 148 162 116 158 88 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.3"/>
        <path d="M64 82 Q54 120 58 162 M176 82 Q186 120 182 162" fill="none" stroke="${hi}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
        <path d="M76 58 L84 54 L86 64 L78 66 Z M164 58 L156 54 L154 64 L162 66 Z" fill="#EC4899"/>`;
    }
    if (styleId === "f_curtain") {
      return `
        <path d="M74 76 C66 112 66 148 74 180 C82 170 88 176 96 184 C106 174 114 174 120 180 C126 174 134 174 144 184 C152 176 158 170 166 180 C174 148 174 112 166 76 C158 42 82 42 74 76 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.3"/>
        <path d="M74 110 Q72 142 78 170 M84 124 Q82 150 88 174 M166 110 Q168 142 162 170 M156 124 Q158 150 152 174" fill="none" stroke="${hi}" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>`;
    }
    if (styleId === "f_ponytail") {
      return `
        <path d="M144 58 C176 46 196 76 192 122 C190 140 184 156 176 164 C174 148 170 144 166 154 C168 128 164 102 150 84 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.3"/>
        <path d="M164 66 Q184 96 178 144 M172 78 Q186 106 182 138" fill="none" stroke="${hi}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
        <ellipse cx="152" cy="64" rx="6" ry="8" fill="#EC4899" stroke="#BE185D" stroke-width="1.2"/>`;
    }
    if (styleId === "f_spacebuns") {
      return `
        <circle cx="80" cy="48" r="18" fill="${backFill}" stroke="${deep}" stroke-width="1.4"/>
        <circle cx="160" cy="48" r="18" fill="${backFill}" stroke="${deep}" stroke-width="1.4"/>
        <path d="M68 44 Q80 34 92 44 M71 54 Q80 46 89 54 M148 44 Q160 34 172 44 M151 54 Q160 46 169 54" fill="none" stroke="${hi}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>`;
    }
    if (styleId === "f_braids") {
      return `
        <g fill="${backFill}" stroke="${deep}" stroke-width="1.2">
          <path d="M74 100 Q82 108 74 118 Q66 108 74 100 Z"/><path d="M80 112 Q88 120 80 130 Q72 120 80 112 Z"/>
          <path d="M74 124 Q82 132 74 142 Q66 132 74 124 Z"/><path d="M80 136 Q87 144 79 154 Q72 144 80 136 Z"/>
          <path d="M75 148 Q82 156 76 166 Q69 156 75 148 Z"/>
          <path d="M72 168 L77 184 L82 168 Z"/>
          <path d="M166 100 Q158 108 166 118 Q174 108 166 100 Z"/><path d="M160 112 Q152 120 160 130 Q168 120 160 112 Z"/>
          <path d="M166 124 Q158 132 166 142 Q174 132 166 124 Z"/><path d="M160 136 Q153 144 161 154 Q168 144 160 136 Z"/>
          <path d="M165 148 Q158 156 164 166 Q171 156 165 148 Z"/>
          <path d="M158 168 L163 184 L168 168 Z"/>
        </g>
        <rect x="71" y="164" width="12" height="4" rx="2" fill="#EC4899"/>
        <rect x="157" y="164" width="12" height="4" rx="2" fill="#EC4899"/>`;
    }
    if (styleId === "f_bob") {
      return `
        <path d="M75 78 C68 104 70 128 84 142 L98 138 L120 142 L142 138 L156 142 C170 128 172 104 165 78 C158 44 82 44 75 78 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.3"/>
        <path d="M76 102 Q76 122 86 136 M164 102 Q164 122 154 136" fill="none" stroke="${hi}" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>`;
    }
    if (styleId === "f_bun") {
      return `
        <circle cx="120" cy="35" r="19" fill="${backFill}" stroke="${deep}" stroke-width="1.4"/>
        <path d="M107 31 Q120 22 133 31 M110 39 Q120 33 130 39" fill="none" stroke="${hi}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
        <path d="M104 45 Q120 51 136 45" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>`;
    }
    if (styleId === "f_afro") {
      return `
        <g fill="${backFill}" stroke="${deep}" stroke-width="1.2">
          <circle cx="120" cy="74" r="49"/>
          <circle cx="74" cy="84" r="22"/><circle cx="166" cy="84" r="22"/>
          <circle cx="78" cy="54" r="21"/><circle cx="162" cy="54" r="21"/>
          <circle cx="96" cy="38" r="21"/><circle cx="144" cy="38" r="21"/>
          <circle cx="120" cy="33" r="22"/>
        </g>
        <path d="M84 44 Q92 38 98 44 M142 44 Q148 38 156 44 M72 78 Q68 86 76 90 M168 78 Q172 86 164 90" fill="none" stroke="${hi}" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>`;
    }
    if (styleId === "m_mullet") {
      return `
        <path d="M82 90 L74 134 L84 128 L86 144 L102 136 L120 144 L138 136 L154 144 L156 128 L166 134 L158 90 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M84 114 L82 134 M156 114 L158 134" fill="none" stroke="${hi}" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/>`;
    }
    if (styleId === "m_wolfcut") {
      return `
        <path d="M77 78 L69 136 L82 126 L88 144 L104 134 L120 144 L136 134 L152 144 L158 126 L171 136 L163 78 Z" fill="${backFill}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>`;
    }
    if (styleId === "m_manbun") {
      return `
        <circle cx="120" cy="35" r="14" fill="${backFill}" stroke="${deep}" stroke-width="1.3"/>
        <path d="M111 32 Q120 26 129 32" fill="none" stroke="${hi}" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>
        <path d="M109 42 Q120 46 131 42" fill="none" stroke="#18181B" stroke-width="3" stroke-linecap="round"/>`;
    }
    return "";
  }

  // ==================== FRONT HAIR LAYER (Natural hairline, forehead shadow, strands & sheen!) ====================
  const foreheadShadow = `<path d="M84 78 C88 60 104 56 120 58 C136 56 152 60 156 78 C144 67 132 64 120 65 C108 64 96 67 84 78 Z" fill="rgba(15,23,42,0.12)"/>`;

  if (styleId === "f_wavy") {
    return `
      ${foreheadShadow}
      <path d="M76 112 C73 82 78 46 102 38 C110 35 117 37 120 42 C123 37 130 35 138 38 C162 46 167 82 164 112 C161 92 155 72 144 63 C134 56 126 56 120 61 C114 56 106 56 96 63 C85 72 79 92 76 112 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M82 88 Q80 106 86 122 M158 88 Q160 106 154 122" fill="none" stroke="${main}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M120 42 L120 59" stroke="${deep}" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
      <path d="M90 54 Q104 45 116 51 M124 51 Q136 45 150 54" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
      ${crownSheen}`;
  }
  if (styleId === "f_wolfcut") {
    return `
      ${foreheadShadow}
      <path d="M74 106 C74 52 94 36 120 36 C146 36 166 52 166 106 L158 86 L152 98 L146 72 L135 80 L125 63 L118 76 L110 64 L98 80 L90 72 L86 98 L80 86 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M92 50 Q108 42 119 49 M122 49 Q134 42 148 50" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.58"/>
      ${crownSheen}`;
  }
  if (styleId === "f_hime") {
    return `
      ${foreheadShadow}
      <path d="M75 118 L76 60 C79 40 98 36 120 36 C142 36 161 40 164 60 L165 118 L155 115 L153 72 L134 71 L130 64 L126 71 L114 71 L110 64 L106 71 L87 72 L85 115 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M92 52 Q120 45 148 52" fill="none" stroke="${hi}" stroke-width="2.2" stroke-linecap="round" opacity="0.58"/>
      ${crownSheen}`;
  }
  if (styleId === "f_twintails") {
    return `
      ${foreheadShadow}
      <path d="M78 96 C78 50 96 38 120 38 C144 38 162 50 162 96 L153 74 L142 66 L133 75 L122 61 L112 75 L100 66 L87 74 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M94 50 Q120 43 146 50" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "f_curtain") {
    return `
      ${foreheadShadow}
      <path d="M76 112 C75 56 94 38 120 38 C146 38 165 56 164 112 C158 92 152 76 138 64 C130 58 124 55 120 53 C116 55 110 58 102 64 C88 76 82 92 76 112 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M120 41 L120 55" stroke="${deep}" stroke-width="1.5" opacity="0.7"/>
      <path d="M88 64 Q102 52 117 50 M123 50 Q138 52 152 64" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.58"/>
      ${crownSheen}`;
  }
  if (styleId === "f_ponytail" || styleId === "f_bun" || styleId === "f_spacebuns" || styleId === "f_braids") {
    return `
      ${foreheadShadow}
      <path d="M79 88 C79 50 97 39 120 39 C143 39 161 50 161 88 C152 70 138 61 120 60 C102 61 88 70 79 88 Z" fill="${main}" stroke="${deep}" stroke-width="1.2"/>
      <path d="M82 86 Q80 100 84 110 M158 86 Q160 100 156 110" fill="none" stroke="${main}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M96 52 Q120 45 144 52" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "f_bob") {
    return `
      ${foreheadShadow}
      <path d="M75 110 C75 54 94 39 120 39 C146 39 165 54 165 110 C156 84 148 68 134 62 C122 57 108 61 95 68 C85 75 80 90 75 110 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M104 42 L106 58" stroke="${deep}" stroke-width="1.4" opacity="0.65"/>
      <path d="M90 56 Q116 45 148 56" fill="none" stroke="${hi}" stroke-width="1.9" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "f_pixie") {
    return `
      ${foreheadShadow}
      <path d="M79 86 C78 46 98 36 122 37 C146 38 162 50 161 82 L152 68 L138 62 L126 67 L112 60 L96 74 L89 67 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M96 48 Q118 41 142 49" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.58"/>
      ${crownSheen}`;
  }
  if (styleId === "f_afro") {
    return `
      <path d="M82 80 C84 56 101 46 120 46 C139 46 156 56 158 80 C146 65 134 62 120 62 C106 62 94 65 82 80 Z" fill="${main}" stroke="${deep}" stroke-width="1.1"/>
      <path d="M96 56 Q108 50 120 55 Q132 50 144 56" fill="none" stroke="${hi}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>`;
  }
  if (styleId === "m_mullet") {
    return `
      ${foreheadShadow}
      <path d="M81 84 C80 44 98 35 120 35 C144 35 160 46 159 84 L151 65 L140 72 L128 60 L118 71 L106 61 L94 71 L87 65 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M94 48 Q120 40 146 48" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "m_middlepart") {
    return `
      ${foreheadShadow}
      <path d="M79 92 C78 46 96 36 120 37 C144 36 162 46 161 92 C152 74 140 62 120 55 C100 62 88 74 79 92 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M120 40 L120 56" stroke="${deep}" stroke-width="1.6" opacity="0.72"/>
      <path d="M90 54 Q104 45 117 49 M123 49 Q136 45 150 54" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "m_wolfcut") {
    return `
      ${foreheadShadow}
      <path d="M77 96 C77 45 96 34 120 34 C144 34 163 45 163 96 L154 74 L144 82 L134 64 L120 74 L106 64 L96 82 L86 74 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M92 48 Q120 40 148 48" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "m_emo") {
    return `
      ${foreheadShadow}
      <path d="M77 96 C77 42 98 33 122 34 C146 36 163 48 163 90 L153 72 L136 74 L112 84 L94 90 L86 78 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M92 48 Q122 40 148 56 M102 62 Q122 60 138 66" fill="none" stroke="${hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "m_spiky") {
    return `
      ${foreheadShadow}
      <path d="M80 84 L72 56 L90 50 L87 30 L107 42 L120 22 L134 42 L154 30 L150 52 L168 58 L160 84 L148 64 L134 68 L120 58 L106 68 L92 64 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M94 50 L108 42 M120 30 L124 44 M146 50 L134 42" fill="none" stroke="${hi}" stroke-width="1.6" stroke-linecap="round" opacity="0.55"/>`;
  }
  if (styleId === "m_manbun") {
    return `
      ${foreheadShadow}
      <path d="M82 82 C82 48 98 40 120 40 C142 40 158 48 158 82 C146 64 94 64 82 82 Z" fill="${main}" stroke="${deep}" stroke-width="1.2"/>
      ${crownSheen}`;
  }
  if (styleId === "m_dreads") {
    return `
      <g fill="${main}" stroke="${deep}" stroke-width="1.2">
        <rect x="81" y="48" width="9.5" height="38" rx="4.5" transform="rotate(14 86 64)"/>
        <rect x="94" y="41" width="9.5" height="35" rx="4.5" transform="rotate(6 98 58)"/>
        <rect x="108" y="38" width="9.5" height="31" rx="4.5"/>
        <rect x="122" y="38" width="9.5" height="31" rx="4.5"/>
        <rect x="136" y="41" width="9.5" height="35" rx="4.5" transform="rotate(-6 140 58)"/>
        <rect x="149" y="48" width="9.5" height="38" rx="4.5" transform="rotate(-14 152 64)"/>
      </g>`;
  }
  if (styleId === "m_buzz") {
    return `<path d="M85 78 C85 49 100 43 120 43 C140 43 155 49 155 78 C146 64 134 61 120 61 C106 61 94 64 85 78 Z" fill="${main}" opacity="0.9"/>`;
  }
  if (styleId === "m_waves") {
    return `
      ${foreheadShadow}
      <path d="M79 86 C77 45 98 34 122 36 C148 38 164 50 161 86 L151 66 L138 70 L124 59 L109 67 L94 65 L86 76 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M92 48 Q112 38 134 48 M102 56 Q118 50 138 56" fill="none" stroke="${hi}" stroke-width="1.9" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "m_sweep") {
    return `
      ${foreheadShadow}
      <path d="M79 86 C78 50 96 38 124 38 C150 38 162 52 161 86 C150 64 124 58 96 68 C87 72 83 78 79 86 Z" fill="${main}" stroke="${deep}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M94 52 Q122 42 148 54" fill="none" stroke="${hi}" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      ${crownSheen}`;
  }
  if (styleId === "m_curly") {
    return `
      <g fill="${main}" stroke="${deep}" stroke-width="1.1">
        <circle cx="91" cy="59" r="13.5"/><circle cx="106" cy="48" r="14.5"/>
        <circle cx="122" cy="45" r="15"/><circle cx="137" cy="49" r="14"/>
        <circle cx="149" cy="60" r="13"/>
      </g>
      <path d="M98 46 Q106 41 112 46 M120 41 Q128 38 134 44" fill="none" stroke="${hi}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>`;
  }
  // Default m_fade (Modern Fade)
  return `
    ${foreheadShadow}
    <path d="M82 82 C82 47 98 38 120 38 C142 38 158 47 158 82 C149 65 136 59 120 59 C104 59 91 65 82 82 Z" fill="${main}" stroke="${deep}" stroke-width="1.2"/>
    <path d="M96 49 Q120 42 144 49" fill="none" stroke="${hi}" stroke-width="1.9" stroke-linecap="round" opacity="0.55"/>
    ${crownSheen}`;
}

function renderHumanFaceFeatures(avatar, hairColHex, skin, mood) {
  const isFemale = avatar.gender === "female";
  const eyeObj =
    DATA_SOURCE.AVATAR_OPTIONS.eyeColors.find((e) => e.id === avatar.eyeColor) ||
    DATA_SOURCE.AVATAR_OPTIONS.eyeColors[0];
  const leftIris = eyeObj.hex;
  const rightIris = eyeObj.rightHex || eyeObj.hex;

  // Eyebrow Styles (natural, arched, thick, straight, slit)
  const browStyle = avatar.eyebrowStyle || "natural";
  let browsSvg = "";
  if (mood === "danger_alert") {
    browsSvg = `<path d="M95 71 L112 76 M145 71 L128 76" fill="none" stroke="${hairColHex}" stroke-width="3" stroke-linecap="round"/>`;
  } else if (mood === "puzzled") {
    browsSvg = `<path d="M95 73 L112 75 M128 73 Q137 67 145 72" fill="none" stroke="${hairColHex}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (browStyle === "arched") {
    browsSvg = `<path d="M94 74 Q103 66 112 72 M128 72 Q137 66 146 74" fill="none" stroke="${hairColHex}" stroke-width="2.2" stroke-linecap="round"/>`;
  } else if (browStyle === "thick") {
    browsSvg = `<path d="M93 73 Q103 69 113 73 M127 73 Q137 69 147 73" fill="none" stroke="${hairColHex}" stroke-width="3.8" stroke-linecap="round"/>`;
  } else if (browStyle === "straight") {
    browsSvg = `<path d="M94 72 L113 72 M127 72 L146 72" fill="none" stroke="${hairColHex}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (browStyle === "slit") {
    browsSvg = `
      <path d="M94 73 Q103 70 113 73 M127 73 Q137 70 146 73" fill="none" stroke="${hairColHex}" stroke-width="3" stroke-linecap="round"/>
      <line x1="140" y1="68" x2="137" y2="76" stroke="${skin.main}" stroke-width="2.2"/>`;
  } else {
    browsSvg = isFemale
      ? `<path d="M95 73 Q104 69 112 72 M128 72 Q136 69 145 73" fill="none" stroke="${hairColHex}" stroke-width="2.1" stroke-linecap="round"/>`
      : `<path d="M94 73 Q104 71 113 73 M127 73 Q136 71 146 73" fill="none" stroke="${hairColHex}" stroke-width="3" stroke-linecap="round"/>`;
  }

  // Eyeshadow Layer (bold, clearly visible eyelid shading + shimmer)
  const shadowObj =
    (DATA_SOURCE.AVATAR_OPTIONS.eyeshadowColors || []).find((s) => s.id === avatar.eyeshadow);
  let eyeshadowSvg = "";
  if (shadowObj && shadowObj.id !== "none" && mood !== "happy_neutral") {
    const shimmerDots = shadowObj.shimmer
      ? `<circle cx="99" cy="78.5" r="1.1" fill="#FFF"/><circle cx="105" cy="77.5" r="1" fill="#FFF"/><circle cx="110" cy="79" r="0.8" fill="#FFF"/><circle cx="130" cy="79" r="0.8" fill="#FFF"/><circle cx="135" cy="77.5" r="1" fill="#FFF"/><circle cx="141" cy="78.5" r="1.1" fill="#FFF"/>`
      : "";
    eyeshadowSvg = `
      <g opacity="0.72">
        <path d="M93 82 Q104 72 114 82 Q104 79 93 82 Z" fill="${shadowObj.hex}"/>
        <path d="M126 82 Q136 72 147 82 Q136 79 126 82 Z" fill="${shadowObj.hex}"/>
        <ellipse cx="104" cy="80.5" rx="9.5" ry="4.8" fill="${shadowObj.hex}" opacity="0.55"/>
        <ellipse cx="136" cy="80.5" rx="9.5" ry="4.8" fill="${shadowObj.hex}" opacity="0.55"/>
        ${shimmerDots}
      </g>`;
  }

  // Eyelash Styles (natural, wispy, doll, manga, dramatic)
  const lashId = avatar.lashes || "natural";
  let lashesSvg = "";
  if (mood !== "happy_neutral") {
    if (lashId === "wispy") {
      lashesSvg = `
        <path d="M95 81 Q104 76 112 81 M94 80 L89 75.5 M98 78.5 L95 74 M104 77.5 L104 73.5" fill="none" stroke="#09090B" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M128 81 Q136 76 145 81 M146 80 L151 75.5 M142 78.5 L145 74 M136 77.5 L136 73.5" fill="none" stroke="#09090B" stroke-width="1.8" stroke-linecap="round"/>`;
    } else if (lashId === "doll") {
      lashesSvg = `
        <path d="M95 81 Q104 76 112 81 M94 80 L90 75 M99 78 L97 73 M104 77 L104 72 M109 78 L111 74 M98 87.5 L97 90 M104 88 L104 90.5 M110 87.5 L111 90" fill="none" stroke="#09090B" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M128 81 Q136 76 145 81 M146 80 L150 75 M141 78 L143 73 M136 77 L136 72 M131 78 L129 74 M142 87.5 L143 90 M136 88 L136 90.5 M130 87.5 L129 90" fill="none" stroke="#09090B" stroke-width="1.6" stroke-linecap="round"/>`;
    } else if (lashId === "manga") {
      lashesSvg = `
        <polygon points="94,80 88,74 97,78" fill="#09090B"/><polygon points="102,77 104,71 106,77" fill="#09090B"/><polygon points="109,79 113,74 111,81" fill="#09090B"/>
        <polygon points="103,88 104,91.5 105,88" fill="#09090B"/>
        <polygon points="146,80 152,74 143,78" fill="#09090B"/><polygon points="138,77 136,71 134,77" fill="#09090B"/><polygon points="131,79 127,74 129,81" fill="#09090B"/>
        <polygon points="137,88 136,91.5 135,88" fill="#09090B"/>`;
    } else if (lashId === "dramatic") {
      lashesSvg = `
        <path d="M87 74 L95 79 Q104 74.5 113 81 L111 82 Q104 77.5 94 82 Z" fill="#09090B"/>
        <path d="M153 74 L145 79 Q136 74.5 127 81 L129 82 Q136 77.5 146 82 Z" fill="#09090B"/>`;
    } else {
      lashesSvg = isFemale
        ? `<path d="M95 81 Q104 77 112 81 M94 81 L91 78 M128 81 Q136 77 145 81 M146 81 L149 78" fill="none" stroke="#111827" stroke-width="1.9" stroke-linecap="round"/>`
        : `<path d="M96 81 Q104 78 111 81 M129 81 Q136 78 144 81" fill="none" stroke="#111827" stroke-width="1.7" stroke-linecap="round"/>`;
    }
  }

  // Eyeliner Layer (6 distinct styles)
  const linerId = avatar.eyeliner || "none";
  let eyelinerSvg = "";
  if (mood !== "happy_neutral") {
    if (linerId === "subtle") {
      eyelinerSvg = `<path d="M95.5 81.5 Q104 77 112.5 81.5 M127.5 81.5 Q136 77 144.5 81.5" fill="none" stroke="#09090B" stroke-width="2.4" stroke-linecap="round"/>`;
    } else if (linerId === "winged") {
      eyelinerSvg = `
        <path d="M88 76 L96 80 Q104 75.5 112.5 81.5" fill="none" stroke="#09090B" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M152 76 L144 80 Q136 75.5 127.5 81.5" fill="none" stroke="#09090B" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (linerId === "graphic") {
      eyelinerSvg = `
        <path d="M89 76.5 L96.5 80.5 Q104 76 112 81.5 M91 74 Q103 69.5 112 74.5" fill="none" stroke="#09090B" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M151 76.5 L143.5 80.5 Q136 76 128 81.5 M128 74.5 Q137 69.5 149 74" fill="none" stroke="#09090B" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (linerId === "underliner") {
      eyelinerSvg = `
        <path d="M90 77 L96 80.5 Q104 76 112 81.5 M95 86 Q104 90 112 86.5" fill="none" stroke="#09090B" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M150 77 L144 80.5 Q136 76 128 81.5 M128 86.5 Q136 90 145 86" fill="none" stroke="#09090B" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (linerId === "smoky") {
      eyelinerSvg = `
        <ellipse cx="104" cy="83" rx="9" ry="6.2" fill="none" stroke="#18181B" stroke-width="2.8" opacity="0.65"/>
        <ellipse cx="136" cy="83" rx="9" ry="6.2" fill="none" stroke="#18181B" stroke-width="2.8" opacity="0.65"/>
        <path d="M89 78 L96 81 Q104 76.5 112 81.5 M151 78 L144 81 Q136 76.5 128 81.5" fill="none" stroke="#09090B" stroke-width="2.6" stroke-linecap="round"/>`;
    }
  }

  // 6 Distinct Eye Shapes (almond, siren, doe, sleepy, fox, wink) with multi-layered glossy iris!
  const eyeShape = avatar.eyeShape || "almond";
  const renderOneEye = (cx, irisHex, isRight) => {
    if (eyeShape === "wink" && isRight) {
      return `<path d="M128 83.5 Q136 78 144 83.5" fill="none" stroke="#09090B" stroke-width="2.8" stroke-linecap="round"/>`;
    }
    let rx = 7.2, ry = 5.0, irisR = 4.1, tilt = 0, lidCut = "";
    if (eyeShape === "siren") {
      rx = 7.8; ry = 4.1; irisR = 3.8; tilt = isRight ? -10 : 10;
    } else if (eyeShape === "doe") {
      rx = 7.8; ry = 6.2; irisR = 4.9;
    } else if (eyeShape === "sleepy") {
      rx = 7.4; ry = 4.4; irisR = 3.9;
      lidCut = `<path d="M${cx - 8} 77 L${cx + 8} 77 L${cx + 8} 82.2 L${cx - 8} 82.2 Z" fill="${skin.main}"/><line x1="${cx - 7.5}" y1="82.2" x2="${cx + 7.5}" y2="82.2" stroke="#111827" stroke-width="2"/>`;
    } else if (eyeShape === "fox") {
      rx = 8.0; ry = 3.6; irisR = 3.4; tilt = isRight ? -12 : 12;
    }
    const rot = tilt ? ` transform="rotate(${tilt} ${cx} 83)"` : "";
    return `
      <g${rot}>
        <ellipse cx="${cx}" cy="83" rx="${rx}" ry="${ry}" fill="#FFFFFF"/>
        <circle cx="${cx}" cy="83.4" r="${irisR}" fill="${irisHex}"/>
        <circle cx="${cx}" cy="83.4" r="${(irisR * 0.54).toFixed(1)}" fill="#09090B"/>
        <circle cx="${cx + 1.8}" cy="81.4" r="1.45" fill="#FFFFFF"/>
        <circle cx="${cx - 1.6}" cy="84.8" r="0.8" fill="#FFFFFF" opacity="0.8"/>
        ${lidCut}
      </g>`;
  };

  let eyesSvg = "";
  if (mood === "happy_neutral") {
    eyesSvg = `
      <g class="av-eyes-blink">
        <path d="M97 83 Q104 77 111 83" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M129 83 Q136 77 143 83" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round"/>
      </g>`;
  } else {
    eyesSvg = `
      <g class="av-eyes-blink">
        ${eyeshadowSvg}
        ${renderOneEye(104, leftIris, false)}
        ${renderOneEye(136, rightIris, true)}
        ${lashesSvg}
        ${eyelinerSvg}
      </g>`;
  }

  // Blush & Glow Makeup Layer (7 bold visible styles!)
  const blushObj = (DATA_SOURCE.AVATAR_OPTIONS.blushStyles || []).find((b) => b.id === avatar.blushStyle);
  let blushSvg = "";
  if (blushObj && blushObj.id !== "none") {
    if (blushObj.id === "igari") {
      blushSvg = `
        <ellipse cx="99" cy="91.5" rx="8.5" ry="4.2" fill="${blushObj.hex}" opacity="0.48"/>
        <ellipse cx="141" cy="91.5" rx="8.5" ry="4.2" fill="${blushObj.hex}" opacity="0.48"/>
        <ellipse cx="120" cy="91" rx="8" ry="2.6" fill="${blushObj.hex}" opacity="0.28"/>`;
    } else if (blushObj.id === "sunkissed") {
      blushSvg = `
        <ellipse cx="97" cy="95" rx="8.5" ry="4.2" fill="${blushObj.hex}" opacity="0.46"/>
        <ellipse cx="143" cy="95" rx="8.5" ry="4.2" fill="${blushObj.hex}" opacity="0.46"/>
        <ellipse cx="120" cy="93.5" rx="10" ry="3" fill="${blushObj.hex}" opacity="0.38"/>`;
    } else if (blushObj.id === "highlighter") {
      blushSvg = `
        <ellipse cx="95" cy="93" rx="6.8" ry="2.5" fill="#FFFBEB" opacity="0.78" transform="rotate(-12 95 93)"/>
        <ellipse cx="145" cy="93" rx="6.8" ry="2.5" fill="#FFFBEB" opacity="0.78" transform="rotate(12 145 93)"/>
        <circle cx="120" cy="93.5" r="2" fill="#FFFBEB" opacity="0.85"/>`;
    } else if (blushObj.id === "heart_stamp") {
      blushSvg = `
        <ellipse cx="96" cy="95" rx="7" ry="3.5" fill="${blushObj.hex}" opacity="0.3"/>
        <ellipse cx="144" cy="95" rx="7" ry="3.5" fill="${blushObj.hex}" opacity="0.3"/>
        <text x="144" y="98" font-size="8.5" fill="${blushObj.hex}" text-anchor="middle">♥</text>`;
    } else {
      const op = blushObj.id === "berry" ? "0.52" : "0.42";
      blushSvg = `
        <ellipse cx="95" cy="95" rx="7.5" ry="4" fill="${blushObj.hex}" opacity="${op}"/>
        <ellipse cx="145" cy="95" rx="7.5" ry="4" fill="${blushObj.hex}" opacity="${op}"/>`;
    }
  }

  const noseSvg = `<path d="M120 85 L118.8 94 Q120 96.2 122.2 94.5" fill="none" stroke="${skin.shade}" stroke-width="1.8" stroke-linecap="round"/>`;

  // Facial Extras, Piercings & Niche Details (20 total!)
  let extraSvg = "";
  if (avatar.facialExtra === "freckles") {
    extraSvg = `
      <circle cx="96" cy="94" r="1.1" fill="${skin.shade}"/><circle cx="100" cy="96" r="1.1" fill="${skin.shade}"/><circle cx="103" cy="93" r="1" fill="${skin.shade}"/><circle cx="115" cy="93" r="0.9" fill="${skin.shade}"/>
      <circle cx="144" cy="94" r="1.1" fill="${skin.shade}"/><circle cx="140" cy="96" r="1.1" fill="${skin.shade}"/><circle cx="137" cy="93" r="1" fill="${skin.shade}"/><circle cx="125" cy="93" r="0.9" fill="${skin.shade}"/>`;
  } else if (avatar.facialExtra === "beauty_mark") {
    extraSvg = `<circle cx="138" cy="91" r="1.4" fill="#2B1810"/><circle cx="109" cy="109" r="1.2" fill="#2B1810"/>`;
  } else if (avatar.facialExtra === "septum") {
    extraSvg = `<path d="M117.5 96.2 A2.6 2.6 0 1 0 122.5 96.2" fill="none" stroke="#E2E8F0" stroke-width="1.6" stroke-linecap="round"/><circle cx="117.5" cy="96.5" r="0.9" fill="#94A3B8"/><circle cx="122.5" cy="96.5" r="0.9" fill="#94A3B8"/>`;
  } else if (avatar.facialExtra === "lip_ring") {
    extraSvg = `<circle cx="127" cy="109" r="2.2" fill="none" stroke="#E2E8F0" stroke-width="1.5"/>`;
  } else if (avatar.facialExtra === "brow_pierce") {
    extraSvg = `<circle cx="143" cy="69.5" r="1.3" fill="#E2E8F0" stroke="#475569" stroke-width="0.6"/><circle cx="144.5" cy="75" r="1.3" fill="#E2E8F0" stroke="#475569" stroke-width="0.6"/>`;
  } else if (avatar.facialExtra === "earrings") {
    extraSvg = `<circle cx="85" cy="96" r="3" fill="#F8FAFC" stroke="#64748B" stroke-width="1"/><circle cx="155" cy="96" r="3" fill="#F8FAFC" stroke="#64748B" stroke-width="1"/>`;
  } else if (avatar.facialExtra === "hoop_earrings") {
    extraSvg = `<circle cx="83.5" cy="100" r="5.5" fill="none" stroke="#EAB308" stroke-width="2"/><circle cx="156.5" cy="100" r="5.5" fill="none" stroke="#EAB308" stroke-width="2"/>`;
  } else if (avatar.facialExtra === "cross_ear") {
    extraSvg = `
      <g stroke="#CBD5E1" stroke-width="1.6" stroke-linecap="round">
        <line x1="85" y1="95" x2="85" y2="108"/><line x1="81.5" y1="101" x2="88.5" y2="101"/>
        <line x1="155" y1="95" x2="155" y2="108"/><line x1="151.5" y1="101" x2="158.5" y2="101"/>
      </g>`;
  } else if (avatar.facialExtra === "bandaid") {
    extraSvg = `
      <rect x="110" y="90" width="20" height="6" rx="2" fill="#F5D0A9" stroke="#C69C6D" stroke-width="1"/>
      <rect x="115.5" y="91" width="9" height="4" rx="0.8" fill="#FDEBD0"/>`;
  } else if (avatar.facialExtra === "star_stickers") {
    extraSvg = `
      <text x="94" y="98" font-size="9" fill="#FACC15" stroke="#B45309" stroke-width="0.35" text-anchor="middle">★</text>
      <text x="146" y="97" font-size="8" fill="#38BDF8" stroke="#0284C7" stroke-width="0.35" text-anchor="middle">★</text>`;
  } else if (avatar.facialExtra === "scar") {
    extraSvg = `<path d="M135 67 L140 79" stroke="#B45309" stroke-width="1.6" stroke-linecap="round" opacity="0.78"/>`;
  } else if (avatar.facialExtra === "stubble" && !isFemale) {
    extraSvg = `<path d="M93 98 C95 113 106 121 120 122 C134 121 145 113 147 98 C142 110 133 115 120 116 C107 115 98 110 93 98 Z" fill="${hairColHex}" opacity="0.24"/>`;
  } else if (avatar.facialExtra === "beard" && !isFemale) {
    extraSvg = `
      <path d="M92 95 C94 114 105 123 120 124 C135 123 146 114 148 95 C142 107 133 112 120 113 C107 112 98 107 92 95 Z" fill="${hairColHex}" opacity="0.9"/>
      <path d="M110 102 Q120 99.5 130 102" fill="none" stroke="${hairColHex}" stroke-width="2.8" stroke-linecap="round"/>`;
  } else if (avatar.facialExtra === "goatee" && !isFemale) {
    extraSvg = `
      <path d="M111 114 Q120 124 129 114 Q120 118 111 114 Z" fill="${hairColHex}" opacity="0.92"/>
      <path d="M111 101.5 Q120 99 129 101.5" fill="none" stroke="${hairColHex}" stroke-width="2.5" stroke-linecap="round"/>`;
  } else if (avatar.facialExtra === "mustache" && !isFemale) {
    extraSvg = `<path d="M108 102 Q114 98.5 120 101 Q126 98.5 132 102 Q126 103.5 120 102.5 Q114 103.5 108 102 Z" fill="${hairColHex}"/>`;
  }

  // 6 Mouth Expressions + 12 Sculpted Lipsticks / Glosses
  const lipObj = (DATA_SOURCE.AVATAR_OPTIONS.lipColors || []).find((l) => l.id === avatar.lipColor);
  const hasLipstick = Boolean(lipObj && lipObj.id !== "natural");
  const activeLipHex = hasLipstick ? lipObj.hex : (isFemale ? "#C45D76" : "#9A4A3A");
  const mouthStyle = avatar.mouthStyle || "smile";
  let mouthSvg = "";
  if (mood === "happy_neutral") {
    mouthSvg = `
      <ellipse cx="95" cy="95" rx="5.5" ry="3" fill="${skin.blush}" opacity="0.32"/>
      <ellipse cx="145" cy="95" rx="5.5" ry="3" fill="${skin.blush}" opacity="0.32"/>
      <path d="M109 103 Q120 114 131 103 Z" fill="#FFFFFF" stroke="${activeLipHex}" stroke-width="2.2" stroke-linejoin="round"/>`;
  } else if (mood === "danger_alert") {
    mouthSvg = `<ellipse cx="120" cy="106" rx="5.5" ry="6.2" fill="#7F1D1D" stroke="#111827" stroke-width="2"/>`;
  } else if (mood === "careful") {
    mouthSvg = `<line x1="112" y1="106" x2="128" y2="106" stroke="${activeLipHex}" stroke-width="2.4" stroke-linecap="round"/>`;
  } else if (mood === "puzzled") {
    mouthSvg = `<path d="M112 107 Q118 103 128 107" fill="none" stroke="${activeLipHex}" stroke-width="2.3" stroke-linecap="round"/>`;
  } else if (mouthStyle === "cat") {
    mouthSvg = `<path d="M110 105 Q115 110 120 105 Q125 110 130 105" fill="none" stroke="${activeLipHex}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  } else if (mouthStyle === "smirk") {
    mouthSvg = `<path d="M112 107 Q121 107 130 102.5" fill="none" stroke="${activeLipHex}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (mouthStyle === "grin") {
    mouthSvg = `<path d="M109 103 Q120 114 131 103 Z" fill="#FFFFFF" stroke="${activeLipHex}" stroke-width="2.2" stroke-linejoin="round"/>`;
  } else if (mouthStyle === "neutral") {
    mouthSvg = hasLipstick
      ? `<path d="M110 106 Q116 103.2 120 104.8 Q124 103.2 130 106 Q120 111 110 106 Z" fill="${activeLipHex}"/><ellipse cx="122" cy="107.2" rx="2.6" ry="0.8" fill="#FFF" opacity="0.45"/>`
      : `<line x1="112" y1="106" x2="128" y2="106" stroke="${activeLipHex}" stroke-width="2.4" stroke-linecap="round"/>`;
  } else if (mouthStyle === "pout" || hasLipstick) {
    const isKorean = lipObj && lipObj.id === "korean";
    const gloss = (lipObj && lipObj.glossy)
      ? `<ellipse cx="123" cy="107.4" rx="3.4" ry="1.15" fill="#FFFFFF" opacity="0.85"/>`
      : `<ellipse cx="122" cy="107.4" rx="2.4" ry="0.8" fill="#FFFFFF" opacity="0.38"/>`;
    const innerTint = isKorean
      ? `<ellipse cx="120" cy="106.2" rx="5.5" ry="2.1" fill="#9F1239" opacity="0.85"/>`
      : "";
    mouthSvg = `
      <path d="M109.5 105.2 Q115.5 101.8 120 104.2 Q124.5 101.8 130.5 105.2 Q120 113 109.5 105.2 Z" fill="${activeLipHex}" opacity="${isKorean ? "0.48" : (lipObj && lipObj.id === "gloss" ? "0.62" : "0.95")}"/>
      ${innerTint}
      <path d="M112 105.6 Q120 107.2 128 105.6" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="0.9"/>
      ${gloss}`;
  } else {
    mouthSvg = `<path d="M111 104 Q120 110.5 129 104" fill="none" stroke="${activeLipHex}" stroke-width="2.5" stroke-linecap="round"/>`;
  }

  // Eyewear / Optical Glasses (6 styles, independent of Safety Goggles)
  let opticalSvg = "";
  if (avatar.glasses === "round") {
    opticalSvg = `
      <g stroke="#1F2937" stroke-width="2.2" fill="rgba(255,255,255,0.2)">
        <circle cx="104" cy="83" r="10.5"/><circle cx="136" cy="83" r="10.5"/>
        <line x1="114.5" y1="83" x2="125.5" y2="83"/>
        <line x1="87" y1="81" x2="93.5" y2="82"/><line x1="146.5" y1="82" x2="153" y2="81"/>
      </g>`;
  } else if (avatar.glasses === "square") {
    opticalSvg = `
      <g stroke="#111827" stroke-width="2.3" fill="rgba(255,255,255,0.18)">
        <rect x="92" y="75" width="23" height="16" rx="2"/><rect x="125" y="75" width="23" height="16" rx="2"/>
        <line x1="115" y1="82" x2="125" y2="82"/>
        <line x1="87" y1="80" x2="92" y2="80"/><line x1="148" y1="80" x2="153" y2="80"/>
      </g>`;
  } else if (avatar.glasses === "cat_eye") {
    opticalSvg = `
      <g stroke="#18181B" stroke-width="2.2" fill="rgba(255,255,255,0.2)">
        <path d="M90 76 L114 78 L112 90 Q100 92 93 86 Z"/>
        <path d="M150 76 L126 78 L128 90 Q140 92 147 86 Z"/>
        <line x1="114" y1="81" x2="126" y2="81"/>
      </g>`;
  } else if (avatar.glasses === "aviator") {
    opticalSvg = `
      <g stroke="#B45309" stroke-width="1.8" fill="rgba(254,243,199,0.22)">
        <path d="M92 77 L115 77 Q115 92 103 92 Q92 92 92 77 Z"/>
        <path d="M125 77 L148 77 Q148 92 137 92 Q125 92 125 77 Z"/>
        <line x1="114" y1="77" x2="126" y2="77"/><line x1="115" y1="81" x2="125" y2="81"/>
      </g>`;
  } else if (avatar.glasses === "tinted") {
    opticalSvg = `
      <g stroke="#9F1239" stroke-width="1.9" fill="rgba(244,114,182,0.34)">
        <rect x="92" y="76" width="23" height="14" rx="4"/><rect x="125" y="76" width="23" height="14" rx="4"/>
        <line x1="115" y1="82" x2="125" y2="82"/>
        <line x1="87" y1="80" x2="92" y2="80"/><line x1="148" y1="80" x2="153" y2="80"/>
      </g>`;
  }

  return browsSvg + blushSvg + eyesSvg + noseSvg + extraSvg + mouthSvg + opticalSvg;
}

function renderNeckAccessorySvg(accId) {
  if (!accId || accId === "none") return "";
  if (accId === "chain") {
    return `<path d="M107 132 Q120 147 133 132" fill="none" stroke="#CBD5E1" stroke-width="2.4" stroke-dasharray="2.5 1.5" stroke-linecap="round"/>`;
  }
  if (accId === "pendant") {
    return `
      <path d="M108 132 Q120 148 132 132" fill="none" stroke="#94A3B8" stroke-width="1.6"/>
      <circle cx="120" cy="147" r="4.5" fill="#0EA5E9" stroke="#E0F2FE" stroke-width="1.3"/>
      <ellipse cx="120" cy="147" rx="7" ry="2.2" fill="none" stroke="#E0F2FE" stroke-width="0.9" transform="rotate(30 120 147)"/>`;
  }
  if (accId === "choker") {
    return `<rect x="108" y="125" width="24" height="5" rx="1.5" fill="#18181B"/><circle cx="120" cy="127.5" r="1.8" fill="#E2E8F0"/>`;
  }
  if (accId === "tie") {
    return `
      <polygon points="116,136 124,136 122,143 118,143" fill="#991B1B"/>
      <polygon points="118,143 122,143 124.5,172 120,178 115.5,172" fill="#B91C1C" stroke="#7F1D1D" stroke-width="1"/>`;
  }
  if (accId === "scarf") {
    return `
      <path d="M102 127 Q120 137 138 127 L140 138 Q120 148 100 138 Z" fill="#0F766E" stroke="#115E59" stroke-width="1.4"/>
      <path d="M126 138 L136 138 L139 166 L128 166 Z" fill="#14B8A6" stroke="#115E59" stroke-width="1.3"/>`;
  }
  return "";
}

function renderHeadAccessorySvg(headId) {
  if (!headId || headId === "none") return "";
  if (headId === "headphones") {
    return `
      <g class="item-headphones">
        <path d="M81 80 C81 26 159 26 159 80" fill="none" stroke="#18181B" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M84 74 C84 31 156 31 156 74" fill="none" stroke="#38BDF8" stroke-width="1.8" opacity="0.8"/>
        <rect x="75" y="72" width="11" height="24" rx="5" fill="#18181B" stroke="#3F3F46" stroke-width="1.5"/>
        <rect x="154" y="72" width="11" height="24" rx="5" fill="#18181B" stroke="#3F3F46" stroke-width="1.5"/>
        <rect x="77" y="77" width="4" height="14" rx="2" fill="#38BDF8"/>
        <rect x="159" y="77" width="4" height="14" rx="2" fill="#38BDF8"/>
      </g>`;
  }
  if (headId === "beanie") {
    return `
      <g class="item-beanie">
        <path d="M78 62 C78 24 162 24 162 62 Z" fill="#1E293B" stroke="#0F172A" stroke-width="1.8"/>
        <rect x="75" y="54" width="90" height="14" rx="4" fill="#334155" stroke="#0F172A" stroke-width="1.6"/>
        <line x1="92" y1="55" x2="92" y2="67" stroke="#1E293B" stroke-width="1.5"/>
        <line x1="106" y1="55" x2="106" y2="67" stroke="#1E293B" stroke-width="1.5"/>
        <line x1="120" y1="55" x2="120" y2="67" stroke="#1E293B" stroke-width="1.5"/>
        <line x1="134" y1="55" x2="134" y2="67" stroke="#1E293B" stroke-width="1.5"/>
        <line x1="148" y1="55" x2="148" y2="67" stroke="#1E293B" stroke-width="1.5"/>
      </g>`;
  }
  if (headId === "beret") {
    return `
      <g class="item-beret">
        <path d="M74 56 C76 28 136 20 166 44 C172 52 158 64 140 62 C112 60 82 62 74 56 Z" fill="#9F1239" stroke="#881337" stroke-width="1.8"/>
        <path d="M126 27 L130 20" stroke="#881337" stroke-width="3" stroke-linecap="round"/>
      </g>`;
  }
  if (headId === "hairclips") {
    return `
      <g class="item-hairclips">
        <rect x="86" y="57" width="13" height="3.5" rx="1.5" fill="#FACC15" transform="rotate(-14 92 58)"/>
        <rect x="88" y="63" width="12" height="3.5" rx="1.5" fill="#F472B6" transform="rotate(-8 94 64)"/>
        <text x="148" y="62" font-size="11" fill="#FACC15" stroke="#A16207" stroke-width="0.4" text-anchor="middle">★</text>
      </g>`;
  }
  if (headId === "headband") {
    return `<path d="M84 64 C92 36 148 36 156 64" fill="none" stroke="#9F1239" stroke-width="5.5" stroke-linecap="round"/>`;
  }
  if (headId === "bucket_hat") {
    return `
      <g class="item-bucket-hat">
        <path d="M84 54 L90 30 Q120 24 150 30 L156 54 Z" fill="#18181B" stroke="#09090B" stroke-width="1.6"/>
        <path d="M66 64 Q120 50 174 64 Q120 71 66 64 Z" fill="#27272A" stroke="#09090B" stroke-width="1.6"/>
      </g>`;
  }
  if (headId === "cat_ears") {
    return `
      <g class="item-cat-ears">
        <path d="M86 60 C94 38 146 38 154 60" fill="none" stroke="#18181B" stroke-width="3"/>
        <polygon points="88,48 80,24 104,38" fill="#18181B" stroke="#09090B" stroke-width="1.4"/>
        <polygon points="90,45 85,30 100,40" fill="#F472B6"/>
        <polygon points="152,48 160,24 136,38" fill="#18181B" stroke="#09090B" stroke-width="1.4"/>
        <polygon points="150,45 155,30 140,40" fill="#F472B6"/>
      </g>`;
  }
  return "";
}

function getHeadPath(faceShape, isFemale) {
  if (faceShape === "sharp") {
    return "M88 70 C88 44 152 44 152 70 C152 96 135 117 120 126 C105 117 88 96 88 70 Z";
  }
  if (faceShape === "soft") {
    return "M85 73 C85 45 155 45 155 73 C156 102 143 122 120 124 C97 122 84 102 85 73 Z";
  }
  if (faceShape === "square") {
    return "M86 70 C86 44 154 44 154 70 L152 104 Q148 119 133 123 L107 123 Q92 119 88 104 Z";
  }
  if (faceShape === "heart") {
    return "M86 68 C86 44 154 44 154 68 C153 92 138 113 120 125 C102 113 87 92 86 68 Z";
  }
  return isFemale
    ? "M88 72 C88 45 152 45 152 72 C152 99 139 120 120 123 C101 120 88 99 88 72 Z"
    : "M86 71 C86 44 154 44 154 71 C154 99 141 121 120 125 C99 121 86 99 86 71 Z";
}

// Tailored Garment Geometry Builder — Fits shoulders, sleeves & waist cleanly with ZERO floating gaps!
function getBodyGeometry(isFemale) {
  return isFemale
    ? {
        sL: 89, sR: 151,
        aL: 95, aR: 145,
        wL: 94, wR: 146,
        hL: 92, hR: 148,
        slOutL: 78, slInL: 92,
        slOutR: 162, slInR: 148,
        wrL: 74, wrR: 166,
        armW: 13
      }
    : {
        sL: 82, sR: 158,
        aL: 90, aR: 150,
        wL: 90, wR: 150,
        hL: 90, hR: 150,
        slOutL: 69, slInL: 86,
        slOutR: 171, slInR: 154,
        wrL: 67, wrR: 173,
        armW: 16
      };
}

function renderFittedShirtSvg(g, shirtId, shirtColorObj, outfitStyle = "tshirt") {
  const isPeriodic = shirtId === "periodic_tshirt";
  const fill = isPeriodic ? "#1E293B" : shirtColorObj.hex;
  const stroke = isPeriodic ? "#0F172A" : shirtColorObj.shade;
  const collarStroke = isPeriodic ? "#334155" : stroke;

  const baseBodyPath = `
    M107 132
    Q120 142 133 132
    L${g.sR - 4} 137 Q${g.sR + 2} 139 ${g.sR + 4} 145
    L${g.slOutR} 174 L${g.slInR} 179 L${g.aR} 169
    Q${g.wR} 194 ${g.hR} 218
    L${g.hL} 218
    Q${g.wL} 194 ${g.aL} 169
    L${g.slInL} 179 L${g.slOutL} 174
    L${g.sL - 4} 145 Q${g.sL - 2} 139 ${g.sL + 4} 137 Z`;

  const longSleevePath = `
    M107 132
    Q120 142 133 132
    L${g.sR - 3} 137 Q${g.sR + 3} 140 ${g.sR + 5} 146
    L${g.wrR + 7} 210 L${g.wrR - 7} 213 L${g.aR} 170
    Q${g.wR} 194 ${g.hR} 218
    L${g.hL} 218
    Q${g.wL} 194 ${g.aL} 170
    L${g.wrL + 7} 213 L${g.wrL - 7} 210
    L${g.sL - 5} 146 Q${g.sL - 3} 140 ${g.sL + 3} 137 Z`;

  if (!isPeriodic && outfitStyle === "hoodie") {
    return `
      <g class="item-fitted-shirt">
        <path d="${longSleevePath}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M98 134 Q120 152 142 134 Q138 124 120 124 Q102 124 98 134 Z" fill="${stroke}" opacity="0.9"/>
        <line x1="113" y1="143" x2="112" y2="168" stroke="#F8FAFC" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="127" y1="143" x2="128" y2="168" stroke="#F8FAFC" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M101 188 L139 188 L143 212 L97 212 Z" fill="${stroke}" opacity="0.35" stroke="${stroke}" stroke-width="1.4"/>
      </g>`;
  }

  if (!isPeriodic && outfitStyle === "turtleneck") {
    return `
      <g class="item-fitted-shirt">
        <path d="${longSleevePath}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <rect x="108" y="121" width="24" height="17" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <line x1="114" y1="123" x2="114" y2="136" stroke="${stroke}" stroke-width="1.2" opacity="0.5"/>
        <line x1="120" y1="123" x2="120" y2="136" stroke="${stroke}" stroke-width="1.2" opacity="0.5"/>
        <line x1="126" y1="123" x2="126" y2="136" stroke="${stroke}" stroke-width="1.2" opacity="0.5"/>
      </g>`;
  }

  if (!isPeriodic && outfitStyle === "sweater_vest") {
    return `
      <g class="item-fitted-shirt">
        <path d="${longSleevePath}" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M106 134 L120 154 L134 134 L${g.sR - 4} 138 L${g.aR} 169 Q${g.wR} 194 ${g.hR} 218 L${g.hL} 218 Q${g.wL} 194 ${g.aL} 169 L${g.sL + 4} 138 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="107,132 120,145 111,148" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
        <polygon points="133,132 120,145 129,148" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
      </g>`;
  }

  if (!isPeriodic && outfitStyle === "jacket") {
    return `
      <g class="item-fitted-shirt">
        <path d="${baseBodyPath}" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.6"/>
        <path d="M107 132 L${g.sL + 3} 137 Q${g.sL - 3} 140 ${g.sL - 5} 146 L${g.wrL - 7} 210 L${g.wrL + 7} 213 L${g.aL} 170 L${g.hL} 218 L113 218 L113 138 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M133 132 L${g.sR - 3} 137 Q${g.sR + 3} 140 ${g.sR + 5} 146 L${g.wrR + 7} 210 L${g.wrR - 7} 213 L${g.aR} 170 L${g.hR} 218 L127 218 L127 138 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <line x1="113" y1="142" x2="113" y2="216" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="3 2"/>
        <line x1="127" y1="142" x2="127" y2="216" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="3 2"/>
      </g>`;
  }

  if (!isPeriodic && outfitStyle === "collared_blouse") {
    return `
      <g class="item-fitted-shirt">
        <path d="${longSleevePath}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M106 132 Q112 148 120 143 Q128 148 134 132 L120 139 Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.3"/>
        <polygon points="120,143 111,139 111,148" fill="#18181B"/>
        <polygon points="120,143 129,139 129,148" fill="#18181B"/>
        <circle cx="120" cy="143.5" r="2.2" fill="#3F3F46"/>
      </g>`;
  }

  const periodicGraphic = isPeriodic
    ? `
      <rect x="104" y="160" width="14" height="14" rx="1.5" fill="#EF4444"/>
      <text x="111" y="170" font-size="8.5" font-weight="800" fill="#FFF" text-anchor="middle">H</text>
      <rect x="122" y="160" width="14" height="14" rx="1.5" fill="#22C55E"/>
      <text x="129" y="170" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Li</text>
      <rect x="104" y="178" width="14" height="14" rx="1.5" fill="#F59E0B"/>
      <text x="111" y="188" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">Na</text>
      <rect x="122" y="178" width="14" height="14" rx="1.5" fill="#8B5CF6"/>
      <text x="129" y="188" font-size="8" font-weight="800" fill="#FFF" text-anchor="middle">K</text>`
    : "";

  return `
    <g class="item-fitted-shirt">
      <path d="${baseBodyPath}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M107 132 Q120 144 133 132" fill="none" stroke="${collarStroke}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="${g.aL}" y1="169" x2="${g.aL + 2}" y2="181" stroke="${stroke}" stroke-width="1.3" opacity="0.45"/>
      <line x1="${g.aR}" y1="169" x2="${g.aR - 2}" y2="181" stroke="${stroke}" stroke-width="1.3" opacity="0.45"/>
      <line x1="${g.hL + 3}" y1="214" x2="${g.hR - 3}" y2="214" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.4"/>
      ${periodicGraphic}
    </g>`;
}

function renderFittedCoatSvg(g, coatId) {
  if (!coatId) return "";
  const isGold = coatId === "golden_lab_coat";
  const fill = isGold ? "url(#fittedGoldCoat)" : "#FFFFFF";
  const lapelFill = isGold ? "#FDE047" : "#E5E7EB";
  const stroke = isGold ? "#A16207" : "#9CA3AF";
  const gradDef = isGold
    ? `<defs><linearGradient id="fittedGoldCoat" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FEF08A"/><stop offset="50%" stop-color="#FACC15"/><stop offset="100%" stop-color="#CA8A04"/></linearGradient></defs>`
    : "";

  return `
    <g class="${isGold ? "item-golden-coat" : "item-lab-coat"}">
      ${gradDef}
      <!-- Left Coat Panel + Fitted Full Sleeve -->
      <path d="M105 133 L${g.sL + 3} 137 Q${g.sL - 3} 140 ${g.sL - 5} 146 L${g.wrL - 8} 210 L${g.wrL + 7} 213 L${g.aL} 170 L${g.hL - 2} 248 L111 248 L111 168 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Right Coat Panel + Fitted Full Sleeve -->
      <path d="M135 133 L${g.sR - 3} 137 Q${g.sR + 3} 140 ${g.sR + 5} 146 L${g.wrR + 8} 210 L${g.wrR - 7} 213 L${g.aR} 170 L${g.hR + 2} 248 L129 248 L129 168 Z" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>
      <!-- Sharp Tailored Lapels -->
      <polygon points="105,133 111,168 99,172 95,146" fill="${lapelFill}" stroke="${stroke}" stroke-width="1.6"/>
      <polygon points="135,133 129,168 141,172 145,146" fill="${lapelFill}" stroke="${stroke}" stroke-width="1.6"/>
      <!-- Chest Pocket & Lab Pens -->
      <rect x="133" y="182" width="14" height="15" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
      <line x1="137" y1="176" x2="137" y2="183" stroke="#1D4ED8" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="142" y1="177" x2="142" y2="183" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/>
      ${isGold ? `<text x="103" y="196" font-size="11" text-anchor="middle">⭐</text>` : ""}
    </g>`;
}

function buildAvatarSvg(state, { mood = "normal", forceGoggles = false, zoomFace = false } = {}) {
  const av = state.avatar || {};
  const isFemale = av.gender === "female";
  const g = getBodyGeometry(isFemale);

  const skin =
    DATA_SOURCE.AVATAR_OPTIONS.skinTones.find((t) => t.id === av.skinTone) ||
    DATA_SOURCE.AVATAR_OPTIONS.skinTones[1];
  const hairCol =
    DATA_SOURCE.AVATAR_OPTIONS.hairColors.find((c) => c.id === av.hairColor) ||
    DATA_SOURCE.AVATAR_OPTIONS.hairColors[1];
  const shirtColor =
    (DATA_SOURCE.AVATAR_OPTIONS.shirtColors || []).find((c) => c.id === av.shirtColor) ||
    { hex: "#0284C7", shade: "#0369A1" };
  const pantsColor =
    (DATA_SOURCE.AVATAR_OPTIONS.pantsColors || []).find((c) => c.id === av.pantsColor) ||
    { hex: "#1E293B", shade: "#0F172A" };
  const shoeColor =
    (DATA_SOURCE.AVATAR_OPTIONS.shoeColors || []).find((c) => c.id === av.shoeColor) ||
    { hex: "#111827", sole: "#475569" };

  const getItemSvg = (itemId) => {
    if (!itemId) return "";
    const found = DATA_SOURCE.SHOP_ITEMS.find((i) => i.id === itemId);
    return found ? found.layerSvg : "";
  };

  const eq = state.equipped || {};
  const hasEinsteinHair = Boolean(eq.hair_special);
  const eyewearId = forceGoggles ? "safety_goggles" : eq.eyewear;
  const customBgSvg = getItemSvg(eq.background);
  const petSvg = getItemSvg(eq.pet);

  // Fitted hands/gloves aligned to exact wrist coordinates
  const hasGloves = eq.gloves === "lab_gloves";
  const handsSvg = hasGloves
    ? `
      <g class="item-lab-gloves">
        <rect x="${g.wrL - 7}" y="205" width="14" height="10" rx="2" fill="#06B6D4" stroke="#0E7490" stroke-width="1.6"/>
        <circle cx="${g.wrL}" cy="220" r="8.5" fill="#22D3EE" stroke="#0E7490" stroke-width="2"/>
        <rect x="${g.wrR - 7}" y="205" width="14" height="10" rx="2" fill="#06B6D4" stroke="#0E7490" stroke-width="1.6"/>
        <circle cx="${g.wrR}" cy="220" r="8.5" fill="#22D3EE" stroke="#0E7490" stroke-width="2"/>
      </g>`
    : `
      <circle cx="${g.wrL}" cy="220" r="8" fill="${skin.main}" stroke="${skin.shade}" stroke-width="1.6"/>
      <circle cx="${g.wrR}" cy="220" r="8" fill="${skin.main}" stroke="${skin.shade}" stroke-width="1.6"/>`;

  // Sculpted human face shape (5 options: oval, sharp, soft, square, heart)
  const headPath = getHeadPath(av.faceShape || "oval", isFemale);

  const neckW = isFemale ? 18 : 22;
  const neckX = 120 - neckW / 2;

  const sparkles =
    mood === "happy_neutral"
      ? `<text x="38" y="54" font-size="16">✨</text><text x="186" y="54" font-size="16">✨</text>`
      : mood === "danger_alert"
      ? `<text x="38" y="54" font-size="16">❗</text><text x="186" y="54" font-size="16">❗</text>`
      : "";

  // Shift goggles & held labware to match updated human proportions
  const safetyGogglesHtml = eyewearId ? `<g transform="translate(0, -10)">${getItemSvg(eyewearId)}</g>` : "";
  const leftPropHtml = eq.left_hand ? `<g transform="translate(${g.wrL - 54}, 4)">${getItemSvg(eq.left_hand)}</g>` : "";
  const rightPropHtml = eq.right_hand ? `<g transform="translate(${g.wrR - 184}, 4)">${getItemSvg(eq.right_hand)}</g>` : "";
  const einsteinHtml = hasEinsteinHair ? `<g transform="translate(0, -9) scale(0.96 0.96)" transform-origin="120 74">${getItemSvg(eq.hair_special)}</g>` : "";
  const svgViewBox = zoomFace ? "58 14 124 134" : "0 0 240 296";

  return `
    <svg viewBox="${svgViewBox}" xmlns="http://www.w3.org/2000/svg">
      ${buildHairDefs(hairCol)}
      <!-- Lab Background -->
      ${customBgSvg || `<rect x="0" y="0" width="240" height="296" fill="transparent"/>`}
      <ellipse cx="120" cy="284" rx="48" ry="6" fill="rgba(15, 23, 42, 0.14)"/>

      <!-- Tailored Lab Trousers & Shoes (Grounded) -->
      <g class="av-legs">
        <path d="M${g.hL + 2} 214 L118 214 L116 273 L95 273 Z" fill="${pantsColor.hex}" stroke="${pantsColor.shade}" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M122 214 L${g.hR - 2} 214 L145 273 L124 273 Z" fill="${pantsColor.hex}" stroke="${pantsColor.shade}" stroke-width="1.6" stroke-linejoin="round"/>
        <rect x="92" y="213" width="56" height="6" fill="${pantsColor.shade}"/>
        <!-- Shoes -->
        <path d="M90 272 L117 272 L117 283 L86 283 Q86 274 90 272 Z" fill="${shoeColor.hex}" stroke="${shoeColor.sole}" stroke-width="1.5"/>
        <rect x="86" y="281" width="31" height="3.5" fill="${shoeColor.sole}"/>
        <path d="M123 272 L150 272 Q154 274 154 283 L123 283 Z" fill="${shoeColor.hex}" stroke="${shoeColor.sole}" stroke-width="1.5"/>
        <rect x="123" y="281" width="31" height="3.5" fill="${shoeColor.sole}"/>
      </g>

      <!-- Animated Upper Body (Subtle Natural Breathing) -->
      <g class="av-upper-body">
        <!-- Back Slot (Microscope Backpack) -->
        ${eq.back ? `<g transform="translate(0, -4)">${getItemSvg(eq.back)}</g>` : ""}

        <!-- Back Hair Layer (Properly BEHIND neck, shirt, coat & shoulders!) -->
        ${hasEinsteinHair ? "" : `<g class="av-head-group"><g transform="translate(0, -10)">${renderHumanHair(av.hairStyle, hairCol, "back")}</g></g>`}

        <!-- Smooth Tapered Arms -->
        <path d="M${g.sL} 146 L${g.wrL} 216" stroke="${skin.main}" stroke-width="${g.armW}" stroke-linecap="round"/>
        <path d="M${g.sR} 146 L${g.wrR} 216" stroke="${skin.main}" stroke-width="${g.armW}" stroke-linecap="round"/>

        <!-- Neck & Collarbone Shadow -->
        <rect x="${neckX}" y="114" width="${neckW}" height="24" rx="6" fill="${skin.main}"/>
        <ellipse cx="120" cy="123" rx="${neckW / 2}" ry="4.5" fill="${skin.shade}" opacity="0.55"/>

        <!-- Tailored Niche Outfit + Neck Accessory + Optional Lab Coat -->
        ${renderFittedShirtSvg(g, eq.shirt, shirtColor, av.outfitStyle || "tshirt")}
        ${renderNeckAccessorySvg(av.neckAccessory)}
        ${renderFittedCoatSvg(g, eq.coat)}

        <!-- Hands / Fitted Lab Gloves -->
        ${handsSvg}

        <!-- Animated Head Group -->
        <g class="av-head-group">
          <ellipse cx="86" cy="85" rx="5.5" ry="9" fill="${skin.main}" stroke="${skin.shade}" stroke-width="1.5"/>
          <ellipse cx="154" cy="85" rx="5.5" ry="9" fill="${skin.main}" stroke="${skin.shade}" stroke-width="1.5"/>
          <path d="${headPath}" fill="${skin.main}" stroke="${skin.shade}" stroke-width="1.6"/>
          ${renderHumanFaceFeatures(av, hairCol.hex, skin, mood)}
          ${hasEinsteinHair ? einsteinHtml : `<g transform="translate(0, -10)">${renderHumanHair(av.hairStyle, hairCol, "front")}</g>`}
          ${renderHeadAccessorySvg(av.headAccessory)}
          ${safetyGogglesHtml}
        </g>

        <!-- Held Labware -->
        ${leftPropHtml}
        ${rightPropHtml}
      </g>

      <!-- Animated Lab Pet -->
      ${petSvg ? `<g class="av-pet-float">${petSvg}</g>` : ""}
      ${sparkles}
    </svg>`;
}

function buildItemPreviewSvg(item) {
  let viewBox = "55 135 130 120";
  if (item.slot === "eyewear") viewBox = "70 62 100 62";
  else if (item.slot === "hair_special") viewBox = "42 16 156 96";
  else if (item.slot === "left_hand") viewBox = "22 164 66 72";
  else if (item.slot === "right_hand") viewBox = "162 164 64 72";
  else if (item.slot === "gloves") viewBox = "36 185 168 55";
  else if (item.slot === "back") viewBox = "50 92 140 135";
  else if (item.slot === "background") viewBox = "0 0 240 280";
  else if (item.slot === "pet") viewBox = item.id === "pet_lab_owl" ? "8 205 64 68" : "168 18 68 68";
  return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${item.layerSvg}</svg>`;
}

// Build an offline-safe Bohr Atom & Element Card SVG image for Periodic Table modals
function buildElementVisualSvg(el, lang = "tr") {
  const typeInfo = DATA_SOURCE.ELEMENT_TYPES[el.type] || DATA_SOURCE.ELEMENT_TYPES.nonmetal;
  const shells = [];
  let rem = el.z;
  const caps = [2, 8, 18, 32, 32, 18, 8];
  for (let i = 0; i < caps.length && rem > 0; i++) {
    const take = Math.min(rem, caps[i]);
    shells.push(take);
    rem -= take;
  }

  // Draw up to 4 outer representative rings so it stays crisp and readable
  const rings = shells.slice(0, 4);
  const orbitsSvg = rings
    .map((count, idx) => {
      const r = 24 + idx * 12;
      const dots = Array.from({ length: Math.min(count, 10) })
        .map((_, dIdx) => {
          const ang = (dIdx / Math.min(count, 10)) * Math.PI * 2 - Math.PI / 2;
          const cx = (70 + r * Math.cos(ang)).toFixed(1);
          const cy = (70 + r * Math.sin(ang)).toFixed(1);
          return `<circle cx="${cx}" cy="${cy}" r="3.2" fill="${typeInfo.border}"/>`;
        })
        .join("");
      return `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${typeInfo.border}" stroke-width="1.3" stroke-dasharray="3 2" opacity="0.55"/>${dots}`;
    })
    .join("");

  return `
    <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="128" height="128" rx="22" fill="${typeInfo.bg}" stroke="${typeInfo.border}" stroke-width="3"/>
      ${orbitsSvg}
      <circle cx="70" cy="70" r="17" fill="${el.colorHex}" stroke="${typeInfo.border}" stroke-width="2.5"/>
      <text x="70" y="75" font-size="14" font-weight="900" fill="#0F172A" stroke="#FFFFFF" stroke-width="2.2" paint-order="stroke" text-anchor="middle">${el.symbol}</text>
      <text x="20" y="26" font-size="12" font-weight="900" fill="${typeInfo.text}">${el.z}</text>
    </svg>`;
}

// ============================================================================
// 4. Browser Runtime Controller
// ============================================================================
if (typeof document !== "undefined") {
  let store = {
    globalLang: "tr",
    globalTheme: "light",
    currentUserKey: null,
    accounts: {}
  };

  try {
    const saved = localStorage.getItem(STORE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      store = { ...store, ...parsed, accounts: parsed.accounts || {} };
    }
  } catch (_) {}

  function saveStore() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (_) {}
  }

  function currentUser() {
    if (!store.currentUserKey) return null;
    const u = store.accounts[store.currentUserKey];
    return u ? normalizeUserAccount(u) : null;
  }

  function activeLang() {
    const u = currentUser();
    return (u && u.lang) || store.globalLang || "tr";
  }

  let currentStream = null;
  let startingCamera = false;
  let whiteBalanceGains = null;
  let torchOn = false;
  let remoteLeaderboardEntries = [];
  let isLiveLeaderboardOnline = false;
  let activeLessonId = DATA_SOURCE.CHEMISTRY_LESSONS[0].id;
  let activeQuizIndex = 0;
  let quizAnsweredCurrent = false;
  let pendingAuthEmail = null;
  let pendingBuyItemId = null;
  let safetyBadgeClaimedThisScan = false;
  let selectedRatingStars = 5;

  // DOM References
  const metaThemeColor = document.getElementById("meta-theme-color");
  const toastContainer = document.getElementById("toast-container");
  const tokenPopupLayer = document.getElementById("token-popup-layer");

  const authScreen = document.getElementById("auth-screen");
  const authLangToggle = document.getElementById("auth-lang-toggle");
  const authStepLogin = document.getElementById("auth-step-login");
  const authStepUsername = document.getElementById("auth-step-username");
  const googleLoginBtn = document.getElementById("google-login-btn");
  const emailLoginForm = document.getElementById("email-login-form");
  const loginEmailInput = document.getElementById("login-email-input");
  const signupUsernameInput = document.getElementById("signup-username-input");
  const usernameErrorMsg = document.getElementById("username-error-msg");
  const googlePickerModal = document.getElementById("google-picker-modal");
  const customGoogleEmail = document.getElementById("custom-google-email");
  const customGoogleGo = document.getElementById("custom-google-go");
  const googlePickerCancel = document.getElementById("google-picker-cancel");

  const appShell = document.getElementById("app-shell");
  const tabHome = document.getElementById("tab-home");
  const tabLessons = document.getElementById("tab-lessons");
  const tabTable = document.getElementById("tab-table");
  const tabLeaderboard = document.getElementById("tab-leaderboard");
  const tabCharacter = document.getElementById("tab-character");
  const tabSettings = document.getElementById("tab-settings");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const homeGiftDot = document.getElementById("home-gift-dot");

  // Periodic Table & Element Detail Modal
  const tableLegendEl = document.getElementById("table-legend");
  const periodicTableGridEl = document.getElementById("periodic-table-grid");
  const elementModal = document.getElementById("element-modal");
  const elementModalClose = document.getElementById("element-modal-close");
  const elModalImage = document.getElementById("el-modal-image");
  const elModalName = document.getElementById("el-modal-name");
  const elModalZ = document.getElementById("el-modal-z");
  const elModalType = document.getElementById("el-modal-type");
  const elModalColorSwatch = document.getElementById("el-modal-color-swatch");
  const elModalColorName = document.getElementById("el-modal-color-name");
  const elModalCaution = document.getElementById("el-modal-caution");

  // Home + Streak + Camera
  const homeGreetingText = document.getElementById("home-greeting-text");
  const homeMiniAvatar = document.getElementById("home-mini-avatar");
  const homeTokenCount = document.getElementById("home-token-count");
  const homeStreakLabel = document.getElementById("home-streak-label");
  const homeStreakDots = document.getElementById("home-streak-dots");
  const homeActiveIndName = document.getElementById("home-active-ind-name");
  const changeIndBtn = document.getElementById("change-ind-btn");
  const scanIdleBox = document.getElementById("scan-idle-box");
  const scanLiveBox = document.getElementById("scan-live-box");
  const openCameraBtn = document.getElementById("open-camera-btn");
  const whiteBalanceBtn = document.getElementById("white-balance-btn");
  const torchBtn = document.getElementById("torch-btn");
  const closeCameraBtn = document.getElementById("close-camera-btn");
  const cameraErrorInline = document.getElementById("camera-error-inline");
  const videoEl = document.getElementById("camera-video");
  const targetBoxEl = document.getElementById("target-box");
  const scanBtn = document.getElementById("scan-btn");
  const dailyQuestsListEl = document.getElementById("daily-quests-list");
  const homeDailyGiftBtn = document.getElementById("home-daily-gift-btn");
  const homeGiftTitle = document.getElementById("home-gift-title");
  const homeGiftSub = document.getElementById("home-gift-sub");
  const discoveryCountBadge = document.getElementById("discovery-count-badge");

  // Lessons, Mini Quiz & Live Leaderboard
  const lessonsTopicPills = document.getElementById("lessons-topic-pills");
  const lessonReaderCard = document.getElementById("lesson-reader-card");
  const quizQuestionText = document.getElementById("quiz-question-text");
  const quizOptionsList = document.getElementById("quiz-options-list");
  const quizNextBtn = document.getElementById("quiz-next-btn");
  const leaderboardRefreshBtn = document.getElementById("leaderboard-refresh-btn");
  const leaderboardStatusPill = document.getElementById("leaderboard-status-pill");
  const leaderboardYourRank = document.getElementById("leaderboard-your-rank");
  const leaderboardNextHint = document.getElementById("leaderboard-next-hint");
  const leaderboardPodium = document.getElementById("leaderboard-podium");
  const leaderboardList = document.getElementById("leaderboard-list");

  // Character, Badges & Shop
  const badgesGridEl = document.getElementById("badges-grid");
  const charTokenCount = document.getElementById("char-token-count");
  const charScanCount = document.getElementById("char-scan-count");
  const charLevelNum = document.getElementById("char-level-num");
  const charLevelTitle = document.getElementById("char-level-title");
  const charLevelFill = document.getElementById("char-level-fill");
  const charLevelNext = document.getElementById("char-level-next");
  const avatarMainSvg = document.getElementById("avatar-main-svg");
  const charUsernameDisplay = document.getElementById("char-username-display");
  const genderFemaleBtn = document.getElementById("gender-female-btn");
  const genderMaleBtn = document.getElementById("gender-male-btn");
  const avatarZoomBtn = document.getElementById("avatar-zoom-btn");
  let avatarFaceZoom = false;
  const randomizeAvatarBtn = document.getElementById("randomize-avatar-btn");
  const custTabBtns = Array.from(document.querySelectorAll(".cust-subtab-btn"));
  const custPanels = {
    face: document.getElementById("cust-panel-face"),
    hair: document.getElementById("cust-panel-hair"),
    makeup: document.getElementById("cust-panel-makeup"),
    style: document.getElementById("cust-panel-style")
  };
  const skinToneOptionsEl = document.getElementById("skin-tone-options");
  const faceShapeOptionsEl = document.getElementById("face-shape-options");
  const eyeShapeOptionsEl = document.getElementById("eye-shape-options");
  const eyebrowStyleOptionsEl = document.getElementById("eyebrow-style-options");
  const mouthStyleOptionsEl = document.getElementById("mouth-style-options");
  const hairStyleOptionsEl = document.getElementById("hair-style-options");
  const hairColorOptionsEl = document.getElementById("hair-color-options");
  const eyeStyleOptionsEl = document.getElementById("eye-style-options");
  const facialExtraOptionsEl = document.getElementById("facial-extra-options");
  const lashStyleOptionsEl = document.getElementById("lash-style-options");
  const eyelinerStyleOptionsEl = document.getElementById("eyeliner-style-options");
  const eyeshadowColorOptionsEl = document.getElementById("eyeshadow-color-options");
  const lipColorOptionsEl = document.getElementById("lip-color-options");
  const blushStyleOptionsEl = document.getElementById("blush-style-options");
  const outfitStyleOptionsEl = document.getElementById("outfit-style-options");
  const headAccOptionsEl = document.getElementById("head-acc-options");
  const glassesStyleOptionsEl = document.getElementById("glasses-style-options");
  const neckAccOptionsEl = document.getElementById("neck-acc-options");
  const shirtColorOptionsEl = document.getElementById("shirt-color-options");
  const pantsColorOptionsEl = document.getElementById("pants-color-options");
  const shoeColorOptionsEl = document.getElementById("shoe-color-options");
  const ownedItemsListEl = document.getElementById("owned-items-list");
  const shopTokenCount = document.getElementById("shop-token-count");
  const shopItemsGridEl = document.getElementById("shop-items-grid");
  const milestonesListEl = document.getElementById("milestones-list");

  // Settings Sub-tabs & Past Scans History
  const settingsSubtabBtnGeneral = document.getElementById("settings-subtab-btn-general");
  const settingsSubtabBtnHistory = document.getElementById("settings-subtab-btn-history");
  const settingsPaneGeneral = document.getElementById("settings-pane-general");
  const settingsPaneHistory = document.getElementById("settings-pane-history");
  const histCountTotal = document.getElementById("hist-count-total");
  const histCountAcid = document.getElementById("hist-count-acid");
  const histCountBase = document.getElementById("hist-count-base");
  const histCountNeutral = document.getElementById("hist-count-neutral");
  const scanHistoryListEl = document.getElementById("scan-history-list");
  const clearHistoryBtn = document.getElementById("clear-history-btn");

  // Settings & Morning Notifications
  const themeLightBtn = document.getElementById("theme-light-btn");
  const themeDarkBtn = document.getElementById("theme-dark-btn");
  const langTrBtn = document.getElementById("lang-tr-btn");
  const langEnBtn = document.getElementById("lang-en-btn");
  const vibOnBtn = document.getElementById("vib-on-btn");
  const vibOffBtn = document.getElementById("vib-off-btn");
  const settingsIndSelect = document.getElementById("settings-ind-select");
  const toggleNotifBtn = document.getElementById("toggle-notif-btn");
  const testMorningNotifBtn = document.getElementById("test-morning-notif-btn");
  const starButtons = document.querySelectorAll(".star-btn");
  const rateCommentInput = document.getElementById("rate-comment-input");
  const submitRatingBtn = document.getElementById("submit-rating-btn");
  const ratingSavedMsg = document.getElementById("rating-saved-msg");
  const settingsEmailDisplay = document.getElementById("settings-email-display");
  const settingsUsernameInput = document.getElementById("settings-username-input");
  const saveUsernameBtn = document.getElementById("save-username-btn");
  const openSafetyGuideBtn = document.getElementById("open-safety-guide-btn");
  const logoutBtn = document.getElementById("logout-btn");

  // Result & Modals
  const resultScreen = document.getElementById("result-screen");
  const warningBanner = document.getElementById("warning-banner");
  const warningIcon = document.getElementById("warning-icon");
  const warningTitle = document.getElementById("warning-title");
  const warningSubtitle = document.getElementById("warning-subtitle");
  const warningList = document.getElementById("warning-list");
  const safetyBadgeBox = document.getElementById("safety-badge-box");
  const claimSafetyBadgeBtn = document.getElementById("claim-safety-badge-btn");
  const scanRewardBanner = document.getElementById("scan-reward-banner");
  const phRangeText = document.getElementById("ph-range-text");
  const phClassBadge = document.getElementById("ph-class-badge");
  const phClassIcon = document.getElementById("ph-class-icon");
  const phClassLabel = document.getElementById("ph-class-label");
  const detectedSwatch = document.getElementById("detected-swatch");
  const detectedColorName = document.getElementById("detected-color-name");
  const refSwatchRow = document.getElementById("ref-swatch-row");
  const referenceSwatch = document.getElementById("reference-swatch");
  const refCaption = document.getElementById("ref-caption");
  const referenceColorName = document.getElementById("reference-color-name");
  const resultAvatarSvg = document.getElementById("result-avatar-svg");
  const resultAvatarMood = document.getElementById("result-avatar-mood");
  const phScaleSection = document.getElementById("ph-scale-section");
  const scaleMarker = document.getElementById("scale-marker");
  const scaleMarkerTag = document.getElementById("scale-marker-tag");
  const scaleSubstancePins = document.getElementById("scale-substance-pins");
  const similarSection = document.getElementById("similar-section");
  const similarList = document.getElementById("similar-list");
  const activeIndicatorNote = document.getElementById("active-indicator-note");
  const scanAgainBtn = document.getElementById("scan-again-btn");
  const backToHomeBtn = document.getElementById("back-to-home-btn");

  const indicatorModal = document.getElementById("indicator-modal");
  const indicatorModalClose = document.getElementById("indicator-modal-close");
  const indicatorOptionsEl = document.getElementById("indicator-options");
  const referenceModal = document.getElementById("reference-modal");
  const referenceClose = document.getElementById("reference-close");
  const referenceChartContent = document.getElementById("reference-chart-content");
  const discoveryModal = document.getElementById("discovery-modal");
  const discoveryClose = document.getElementById("discovery-close");
  const discoveryBookList = document.getElementById("discovery-book-list");
  const safetyGuideModal = document.getElementById("safety-guide-modal");
  const safetyGuideClose = document.getElementById("safety-guide-close");
  const safetyGuideList = document.getElementById("safety-guide-list");
  const buyConfirmModal = document.getElementById("buy-confirm-modal");
  const buyConfirmPreview = document.getElementById("buy-confirm-preview");
  const buyConfirmTitle = document.getElementById("buy-confirm-title");
  const buyConfirmDesc = document.getElementById("buy-confirm-desc");
  const buyCancelBtn = document.getElementById("buy-cancel-btn");
  const buyConfirmBtn = document.getElementById("buy-confirm-btn");

  const sampleCanvas = document.getElementById("sample-canvas");
  const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });

  // ============================================================================
  // Theme, Notifications & Translations
  // ============================================================================
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (metaThemeColor) metaThemeColor.setAttribute("content", theme === "dark" ? "#0B1218" : "#F1F5F9");
  }

  function showToast(icon, text, durationMs = 4500) {
    const toast = document.createElement("div");
    toast.className = "lab-toast";
    toast.innerHTML = `
      <div class="lab-toast-body"><span>${icon}</span><span>${text}</span></div>
      <button class="lab-toast-close" type="button" aria-label="Kapat">✕</button>`;
    const remove = () => { if (toast.parentNode) toast.parentNode.removeChild(toast); };
    toast.querySelector(".lab-toast-close").addEventListener("click", remove);
    toastContainer.appendChild(toast);
    setTimeout(remove, durationMs);
  }

  function spawnTokenPopup(label) {
    const el = document.createElement("div");
    el.className = "token-Burst";
    el.textContent = label;
    tokenPopupLayer.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 1550);
  }

  // Morning Notification Dispatcher: "Günaydın <kullanıcı>, taramaya hazır mısın? 🧪"
  function sendMorningNotification(user, { isTest = false } = {}) {
    if (!user || !user.username) return;
    const lang = user.lang || "tr";
    const title = trStr(lang, "morningNotifTitle");
    const body = trStr(lang, "morningNotifBody", { username: user.username });

    if (typeof Notification !== "undefined" && Notification.permission === "granted") {
      try {
        if ("serviceWorker" in navigator && navigator.serviceWorker.ready) {
          navigator.serviceWorker.ready.then((reg) => {
            if (reg && reg.showNotification) {
              reg.showNotification(title, { body, icon: "icon-192.png", badge: "icon-192.png" });
            } else {
              new Notification(title, { body, icon: "icon-192.png" });
            }
          }).catch(() => new Notification(title, { body, icon: "icon-192.png" }));
        } else {
          new Notification(title, { body, icon: "icon-192.png" });
        }
      } catch (_) {
        showToast("☀️", body, 5500);
      }
    }
    // Always also display the cheerful in-app notification banner so user sees it even on iOS without Push
    if (isTest || typeof Notification === "undefined" || Notification.permission !== "granted") {
      showToast("🔔", body, 5500);
    }
  }

  function checkMorningNotification(user) {
    if (!user || !user.morningNotifEnabled) return;
    const hour = new Date().getHours();
    const today = getLocalDateKey();
    if (hour >= 6 && hour < 12 && user.lastMorningNotifDate !== today) {
      user.lastMorningNotifDate = today;
      saveStore();
      setTimeout(() => sendMorningNotification(user), 600);
    }
  }

  function applyTranslations() {
    const lang = activeLang();
    document.documentElement.lang = lang;
    const setTxt = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.textContent = trStr(lang, key);
    };

    setTxt("t-login-subtitle", "loginSubtitle");
    setTxt("t-google-btn", "googleBtn");
    setTxt("t-or-divider", "orDivider");
    setTxt("t-email-label", "emailLabel");
    setTxt("t-pass-label", "passwordLabel");
    setTxt("t-login-btn", "loginBtn");
    setTxt("t-choose-username-title", "chooseUsernameTitle");
    setTxt("t-choose-username-desc", "chooseUsernameDesc");
    setTxt("t-start-exploring-btn", "startExploringBtn");
    setTxt("t-google-picker-title", "googlePickerTitle");
    setTxt("t-google-acc-1", "googleAccount1");
    setTxt("t-google-acc-2", "googleAccount2");
    loginEmailInput.placeholder = trStr(lang, "emailPlaceholder");
    signupUsernameInput.placeholder = trStr(lang, "usernamePlaceholder");

    setTxt("t-tab-home", "tabHome");
    setTxt("t-tab-lessons", "tabLessons");
    setTxt("t-tab-table", "tabTable");
    setTxt("t-tab-leaderboard", "tabLeaderboard");
    setTxt("t-tab-character", "tabCharacter");
    setTxt("t-tab-settings", "tabSettings");

    setTxt("t-table-main-title", "tableMainTitle");
    setTxt("t-table-subtitle", "tableSubtitle");
    setTxt("t-el-atomic-num", "elAtomicNum");
    setTxt("t-el-type-label", "elTypeLabel");
    setTxt("t-el-color-label", "elColorLabel");
    setTxt("t-el-caution-label", "elCautionLabel");

    settingsSubtabBtnGeneral.textContent = trStr(lang, "settingsSubTabGeneral");
    settingsSubtabBtnHistory.textContent = trStr(lang, "settingsSubTabHistory");
    setTxt("t-history-title", "historyTitle");
    setTxt("t-history-subtitle", "historySubtitle");
    setTxt("t-hist-total", "historyStatTotal");
    setTxt("t-hist-acid", "historyStatAcidic");
    setTxt("t-hist-base", "historyStatBasic");
    setTxt("t-hist-neutral", "historyStatNeutral");
    clearHistoryBtn.textContent = trStr(lang, "historyClearBtn");

    setTxt("t-home-subtext", "homeSubtext");
    setTxt("t-streak-goal", "streakGoalLabel");
    setTxt("t-scan-card-title", "scanCardTitle");
    setTxt("t-scan-card-desc", "scanCardDesc");
    setTxt("t-active-ind-prefix", "activeIndicatorPrefix");
    changeIndBtn.textContent = trStr(lang, "changeIndicatorBtn");
    openCameraBtn.textContent = trStr(lang, "openCameraBtn");
    whiteBalanceBtn.textContent = whiteBalanceGains ? trStr(lang, "whiteBalanceActive") : trStr(lang, "whiteBalanceBtn");
    torchBtn.textContent = torchOn ? trStr(lang, "torchOnBtn") : trStr(lang, "torchOffBtn");
    closeCameraBtn.textContent = trStr(lang, "closeCameraBtn");
    scanBtn.textContent = trStr(lang, "scanNowBtn");
    setTxt("t-camera-safety-notice", "cameraSafetyNotice");
    setTxt("t-quests-title", "questsTitle");
    setTxt("t-quests-subtitle", "questsSubtitle");
    setTxt("t-quiz-title", "quizCardTitle");
    setTxt("t-quiz-desc", "quizCardDesc");
    quizNextBtn.textContent = trStr(lang, "quizNextBtn");
    leaderboardRefreshBtn.textContent = trStr(lang, "leaderboardRefreshBtn");
    setTxt("t-badges-title", "badgesTitle");
    setTxt("t-badges-subtitle", "badgesSubtitle");
    setTxt("t-disc-btn-1", "discoveryBookBtn");
    document.getElementById("open-chart-btn-1").textContent = trStr(lang, "refChartBtn");

    setTxt("t-lessons-main-title", "lessonsMainTitle");
    setTxt("t-lessons-subtitle", "lessonsSubtitle");
    setTxt("t-leaderboard-main-title", "leaderboardMainTitle");
    setTxt("t-leaderboard-subtitle", "leaderboardSubtitle");

    setTxt("t-tokens-label", "tokensLabel");
    setTxt("t-scans-label", "scansLabel");
    setTxt("t-level-label", "levelLabel");
    setTxt("t-character-section-title", "characterSectionTitle");
    setTxt("t-customize-title", "customizeTitle");
    if (randomizeAvatarBtn) randomizeAvatarBtn.textContent = trStr(lang, "randomizeAvatarBtn");
    if (avatarZoomBtn) avatarZoomBtn.textContent = trStr(lang, avatarFaceZoom ? "zoomBodyBtn" : "zoomFaceBtn");
    setTxt("cust-tab-face", "custTabFace");
    setTxt("cust-tab-hair", "custTabHair");
    setTxt("cust-tab-makeup", "custTabMakeup");
    setTxt("cust-tab-style", "custTabStyle");
    setTxt("t-gender-label", "genderLabel");
    genderFemaleBtn.textContent = trStr(lang, "genderFemale");
    genderMaleBtn.textContent = trStr(lang, "genderMale");
    setTxt("t-skin-label", "skinToneLabel");
    setTxt("t-face-shape-label", "faceShapeLabel");
    setTxt("t-eye-shape-label", "eyeShapeLabel");
    setTxt("t-mouth-style-label", "mouthStyleLabel");
    setTxt("t-eyebrow-label", "eyebrowLabel");
    setTxt("t-hair-style-label", "hairStyleLabel");
    setTxt("t-hair-color-label", "hairColorLabel");
    setTxt("t-eye-label", "eyeStyleLabel");
    setTxt("t-facial-extra-label", "facialExtraLabel");
    setTxt("t-lashes-label", "lashesLabel");
    setTxt("t-eyeliner-label", "eyelinerLabel");
    setTxt("t-eyeshadow-label", "eyeshadowLabel");
    setTxt("t-lip-color-label", "lipColorLabel");
    setTxt("t-blush-style-label", "blushStyleLabel");
    setTxt("t-outfit-style-label", "outfitStyleLabel");
    setTxt("t-head-acc-label", "headAccLabel");
    setTxt("t-glasses-label", "glassesLabel");
    setTxt("t-neck-acc-label", "neckAccLabel");
    setTxt("t-shirt-color-label", "shirtColorLabel");
    setTxt("t-pants-color-label", "pantsColorLabel");
    setTxt("t-shoe-color-label", "shoeColorLabel");
    setTxt("t-owned-gear-title", "ownedGearTitle");
    setTxt("t-shop-section-title", "shopSectionTitle");
    setTxt("t-shop-section-desc", "shopSectionDesc");
    setTxt("t-milestones-title", "milestonesTitle");

    setTxt("t-settings-title", "settingsTitle");
    setTxt("t-notif-card-title", "notifCardTitle");
    setTxt("t-notif-card-desc", "notifCardDesc");
    testMorningNotifBtn.textContent = trStr(lang, "notifTestBtn");
    setTxt("t-appearance-card-title", "appearanceCardTitle");
    setTxt("t-theme-label", "themeLabel");
    themeLightBtn.textContent = trStr(lang, "lightThemeBtn");
    themeDarkBtn.textContent = trStr(lang, "darkThemeBtn");
    setTxt("t-language-label", "languageLabel");
    setTxt("t-vibration-label", "vibrationLabel");
    vibOnBtn.textContent = trStr(lang, "vibrationOn");
    vibOffBtn.textContent = trStr(lang, "vibrationOff");
    setTxt("t-default-ind-label", "defaultIndLabel");
    setTxt("t-rate-card-title", "rateCardTitle");
    setTxt("t-rate-card-desc", "rateCardDesc");
    rateCommentInput.placeholder = trStr(lang, "rateCommentPlaceholder");
    submitRatingBtn.textContent = trStr(lang, "submitRatingBtn");
    setTxt("t-account-card-title", "accountCardTitle");
    setTxt("t-logged-in-as", "loggedInAs");
    setTxt("t-change-username-label", "changeUsernameLabel");
    saveUsernameBtn.textContent = trStr(lang, "saveUsernameBtn");
    setTxt("t-more-tools-title", "moreToolsTitle");
    document.getElementById("open-chart-btn-3").textContent = trStr(lang, "refChartBtn");
    document.getElementById("open-discovery-btn-3").textContent = trStr(lang, "discoveryBookBtn");
    openSafetyGuideBtn.textContent = trStr(lang, "safetyRulesBtn");
    logoutBtn.textContent = trStr(lang, "logoutBtn");

    setTxt("t-safety-badge-title", "safetyBadgeTitle");
    setTxt("t-safety-badge-desc", "safetyBadgeDesc");
    setTxt("t-detected-label", "detectedLabel");
    setTxt("t-zone-acid", "zoneAcid");
    setTxt("t-zone-neutral", "zoneNeutral");
    setTxt("t-zone-base", "zoneBase");
    setTxt("t-similar-title", "similarTitle");
    setTxt("t-similar-disclaimer", "similarDisclaimer");
    setTxt("t-estimate-footnote", "estimateFootnote");
    document.getElementById("open-discovery-btn-2").textContent = trStr(lang, "discoveryBookBtn");
    document.getElementById("open-chart-btn-2").textContent = trStr(lang, "refChartBtn");
    scanAgainBtn.textContent = trStr(lang, "scanAgainBtn");
    backToHomeBtn.textContent = trStr(lang, "backToHomeBtn");
    setTxt("t-ref-modal-title", "refModalTitle");
    setTxt("t-ref-modal-lead", "refModalLead");
    setTxt("t-disc-modal-title", "discModalTitle");
    setTxt("t-disc-modal-lead", "discModalLead");
    buyCancelBtn.textContent = trStr(lang, "cancelBtn");
    buyConfirmBtn.textContent = trStr(lang, "confirmBtn");
  }

  // ============================================================================
  // 5. Auth Flow & Main App Entry (Camera NEVER Starts Automatically!)
  // ============================================================================
  function beginAccountAuth(emailRaw, method) {
    const email = (emailRaw || "").trim().toLowerCase();
    if (!email) return;

    if (!store.accounts[email]) {
      store.accounts[email] = createNewUserAccount(email, method);
      store.accounts[email].lang = store.globalLang || "tr";
      store.accounts[email].theme = store.globalTheme || "light";
    }

    const acc = normalizeUserAccount(store.accounts[email]);
    if (acc.username && acc.username.trim().length >= 2) {
      store.currentUserKey = email;
      saveStore();
      enterMainApp();
    } else {
      pendingAuthEmail = email;
      authStepLogin.hidden = true;
      authStepUsername.hidden = false;
      usernameErrorMsg.hidden = true;
      signupUsernameInput.value = "";
      signupUsernameInput.focus();
    }
  }

  function completeUsernameStep(e) {
    e.preventDefault();
    const uname = signupUsernameInput.value.trim().replace(/^@+/, "");
    if (uname.length < 2) {
      usernameErrorMsg.textContent = trStr(activeLang(), "usernameError");
      usernameErrorMsg.hidden = false;
      return;
    }
    const email = pendingAuthEmail;
    if (!email || !store.accounts[email]) return;

    const acc = normalizeUserAccount(store.accounts[email]);
    acc.username = uname;
    store.currentUserKey = email;
    pendingAuthEmail = null;

    if (!acc.welcomeClaimed) {
      acc.welcomeClaimed = true;
      acc.tokens += DATA_SOURCE.REWARD_CONFIG.welcomeTokens;
      acc.lifetimeTokens += DATA_SOURCE.REWARD_CONFIG.welcomeTokens;
      const starterId = DATA_SOURCE.REWARD_CONFIG.welcomeItemId;
      if (!acc.ownedItems.includes(starterId)) acc.ownedItems.push(starterId);
      if (!acc.equipped.shirt) acc.equipped.shirt = starterId;
      setTimeout(() => showToast("🎁", trStr(acc.lang, "welcomeToast")), 250);
    }

    saveStore();
    enterMainApp();
  }

  function enterMainApp() {
    const user = currentUser();
    if (!user || !user.username) {
      showLoginScreen();
      return;
    }
    stopCamera(); // Camera NEVER opens automatically!

    // Update Daily Streak (+50 tokens every 3 consecutive days!)
    const streakRes = updateDailyStreak(user);
    const levelEvents = checkUnlocksAndMilestones(user);
    saveStore();

    authScreen.hidden = true;
    appShell.hidden = false;
    applyTheme(user.theme || "light");
    applyTranslations();
    switchTab("home");
    refreshAllViews();

    if (streakRes.awardedTokens > 0) {
      spawnTokenPopup(`🔥 +${streakRes.awardedTokens} 🪙`);
      showToast("🔥", trStr(user.lang, "streakRewardToast", { n: streakRes.streakCount }));
    }
    levelEvents.forEach((ev) => showToast(ev.icon, ev.message));

    // Check morning notification ("Günaydın <kullanıcı>, taramaya hazır mısın?")
    checkMorningNotification(user);
    // Sync user's scan score with Netlify Live Global Leaderboard if online
    syncLiveLeaderboard({ pushUser: true });
  }

  function showLoginScreen() {
    stopCamera();
    resultScreen.hidden = true;
    appShell.hidden = true;
    authScreen.hidden = false;
    authStepLogin.hidden = false;
    authStepUsername.hidden = true;
    applyTheme(store.globalTheme || "light");
    applyTranslations();
  }

  function handleLogout() {
    const lang = activeLang();
    stopCamera();
    store.currentUserKey = null;
    saveStore();
    showLoginScreen();
    showToast("👋", trStr(lang, "logoutToast"));
  }

  // ============================================================================
  // 6. Manual Camera Control
  // ============================================================================
  function stopCamera() {
    torchOn = false;
    torchBtn.classList.remove("is-torch-on");
    if (currentStream) {
      currentStream.getTracks().forEach((track) => track.stop());
      currentStream = null;
    }
    if (videoEl) videoEl.srcObject = null;
    scanLiveBox.hidden = true;
    scanIdleBox.hidden = false;
  }

  function handleWhiteBalanceCalibration() {
    const lang = activeLang();
    if (whiteBalanceGains) {
      whiteBalanceGains = null;
      whiteBalanceBtn.classList.remove("is-calibrated");
      whiteBalanceBtn.textContent = trStr(lang, "whiteBalanceBtn");
      showToast("📄", trStr(lang, "whiteBalanceResetToast"));
      return;
    }
    const rawAvg = sampleTargetBoxAverageRgb();
    if (!rawAvg) return;
    const gains = computeWhiteBalanceGains(rawAvg.r, rawAvg.g, rawAvg.b);
    if (!gains) {
      showToast("⚠️", trStr(lang, "whiteBalanceBadToast"));
      return;
    }
    whiteBalanceGains = gains;
    whiteBalanceBtn.classList.add("is-calibrated");
    whiteBalanceBtn.textContent = trStr(lang, "whiteBalanceActive");
    showToast("📄", trStr(lang, "whiteBalanceSetToast"));
  }

  async function handleTorchToggle() {
    const lang = activeLang();
    const track = currentStream && currentStream.getVideoTracks ? currentStream.getVideoTracks()[0] : null;
    if (!track || typeof track.applyConstraints !== "function") {
      showToast("🔦", trStr(lang, "torchUnsupportedToast"));
      return;
    }
    try {
      const caps = typeof track.getCapabilities === "function" ? track.getCapabilities() : null;
      if (caps && caps.torch === false) {
        showToast("🔦", trStr(lang, "torchUnsupportedToast"));
        return;
      }
      const next = !torchOn;
      await track.applyConstraints({ advanced: [{ torch: next }] });
      torchOn = next;
      torchBtn.classList.toggle("is-torch-on", torchOn);
      torchBtn.textContent = torchOn ? trStr(lang, "torchOnBtn") : trStr(lang, "torchOffBtn");
    } catch (_) {
      showToast("🔦", trStr(lang, "torchUnsupportedToast"));
    }
  }

  async function syncLiveLeaderboard({ pushUser = false } = {}) {
    const user = currentUser();
    try {
      let res;
      if (pushUser && user && user.username) {
        res = await fetch("/api/leaderboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: user.username,
            scans: user.scanCount || 0,
            avatar: user.avatar || {},
            equipped: user.equipped || {}
          })
        });
      } else {
        res = await fetch("/api/leaderboard", { cache: "no-store" });
      }
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.entries)) {
        remoteLeaderboardEntries = data.entries;
        isLiveLeaderboardOnline = true;
        refreshLeaderboardTab();
        return;
      }
      throw new Error("Invalid response");
    } catch (_) {
      isLiveLeaderboardOnline = false;
      refreshLeaderboardTab();
    }
  }

  async function openCameraForScan() {
    if (startingCamera) return;
    startingCamera = true;
    cameraErrorInline.hidden = true;

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        cameraErrorInline.textContent = trStr(activeLang(), "cameraHttpsHint");
        cameraErrorInline.hidden = false;
        return;
      }

      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });
      } catch (_) {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }

      currentStream = stream;
      videoEl.srcObject = stream;
      scanIdleBox.hidden = true;
      scanLiveBox.hidden = false;
      await videoEl.play();
    } catch (_) {
      scanLiveBox.hidden = true;
      scanIdleBox.hidden = false;
      cameraErrorInline.textContent = trStr(activeLang(), "cameraHttpsHint");
      cameraErrorInline.hidden = false;
    } finally {
      startingCamera = false;
    }
  }

  function sampleTargetBoxAverageRgb() {
    const iw = videoEl.videoWidth;
    const ih = videoEl.videoHeight;
    if (!iw || !ih) return null;

    const videoRect = videoEl.getBoundingClientRect();
    const boxRect = targetBoxEl.getBoundingClientRect();
    const scale = Math.max(videoRect.width / iw, videoRect.height / ih);
    const offsetX = (videoRect.width - iw * scale) / 2;
    const offsetY = (videoRect.height - ih * scale) / 2;

    let srcX = (boxRect.left - videoRect.left - offsetX) / scale;
    let srcY = (boxRect.top - videoRect.top - offsetY) / scale;
    let srcW = boxRect.width / scale;
    let srcH = boxRect.height / scale;

    const insetX = srcW * 0.06;
    const insetY = srcH * 0.06;
    srcX = Math.max(0, Math.min(iw - 1, srcX + insetX));
    srcY = Math.max(0, Math.min(ih - 1, srcY + insetY));
    srcW = Math.max(1, Math.min(iw - srcX, srcW - insetX * 2));
    srcH = Math.max(1, Math.min(ih - srcY, srcH - insetY * 2));

    const size = 64;
    sampleCanvas.width = size;
    sampleCanvas.height = size;
    sampleCtx.drawImage(videoEl, srcX, srcY, srcW, srcH, 0, 0, size, size);

    const { data } = sampleCtx.getImageData(0, 0, size, size);
    const total = size * size;
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < data.length; i += 4) {
      r += data[i]; g += data[i + 1]; b += data[i + 2];
    }
    return { r: Math.round(r / total), g: Math.round(g / total), b: Math.round(b / total) };
  }

  // ============================================================================
  // 7. Rendering Home, Lessons, Leaderboard, Character+Shop & Settings
  // ============================================================================
  function refreshHomeTab() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";

    homeGreetingText.textContent = getTimeGreeting(new Date().getHours(), lang, user.username);
    homeMiniAvatar.innerHTML = buildAvatarSvg(user);
    homeTokenCount.textContent = user.tokens;
    discoveryCountBadge.textContent = `${user.discoveredIds.length}/${DATA_SOURCE.EVERYDAY_SUBSTANCES.length}`;

    // Render Daily Streak Bar right under greeting
    const streak = Math.max(1, user.streakCount || 1);
    homeStreakLabel.textContent = trStr(lang, "streakDayLabel", { n: streak });
    const cycleDay = ((streak - 1) % 3) + 1;
    homeStreakDots.innerHTML = [1, 2, 3]
      .map((d) => `<span class="streak-dot${d <= cycleDay ? " is-filled" : ""}">${d === 3 ? "🎁" : d}</span>`)
      .join("");

    const ind = DATA_SOURCE.INDICATORS[user.activeIndicatorId] || DATA_SOURCE.INDICATORS.universal;
    homeActiveIndName.textContent = locText(ind.name, lang);

    const giftReady = user.lastDailyGiftDate !== getLocalDateKey();
    homeGiftDot.hidden = !giftReady;
    if (giftReady) {
      homeDailyGiftBtn.classList.remove("is-claimed");
      homeGiftTitle.textContent = trStr(lang, "dailyGiftReadyTitle");
      homeGiftSub.textContent = trStr(lang, "dailyGiftReadySub");
    } else {
      homeDailyGiftBtn.classList.add("is-claimed");
      homeGiftTitle.textContent = trStr(lang, "dailyGiftClaimedTitle");
      homeGiftSub.textContent = trStr(lang, "dailyGiftClaimedSub");
    }

    // Render 3 Rotating Daily Quests
    const todaysQuests = ensureDailyQuestsForToday(user);
    dailyQuestsListEl.innerHTML = "";
    todaysQuests.forEach((q) => {
      const prog = Math.min(q.target, (user.dailyQuests.progress && user.dailyQuests.progress[q.metric]) || 0);
      const claimed = (user.dailyQuests.claimedIds || []).includes(q.id);
      const ready = prog >= q.target && !claimed;

      const row = document.createElement("div");
      row.className = `quest-row${claimed ? " is-done" : ready ? " is-ready" : ""}`;
      const rightHtml = claimed
        ? `<span class="quest-status-pill">${trStr(lang, "questClaimedTag")}</span>`
        : ready
        ? `<button type="button" class="quest-claim-btn">${trStr(lang, "questClaimBtn", { n: q.reward })}</button>`
        : `<span class="quest-status-pill">${prog}/${q.target} · +${q.reward} 🪙</span>`;

      row.innerHTML = `
        <div class="quest-left">
          <span class="quest-icon" aria-hidden="true">${q.icon}</span>
          <div>
            <span class="quest-title">${locText(q.title, lang)}</span>
            <span class="quest-progress">${prog} / ${q.target}</span>
          </div>
        </div>
        ${rightHtml}`;

      if (ready) {
        row.querySelector("button").addEventListener("click", () => {
          const res = claimDailyQuestReward(user, q.id);
          if (res.granted > 0) {
            saveStore();
            refreshAllViews();
            spawnTokenPopup(`🎯 +${res.granted} 🪙`);
            showToast("🎯", trStr(lang, "questRewardToast", { n: res.granted }));
            res.events.forEach((ev) => showToast(ev.icon, ev.message));
          }
        });
      }
      dailyQuestsListEl.appendChild(row);
    });
  }

  function refreshQuizCard() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    const pool = DATA_SOURCE.CHEMISTRY_QUIZ || [];
    if (pool.length === 0) return;

    const q = pool[activeQuizIndex % pool.length];
    quizQuestionText.textContent = locText(q.question, lang);
    quizOptionsList.innerHTML = "";

    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt-btn";
      btn.textContent = locText(opt, lang);
      btn.addEventListener("click", () => {
        if (quizAnsweredCurrent) return;
        quizAnsweredCurrent = true;
        const allBtns = quizOptionsList.querySelectorAll("button");
        if (idx === q.correctIndex) {
          btn.classList.add("is-correct");
          user.quizzesPassedCount = (user.quizzesPassedCount || 0) + 1;
          user.tokens += 15;
          user.lifetimeTokens += 15;
          incrementDailyQuestMetric(user, "quizzesSolved", 1);
          const evs = checkUnlocksAndMilestones(user);
          saveStore();
          refreshAllViews();
          spawnTokenPopup("🧠 +15 🪙");
          showToast("🎉", trStr(lang, "quizCorrectToast"));
          evs.forEach((ev) => showToast(ev.icon, ev.message));
        } else {
          btn.classList.add("is-wrong");
          if (allBtns[q.correctIndex]) allBtns[q.correctIndex].classList.add("is-correct");
          showToast("❌", trStr(lang, "quizWrongToast"));
        }
      });
      quizOptionsList.appendChild(btn);
    });
  }

  function refreshLessonsTab() {
    lessonsTopicPills.innerHTML = "";
    DATA_SOURCE.CHEMISTRY_LESSONS.forEach((lesson) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lesson-pill-btn${lesson.id === activeLessonId ? " is-active" : ""}`;
      btn.innerHTML = `<span>${lesson.icon}</span><span>${lesson.title}</span>`;
      btn.addEventListener("click", () => {
        activeLessonId = lesson.id;
        const u = currentUser();
        if (u) {
          if (!u.lessonsReadIds.includes(lesson.id)) u.lessonsReadIds.push(lesson.id);
          incrementDailyQuestMetric(u, "lessonsRead", 1);
          const evs = checkUnlocksAndMilestones(u);
          saveStore();
          evs.forEach((ev) => showToast(ev.icon, ev.message));
          refreshHomeTab();
          refreshCharacterAndShopTab();
        }
        refreshLessonsTab();
      });
      lessonsTopicPills.appendChild(btn);
    });

    const selected = DATA_SOURCE.CHEMISTRY_LESSONS.find((l) => l.id === activeLessonId) || DATA_SOURCE.CHEMISTRY_LESSONS[0];
    const sectionsHtml = selected.sections
      .map(
        (sec) => `
        <div class="lesson-section-block">
          <h3>${sec.heading}</h3>
          <ul>${sec.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
        </div>`
      )
      .join("");

    lessonReaderCard.innerHTML = `
      <span class="lesson-badge-tag">${selected.badge}</span>
      <h2 class="lesson-title-main">${selected.icon} ${selected.title}</h2>
      <p class="muted-small">${selected.summary}</p>
      ${sectionsHtml}
    `;
    refreshQuizCard();
  }

  function refreshLeaderboardTab() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    const entries = buildLeaderboardEntries(store, remoteLeaderboardEntries);

    leaderboardStatusPill.textContent = isLiveLeaderboardOnline
      ? trStr(lang, "leaderboardLiveBadge")
      : trStr(lang, "leaderboardOfflineBadge");

    const myIndex = entries.findIndex((e) => e.isCurrentUser);
    const myRank = myIndex >= 0 ? myIndex + 1 : entries.length;
    leaderboardYourRank.textContent = trStr(lang, "yourRankText", { rank: myRank, scans: user.scanCount });

    if (myIndex === 0) {
      leaderboardNextHint.textContent = trStr(lang, "topRankHint");
    } else if (myIndex > 0) {
      const above = entries[myIndex - 1];
      const diff = Math.max(1, above.scans - user.scanCount + 1);
      leaderboardNextHint.textContent = trStr(lang, "nextRankHint", { diff });
    }

    // Top 3 Podium (2nd, 1st, 3rd visual order)
    leaderboardPodium.innerHTML = "";
    const top3 = [entries[1], entries[0], entries[2]].filter(Boolean);
    const medals = { 0: "🥇", 1: "🥈", 2: "🥉" };

    top3.forEach((entry) => {
      const realIdx = entries.indexOf(entry);
      const card = document.createElement("div");
      card.className = `podium-card rank-${realIdx + 1}`;
      card.innerHTML = `
        <span class="podium-medal">${medals[realIdx] || `#${realIdx + 1}`}</span>
        <div class="podium-avatar">${buildAvatarSvg(entry.avatarState)}</div>
        <span class="podium-name">@${entry.username}</span>
        <span class="podium-scans">${entry.scans} ${trStr(lang, "scansUnit")}</span>
      `;
      leaderboardPodium.appendChild(card);
    });

    // Full Ranked List
    leaderboardList.innerHTML = "";
    entries.forEach((entry, idx) => {
      const row = document.createElement("div");
      row.className = `leader-row${entry.isCurrentUser ? " is-me" : ""}`;
      row.innerHTML = `
        <div class="leader-left">
          <span class="leader-rank-num">${idx < 3 ? medals[idx] : `#${idx + 1}`}</span>
          <div class="leader-mini-svg">${buildAvatarSvg(entry.avatarState)}</div>
          <div class="leader-username">
            <span>@${entry.username}</span>
            ${entry.isCurrentUser ? `<span class="you-tag">${trStr(lang, "youBadge")}</span>` : ""}
          </div>
        </div>
        <span class="leader-scans-pill">🔬 ${entry.scans} ${trStr(lang, "scansUnit")}</span>
      `;
      leaderboardList.appendChild(row);
    });
  }

  function refreshCharacterAndShopTab() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    const gender = user.avatar.gender || "male";

    charTokenCount.textContent = user.tokens;
    shopTokenCount.textContent = user.tokens;
    charScanCount.textContent = user.scanCount;
    charUsernameDisplay.textContent = user.username;

    const lvInfo = getLevelInfo(user.lifetimeTokens);
    charLevelNum.textContent = lvInfo.current.level;
    charLevelTitle.textContent = locText(lvInfo.current.title, lang);
    charLevelFill.style.width = `${lvInfo.progressPct.toFixed(1)}%`;
    charLevelNext.textContent = lvInfo.next
      ? trStr(lang, "levelProgressText", { cur: user.lifetimeTokens, next: lvInfo.next.minTokens, nextLv: lvInfo.next.level })
      : trStr(lang, "maxLevelText", { cur: user.lifetimeTokens });

    avatarMainSvg.innerHTML = buildAvatarSvg(user, { zoomFace: avatarFaceZoom });
    if (avatarZoomBtn) {
      avatarZoomBtn.classList.toggle("is-active", avatarFaceZoom);
      avatarZoomBtn.textContent = trStr(lang, avatarFaceZoom ? "zoomBodyBtn" : "zoomFaceBtn");
    }

    // Helper for chip lists
    const renderAvatarChips = (containerEl, items, key, fallbackVal) => {
      if (!containerEl) return;
      containerEl.innerHTML = "";
      (items || []).forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `style-chip-btn${(user.avatar[key] || fallbackVal) === item.id ? " is-selected" : ""}`;
        btn.textContent = locText(item.name, lang);
        btn.addEventListener("click", () => {
          user.avatar[key] = item.id;
          saveStore();
          refreshAllViews();
        });
        containerEl.appendChild(btn);
      });
    };

    // Gender buttons
    genderFemaleBtn.classList.toggle("is-selected", gender === "female");
    genderMaleBtn.classList.toggle("is-selected", gender === "male");

    // Skin Tones
    skinToneOptionsEl.innerHTML = "";
    DATA_SOURCE.AVATAR_OPTIONS.skinTones.forEach((tone) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tone-swatch-btn${user.avatar.skinTone === tone.id ? " is-selected" : ""}`;
      btn.style.backgroundColor = tone.main;
      btn.title = locText(tone.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.skinTone = tone.id;
        saveStore();
        refreshAllViews();
      });
      skinToneOptionsEl.appendChild(btn);
    });

    // Face Shape, Eye Shape, Eyebrows, Mouth Style
    renderAvatarChips(faceShapeOptionsEl, DATA_SOURCE.AVATAR_OPTIONS.faceShapes, "faceShape", "oval");
    renderAvatarChips(eyeShapeOptionsEl, DATA_SOURCE.AVATAR_OPTIONS.eyeShapes, "eyeShape", "almond");
    renderAvatarChips(mouthStyleOptionsEl, DATA_SOURCE.AVATAR_OPTIONS.mouthStyles, "mouthStyle", "smile");
    renderAvatarChips(lashStyleOptionsEl, DATA_SOURCE.AVATAR_OPTIONS.lashStyles, "lashes", "natural");
    renderAvatarChips(outfitStyleOptionsEl, DATA_SOURCE.AVATAR_OPTIONS.outfitStyles, "outfitStyle", "tshirt");
    renderAvatarChips(headAccOptionsEl, DATA_SOURCE.AVATAR_OPTIONS.headAccessories, "headAccessory", "none");

    // Eyebrow Styles
    if (eyebrowStyleOptionsEl) {
      eyebrowStyleOptionsEl.innerHTML = "";
      (DATA_SOURCE.AVATAR_OPTIONS.eyebrowStyles || []).forEach((eb) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `style-chip-btn${(user.avatar.eyebrowStyle || "natural") === eb.id ? " is-selected" : ""}`;
        btn.textContent = locText(eb.name, lang);
        btn.addEventListener("click", () => {
          user.avatar.eyebrowStyle = eb.id;
          saveStore();
          refreshAllViews();
        });
        eyebrowStyleOptionsEl.appendChild(btn);
      });
    }

    // Gender-specific Hair Styles
    hairStyleOptionsEl.innerHTML = "";
    const hairs = DATA_SOURCE.AVATAR_OPTIONS.hairStylesByGender[gender] || [];
    hairs.forEach((hs) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `style-chip-btn${user.avatar.hairStyle === hs.id && !user.equipped.hair_special ? " is-selected" : ""}`;
      btn.textContent = locText(hs.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.hairStyle = hs.id;
        user.equipped.hair_special = null;
        saveStore();
        refreshAllViews();
      });
      hairStyleOptionsEl.appendChild(btn);
    });

    // Hair Colors (supports split-dye dual swatch!)
    hairColorOptionsEl.innerHTML = "";
    DATA_SOURCE.AVATAR_OPTIONS.hairColors.forEach((hc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tone-swatch-btn${user.avatar.hairColor === hc.id ? " is-selected" : ""}`;
      if (hc.splitHex) {
        btn.style.background = `linear-gradient(90deg, ${hc.hex} 50%, ${hc.splitHex} 50%)`;
      } else {
        btn.style.backgroundColor = hc.hex;
      }
      btn.title = locText(hc.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.hairColor = hc.id;
        saveStore();
        refreshAllViews();
      });
      hairColorOptionsEl.appendChild(btn);
    });

    // Eye Colors (supports heterochromia dual swatch!)
    eyeStyleOptionsEl.innerHTML = "";
    DATA_SOURCE.AVATAR_OPTIONS.eyeColors.forEach((ec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tone-swatch-btn${user.avatar.eyeColor === ec.id ? " is-selected" : ""}`;
      if (ec.rightHex) {
        btn.style.background = `linear-gradient(90deg, ${ec.hex} 50%, ${ec.rightHex} 50%)`;
      } else {
        btn.style.backgroundColor = ec.hex;
      }
      btn.title = locText(ec.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.eyeColor = ec.id;
        saveStore();
        refreshAllViews();
      });
      eyeStyleOptionsEl.appendChild(btn);
    });

    // Gender-specific Facial Details & Piercings
    facialExtraOptionsEl.innerHTML = "";
    const extras = DATA_SOURCE.AVATAR_OPTIONS.facialExtrasByGender[gender] || [];
    extras.forEach((ex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `style-chip-btn${user.avatar.facialExtra === ex.id ? " is-selected" : ""}`;
      btn.textContent = locText(ex.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.facialExtra = ex.id;
        saveStore();
        refreshAllViews();
      });
      facialExtraOptionsEl.appendChild(btn);
    });

    // Makeup: Eyeliner
    if (eyelinerStyleOptionsEl) {
      eyelinerStyleOptionsEl.innerHTML = "";
      (DATA_SOURCE.AVATAR_OPTIONS.eyelinerStyles || []).forEach((el) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `style-chip-btn${(user.avatar.eyeliner || "none") === el.id ? " is-selected" : ""}`;
        btn.textContent = locText(el.name, lang);
        btn.addEventListener("click", () => {
          user.avatar.eyeliner = el.id;
          saveStore();
          refreshAllViews();
        });
        eyelinerStyleOptionsEl.appendChild(btn);
      });
    }

    // Makeup: Eyeshadow
    if (eyeshadowColorOptionsEl) {
      eyeshadowColorOptionsEl.innerHTML = "";
      (DATA_SOURCE.AVATAR_OPTIONS.eyeshadowColors || []).forEach((es) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `tone-swatch-btn${es.id === "none" ? " is-none-swatch" : ""}${(user.avatar.eyeshadow || "none") === es.id ? " is-selected" : ""}`;
        if (es.id !== "none") btn.style.backgroundColor = es.hex;
        btn.title = locText(es.name, lang);
        btn.addEventListener("click", () => {
          user.avatar.eyeshadow = es.id;
          saveStore();
          refreshAllViews();
        });
        eyeshadowColorOptionsEl.appendChild(btn);
      });
    }

    // Makeup: Lipstick & Lip Gloss
    if (lipColorOptionsEl) {
      lipColorOptionsEl.innerHTML = "";
      (DATA_SOURCE.AVATAR_OPTIONS.lipColors || []).forEach((lp) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `tone-swatch-btn${(user.avatar.lipColor || "natural") === lp.id ? " is-selected" : ""}`;
        btn.style.backgroundColor = lp.hex;
        btn.title = locText(lp.name, lang);
        btn.addEventListener("click", () => {
          user.avatar.lipColor = lp.id;
          saveStore();
          refreshAllViews();
        });
        lipColorOptionsEl.appendChild(btn);
      });
    }

    // Makeup: Blush & Highlighter
    if (blushStyleOptionsEl) {
      blushStyleOptionsEl.innerHTML = "";
      (DATA_SOURCE.AVATAR_OPTIONS.blushStyles || []).forEach((bl) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `style-chip-btn${(user.avatar.blushStyle || "none") === bl.id ? " is-selected" : ""}`;
        btn.textContent = locText(bl.name, lang);
        btn.addEventListener("click", () => {
          user.avatar.blushStyle = bl.id;
          saveStore();
          refreshAllViews();
        });
        blushStyleOptionsEl.appendChild(btn);
      });
    }

    // Optical Glasses Styles
    glassesStyleOptionsEl.innerHTML = "";
    (DATA_SOURCE.AVATAR_OPTIONS.glassesStyles || []).forEach((gl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `style-chip-btn${user.avatar.glasses === gl.id ? " is-selected" : ""}`;
      btn.textContent = locText(gl.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.glasses = gl.id;
        saveStore();
        refreshAllViews();
      });
      glassesStyleOptionsEl.appendChild(btn);
    });

    // Neck Accessories
    if (neckAccOptionsEl) {
      neckAccOptionsEl.innerHTML = "";
      (DATA_SOURCE.AVATAR_OPTIONS.neckAccessories || []).forEach((na) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `style-chip-btn${(user.avatar.neckAccessory || "none") === na.id ? " is-selected" : ""}`;
        btn.textContent = locText(na.name, lang);
        btn.addEventListener("click", () => {
          user.avatar.neckAccessory = na.id;
          saveStore();
          refreshAllViews();
        });
        neckAccOptionsEl.appendChild(btn);
      });
    }

    // Base T-Shirt Color Swatches
    shirtColorOptionsEl.innerHTML = "";
    (DATA_SOURCE.AVATAR_OPTIONS.shirtColors || []).forEach((sc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tone-swatch-btn${user.avatar.shirtColor === sc.id ? " is-selected" : ""}`;
      btn.style.backgroundColor = sc.hex;
      btn.title = locText(sc.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.shirtColor = sc.id;
        saveStore();
        refreshAllViews();
      });
      shirtColorOptionsEl.appendChild(btn);
    });

    // Pants Color Swatches
    pantsColorOptionsEl.innerHTML = "";
    (DATA_SOURCE.AVATAR_OPTIONS.pantsColors || []).forEach((pc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tone-swatch-btn${user.avatar.pantsColor === pc.id ? " is-selected" : ""}`;
      btn.style.backgroundColor = pc.hex;
      btn.title = locText(pc.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.pantsColor = pc.id;
        saveStore();
        refreshAllViews();
      });
      pantsColorOptionsEl.appendChild(btn);
    });

    // Shoe Color Swatches
    shoeColorOptionsEl.innerHTML = "";
    (DATA_SOURCE.AVATAR_OPTIONS.shoeColors || []).forEach((sh) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tone-swatch-btn${user.avatar.shoeColor === sh.id ? " is-selected" : ""}`;
      btn.style.backgroundColor = sh.hex;
      btn.title = locText(sh.name, lang);
      btn.addEventListener("click", () => {
        user.avatar.shoeColor = sh.id;
        saveStore();
        refreshAllViews();
      });
      shoeColorOptionsEl.appendChild(btn);
    });

    // Owned Items
    ownedItemsListEl.innerHTML = "";
    DATA_SOURCE.SHOP_ITEMS.filter((i) => user.ownedItems.includes(i.id)).forEach((item) => {
      const isEq = user.equipped[item.slot] === item.id;
      const row = document.createElement("div");
      row.className = "owned-item-row";
      row.innerHTML = `
        <div class="owned-item-left">
          <div class="mini-item-thumb">${buildItemPreviewSvg(item)}</div>
          <div>
            <span class="owned-item-title">${locText(item.name, lang)}</span>
            <span class="owned-item-cat">${locText(item.category, lang)}${isEq ? ` · ${trStr(lang, "wearingTag")}` : ""}</span>
          </div>
        </div>
        <button type="button" class="equip-toggle-btn${isEq ? " is-equipped" : ""}">
          ${isEq ? trStr(lang, "removeBtn") : trStr(lang, "equipBtn")}
        </button>`;
      row.querySelector("button").addEventListener("click", () => {
        user.equipped[item.slot] = isEq ? null : item.id;
        saveStore();
        refreshAllViews();
      });
      ownedItemsListEl.appendChild(row);
    });

    // Shop right under Character
    shopItemsGridEl.innerHTML = "";
    DATA_SOURCE.SHOP_ITEMS.filter((i) => i.showInShop).forEach((item) => {
      const owned = user.ownedItems.includes(item.id);
      const isEq = user.equipped[item.slot] === item.id;
      const canAfford = user.tokens >= item.price;

      const card = document.createElement("div");
      card.className = `shop-card${owned ? " is-owned" : ""}`;
      const btnHtml = owned
        ? `<button type="button" class="equip-toggle-btn${isEq ? " is-equipped" : ""}" style="width:100%;">${isEq ? trStr(lang, "removeBtn") : trStr(lang, "equipBtn")}</button>`
        : `<button type="button" class="shop-buy-btn" ${canAfford ? "" : "disabled"}>${
            canAfford
              ? trStr(lang, "buyBtnText", { price: item.price })
              : trStr(lang, "needMoreText", { price: item.price, diff: item.price - user.tokens })
          }</button>`;

      card.innerHTML = `
        <div>
          <div class="shop-art-box">
            ${owned ? `<span class="owned-pill-badge">${trStr(lang, "ownedBadge")}</span>` : ""}
            ${buildItemPreviewSvg(item)}
          </div>
          <h3 class="shop-item-name">${locText(item.name, lang)}</h3>
          <p class="shop-item-desc">${locText(item.description, lang)}</p>
        </div>
        ${btnHtml}`;

      const actionBtn = card.querySelector("button");
      if (owned) {
        actionBtn.addEventListener("click", () => {
          user.equipped[item.slot] = isEq ? null : item.id;
          saveStore();
          refreshAllViews();
        });
      } else if (canAfford) {
        actionBtn.addEventListener("click", () => openBuyConfirm(item));
      }
      shopItemsGridEl.appendChild(card);
    });

    // Badges & Achievements Showcase
    badgesGridEl.innerHTML = "";
    (DATA_SOURCE.ACHIEVEMENT_BADGES || []).forEach((badge) => {
      const unlocked = (user.unlockedBadges || []).includes(badge.id);
      const card = document.createElement("div");
      card.className = `badge-card${unlocked ? " is-unlocked" : ""}`;
      card.innerHTML = `
        <span class="badge-card-icon" aria-hidden="true">${badge.icon}</span>
        <span class="badge-card-name">${locText(badge.name, lang)}</span>
        <span class="badge-card-desc">${locText(badge.desc, lang)}</span>
        <span class="badge-card-status">${unlocked ? trStr(lang, "badgeUnlockedText") : trStr(lang, "badgeLockedText")}</span>`;
      badgesGridEl.appendChild(card);
    });

    // Milestones
    milestonesListEl.innerHTML = "";
    DATA_SOURCE.MILESTONES.forEach((ms) => {
      const done = user.claimedMilestones.includes(ms.id);
      const val = ms.type === "scans" ? user.scanCount : user.discoveredIds.length;
      const row = document.createElement("div");
      row.className = `milestone-row${done ? " is-complete" : ""}`;
      row.innerHTML = `
        <div>
          <strong class="owned-item-title">${locText(ms.title, lang)}</strong>
          <span class="owned-item-cat">${locText(ms.desc, lang)} (+${ms.giftTokens} 🪙)</span>
        </div>
        <span class="milestone-badge">${done ? trStr(lang, "claimedTag") : `${Math.min(ms.target, val)}/${ms.target}`}</span>`;
      milestonesListEl.appendChild(row);
    });
  }

  function refreshSettingsTab() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";

    themeLightBtn.classList.toggle("is-selected", user.theme !== "dark");
    themeDarkBtn.classList.toggle("is-selected", user.theme === "dark");
    langTrBtn.classList.toggle("is-selected", lang === "tr");
    langEnBtn.classList.toggle("is-selected", lang === "en");
    vibOnBtn.classList.toggle("is-selected", user.vibrationEnabled !== false);
    vibOffBtn.classList.toggle("is-selected", user.vibrationEnabled === false);

    toggleNotifBtn.textContent = user.morningNotifEnabled
      ? trStr(lang, "notifDisableBtn")
      : trStr(lang, "notifEnableBtn");

    settingsEmailDisplay.textContent = user.email;
    if (document.activeElement !== settingsUsernameInput) settingsUsernameInput.value = user.username;

    settingsIndSelect.innerHTML = "";
    Object.values(DATA_SOURCE.INDICATORS).forEach((ind) => {
      const opt = document.createElement("option");
      opt.value = ind.id;
      opt.textContent = locText(ind.name, lang);
      opt.selected = ind.id === user.activeIndicatorId;
      settingsIndSelect.appendChild(opt);
    });

    selectedRatingStars = (user.rating && user.rating.stars) || selectedRatingStars || 5;
    starButtons.forEach((b) => b.classList.toggle("is-lit", Number(b.dataset.star) <= selectedRatingStars));
    if (user.rating && user.rating.stars > 0) {
      ratingSavedMsg.textContent = trStr(lang, "ratingThanks", { stars: user.rating.stars });
      ratingSavedMsg.hidden = false;
    } else {
      ratingSavedMsg.hidden = true;
    }
  }

  function openElementModal(el) {
    const lang = activeLang();
    const u = currentUser();
    if (u) {
      if (!u.viewedElementIds.includes(el.z)) u.viewedElementIds.push(el.z);
      incrementDailyQuestMetric(u, "elementsViewed", 1);
      const evs = checkUnlocksAndMilestones(u);
      saveStore();
      evs.forEach((ev) => showToast(ev.icon, ev.message));
      refreshHomeTab();
      refreshCharacterAndShopTab();
    }
    const typeInfo = DATA_SOURCE.ELEMENT_TYPES[el.type] || DATA_SOURCE.ELEMENT_TYPES.nonmetal;
    elModalImage.innerHTML = buildElementVisualSvg(el, lang);
    elModalName.textContent = `${locText(el.name, lang)} (${el.symbol})`;
    elModalZ.textContent = el.z;
    elModalType.textContent = locText(typeInfo.name, lang);
    elModalColorSwatch.style.backgroundColor = el.colorHex;
    elModalColorName.textContent = locText(el.colorName, lang);
    elModalCaution.textContent = locText(el.caution, lang);
    elementModal.hidden = false;
  }

  function refreshTableTab() {
    const lang = activeLang();
    tableLegendEl.innerHTML = "";
    Object.values(DATA_SOURCE.ELEMENT_TYPES).forEach((tInfo) => {
      const chip = document.createElement("span");
      chip.className = "legend-chip";
      chip.style.backgroundColor = tInfo.bg;
      chip.style.borderColor = tInfo.border;
      chip.style.color = tInfo.text;
      chip.textContent = locText(tInfo.name, lang);
      tableLegendEl.appendChild(chip);
    });

    periodicTableGridEl.innerHTML = "";
    DATA_SOURCE.PERIODIC_ELEMENTS.forEach((el) => {
      const tInfo = DATA_SOURCE.ELEMENT_TYPES[el.type] || DATA_SOURCE.ELEMENT_TYPES.nonmetal;
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "pt-cell";
      cell.style.gridRow = String(el.row);
      cell.style.gridColumn = String(el.col);
      cell.style.backgroundColor = tInfo.bg;
      cell.style.borderColor = tInfo.border;
      cell.style.color = tInfo.text;
      cell.setAttribute("aria-label", `${locText(el.name, lang)} (${el.symbol}), ${el.z}`);
      cell.innerHTML = `
        <span class="pt-z">${el.z}</span>
        <span class="pt-sym">${el.symbol}</span>
        <span class="pt-name">${locText(el.name, lang)}</span>`;
      cell.addEventListener("click", () => openElementModal(el));
      periodicTableGridEl.appendChild(cell);
    });
  }

  function refreshHistoryPane() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    const history = Array.isArray(user.scanHistory) ? user.scanHistory : [];

    let acidCount = 0;
    let baseCount = 0;
    let neutralCount = 0;
    history.forEach((item) => {
      if (item.category === "acidic") acidCount++;
      else if (item.category === "basic") baseCount++;
      else neutralCount++;
    });

    histCountTotal.textContent = history.length;
    histCountAcid.textContent = acidCount;
    histCountBase.textContent = baseCount;
    histCountNeutral.textContent = neutralCount;

    scanHistoryListEl.innerHTML = "";
    if (history.length === 0) {
      clearHistoryBtn.hidden = true;
      scanHistoryListEl.innerHTML = `<div class="surface-card"><p class="muted-small" style="text-align:center;">${trStr(lang, "historyEmpty")}</p></div>`;
      return;
    }

    clearHistoryBtn.hidden = false;
    history.forEach((entry) => {
      const d = new Date(entry.timestamp || Date.now());
      const dateStr = d.toLocaleString(lang === "en" ? "en-US" : "tr-TR", {
        day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
      });
      const indObj = DATA_SOURCE.INDICATORS[entry.indicatorId] || DATA_SOURCE.INDICATORS.universal;
      const badgeCls = entry.category === "acidic" ? "is-acid" : entry.category === "basic" ? "is-base" : "is-neutral";
      const catLabel = entry.category === "acidic"
        ? trStr(lang, "historyStatAcidic")
        : entry.category === "basic"
        ? trStr(lang, "historyStatBasic")
        : trStr(lang, "historyStatNeutral");

      const row = document.createElement("div");
      row.className = "history-item-card";
      row.innerHTML = `
        <div class="history-item-left">
          <span class="history-color-dot" style="background:${entry.detectedHex || "#94A3B8"};"></span>
          <div>
            <span class="history-ph-title">${entry.rangeText || `pH ${entry.ph}`} (≈ ${entry.ph})</span>
            <span class="history-meta-sub">${locText(indObj.name, lang)} · ${dateStr}</span>
          </div>
        </div>
        <span class="history-type-badge ${badgeCls}">${catLabel}</span>`;
      scanHistoryListEl.appendChild(row);
    });
  }

  function refreshAllViews() {
    applyTranslations();
    refreshHomeTab();
    refreshLessonsTab();
    refreshTableTab();
    refreshLeaderboardTab();
    refreshCharacterAndShopTab();
    refreshSettingsTab();
    refreshHistoryPane();
  }

  // ============================================================================
  // 8. Scan Execution, Result Screen, Gifts & Modals
  // ============================================================================
  function handleScan() {
    const user = currentUser();
    if (!user) return;
    const rawAvg = sampleTargetBoxAverageRgb();
    if (!rawAvg) return;
    const avg = applyWhiteBalance(rawAvg, whiteBalanceGains);

    const lang = user.lang || "tr";
    const match = matchIndicatorColor(avg.r, avg.g, avg.b, user.activeIndicatorId, lang);
    const outcome = applyScanOutcome(user, match, Date.now());
    saveStore();
    stopCamera();
    refreshAllViews();
    renderResultScreen(user, match, outcome);
    if (match.confident) syncLiveLeaderboard({ pushUser: true });
  }

  function setWarningBullets(items) {
    warningList.innerHTML = "";
    if (!items || items.length === 0) { warningList.hidden = true; return; }
    items.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      warningList.appendChild(li);
    });
    warningList.hidden = false;
  }

  function renderResultScreen(user, match, outcome) {
    const lang = user.lang || "tr";
    resultScreen.className = "result-screen";
    warningBanner.className = "warning-banner";
    safetyBadgeBox.hidden = true;
    scanRewardBanner.hidden = true;
    scanRewardBanner.className = "scan-reward-banner";

    detectedSwatch.style.backgroundColor = match.detectedHex;
    detectedColorName.textContent = match.detectedName;
    activeIndicatorNote.textContent = match.indicator.id === "universal" ? "" : ` (${locText(match.indicator.name, lang)}) `;

    if (!match.confident) {
      warningBanner.classList.add("banner-low");
      warningIcon.textContent = "⚠";
      warningTitle.textContent = trStr(lang, "lowConfidenceTitle");
      warningSubtitle.textContent = trStr(lang, "lowConfidenceSub");
      setWarningBullets([trStr(lang, "lowConfidenceBullet")]);
      phRangeText.textContent = trStr(lang, "lowConfidenceTitle");
      phRangeText.classList.add("is-low-confidence");
      phClassBadge.hidden = true;
      refSwatchRow.hidden = true;
      phScaleSection.hidden = true;
      similarSection.hidden = true;
      resultAvatarSvg.innerHTML = buildAvatarSvg(user, { mood: "puzzled" });
      resultAvatarMood.textContent = "🔍";
      resultScreen.hidden = false;
      resultScreen.scrollTop = 0;
      return;
    }

    phRangeText.classList.remove("is-low-confidence");
    phRangeText.textContent = match.rangeText;
    phClassBadge.hidden = false;
    phClassIcon.textContent = match.classIcon;
    phClassLabel.textContent = match.label;

    refSwatchRow.hidden = false;
    referenceSwatch.style.backgroundColor = match.matchedStop.hex;
    refCaption.textContent = locText(match.indicator.name, lang);
    referenceColorName.textContent = `${locText(match.matchedStop.name, lang)} (${match.matchedStop.range})`;

    phScaleSection.hidden = false;
    const clampedPh = Math.max(0, Math.min(14, match.estimatedPh));
    scaleMarkerTag.textContent = match.rangeText;
    scaleMarker.style.left = "50%";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      scaleMarker.style.left = `${((clampedPh / 14) * 100).toFixed(2)}%`;
    }));

    similarSection.hidden = false;
    scaleSubstancePins.innerHTML = "";
    similarList.innerHTML = "";
    match.similarSubstances.forEach((sub, idx) => {
      const pin = document.createElement("span");
      pin.className = "substance-pin";
      pin.style.left = `${((sub.ph / 14) * 100).toFixed(2)}%`;
      pin.textContent = sub.icon;
      scaleSubstancePins.appendChild(pin);

      const isDisc = user.discoveredIds.includes(sub.id);
      const card = document.createElement("div");
      card.className = `similar-card${idx === 0 ? " is-closest" : ""}`;
      card.innerHTML = `
        <span class="similar-star">${isDisc ? "⭐" : ""}</span>
        <span class="similar-emoji">${sub.icon}</span>
        <span class="similar-name">${locText(sub.name, lang)}</span>
        <span class="similar-ph">pH ${sub.phDisplay}</span>`;
      similarList.appendChild(card);
    });

    const ownsGoggles = user.ownedItems.includes("safety_goggles");
    if (match.tier === "danger") {
      resultAvatarSvg.innerHTML = buildAvatarSvg(user, { mood: "danger_alert", forceGoggles: ownsGoggles });
      resultAvatarMood.textContent = ownsGoggles ? "🥽" : "❗";
    } else if (match.estimatedPh >= 6.5 && match.estimatedPh <= 7.5) {
      resultAvatarSvg.innerHTML = buildAvatarSvg(user, { mood: "happy_neutral" });
      resultAvatarMood.textContent = "😊";
    } else if (match.tier === "caution") {
      resultAvatarSvg.innerHTML = buildAvatarSvg(user, { mood: "careful" });
      resultAvatarMood.textContent = "⚠️";
    } else {
      resultAvatarSvg.innerHTML = buildAvatarSvg(user, { mood: "curious" });
      resultAvatarMood.textContent = `@${user.username}`;
    }

    if (outcome.reason === "rewarded" && outcome.grantedTokens > 0) {
      scanRewardBanner.hidden = false;
      const discText = outcome.discoveredSubstance
        ? trStr(lang, "rewardNewDiscovery", { bonus: outcome.discoveryBonus, name: locText(outcome.discoveredSubstance.name, lang) })
        : "";
      scanRewardBanner.textContent = trStr(lang, "rewardEarnedBanner", { tokens: outcome.grantedTokens }) + discText;
      spawnTokenPopup(`+${outcome.grantedTokens} 🪙`);
    } else if (outcome.reason === "cooldown") {
      scanRewardBanner.hidden = false;
      scanRewardBanner.classList.add("is-muted");
      scanRewardBanner.textContent = trStr(lang, "cooldownBanner", { s: outcome.waitSeconds });
    } else if (outcome.reason === "daily_cap") {
      scanRewardBanner.hidden = false;
      scanRewardBanner.classList.add("is-muted");
      scanRewardBanner.textContent = trStr(lang, "dailyCapBanner");
    }

    if (match.tier === "danger") {
      resultScreen.classList.add("tier-danger");
      warningIcon.textContent = "❗";
      warningTitle.textContent = match.estimatedPh < 2 ? trStr(lang, "dangerAcidTitle") : trStr(lang, "dangerBaseTitle");
      warningSubtitle.textContent = trStr(lang, "dangerSubtitle");
      setWarningBullets(DATA_SOURCE.EXTREME_DANGER_WARNINGS[lang] || DATA_SOURCE.EXTREME_DANGER_WARNINGS.tr);
      safetyBadgeClaimedThisScan = false;
      safetyBadgeBox.hidden = false;
      claimSafetyBadgeBtn.disabled = false;
      claimSafetyBadgeBtn.textContent = trStr(lang, "safetyBadgeBtn");
      if (user.vibrationEnabled !== false) {
        try { if (typeof navigator.vibrate === "function") navigator.vibrate([320, 110, 320, 110, 450]); } catch (_) {}
      }
    } else if (match.tier === "caution") {
      warningBanner.classList.add("banner-caution");
      warningIcon.textContent = "⚠";
      warningTitle.textContent = trStr(lang, "cautionTitle", { label: match.label });
      warningSubtitle.textContent = match.noteOverride || trStr(lang, "cautionSubtitle");
      setWarningBullets([trStr(lang, "cautionBullet1"), trStr(lang, "cautionBullet2")]);
    } else if (match.tier === "mild-acid") {
      warningBanner.classList.add("banner-mild-acid");
      warningIcon.textContent = "ⓘ";
      warningTitle.textContent = trStr(lang, "mildAcidTitle");
      warningSubtitle.textContent = trStr(lang, "mildAcidSub");
      setWarningBullets([]);
    } else if (match.tier === "mild-base") {
      warningBanner.classList.add("banner-mild-base");
      warningIcon.textContent = "ⓘ";
      warningTitle.textContent = trStr(lang, "mildBaseTitle");
      warningSubtitle.textContent = match.noteOverride || trStr(lang, "mildBaseSub");
      setWarningBullets([]);
    } else {
      warningBanner.classList.add("banner-neutral");
      warningIcon.textContent = "✔";
      warningTitle.textContent = trStr(lang, "neutralWarnTitle");
      warningSubtitle.textContent = trStr(lang, "neutralWarnSub");
      setWarningBullets([]);
    }

    if (outcome.events) outcome.events.forEach((ev) => showToast(ev.icon, ev.message));
    resultScreen.hidden = false;
    resultScreen.scrollTop = 0;
  }

  function handleClaimSafetyBadge() {
    const user = currentUser();
    if (!user || safetyBadgeClaimedThisScan) return;
    safetyBadgeClaimedThisScan = true;
    const lang = user.lang || "tr";
    const res = claimSafetyBadge(user, Date.now());
    saveStore();
    refreshAllViews();
    claimSafetyBadgeBtn.disabled = true;
    if (res.granted > 0) {
      claimSafetyBadgeBtn.textContent = trStr(lang, "safetyBadgeClaimed", { n: res.granted });
      spawnTokenPopup(`🛡️ +${res.granted} 🪙`);
      if (res.events) res.events.forEach((ev) => showToast(ev.icon, ev.message));
    } else if (res.reason === "cooldown") {
      claimSafetyBadgeBtn.textContent = trStr(lang, "safetyBadgeCooldown");
    } else {
      claimSafetyBadgeBtn.textContent = trStr(lang, "safetyBadgeCap");
    }
  }

  function handleOpenDailyGift() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    const today = getLocalDateKey();
    if (user.lastDailyGiftDate === today) {
      showToast("⏳", trStr(lang, "dailyGiftWaitToast"));
      return;
    }
    const min = DATA_SOURCE.REWARD_CONFIG.dailyGiftMin;
    const max = DATA_SOURCE.REWARD_CONFIG.dailyGiftMax;
    const bonus = Math.floor(Math.random() * (max - min + 1)) + min;
    user.lastDailyGiftDate = today;
    user.tokens += bonus;
    user.lifetimeTokens += bonus;
    const events = checkUnlocksAndMilestones(user);
    saveStore();
    refreshAllViews();
    spawnTokenPopup(`🎁 +${bonus} 🪙`);
    showToast("🎉", trStr(lang, "dailyGiftOpenedToast", { n: bonus }));
    events.forEach((ev) => showToast(ev.icon, ev.message));
  }

  function openBuyConfirm(item) {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    pendingBuyItemId = item.id;
    buyConfirmPreview.innerHTML = buildItemPreviewSvg(item);
    buyConfirmTitle.textContent = trStr(lang, "confirmBuyTitle", { name: locText(item.name, lang) });
    buyConfirmDesc.textContent = trStr(lang, "confirmBuyDesc", { price: item.price, tokens: user.tokens });
    buyConfirmModal.hidden = false;
  }

  function confirmPurchase() {
    const user = currentUser();
    if (!user || !pendingBuyItemId) return;
    const item = DATA_SOURCE.SHOP_ITEMS.find((i) => i.id === pendingBuyItemId);
    pendingBuyItemId = null;
    buyConfirmModal.hidden = true;
    if (!item || user.ownedItems.includes(item.id) || user.tokens < item.price) return;
    user.tokens -= item.price;
    user.ownedItems.push(item.id);
    user.equipped[item.slot] = item.id;
    saveStore();
    refreshAllViews();
    spawnTokenPopup(`🧪 ${locText(item.name, user.lang)}!`);
  }

  function switchTab(tabName) {
    if (tabName !== "home") stopCamera();
    tabHome.hidden = tabName !== "home";
    tabLessons.hidden = tabName !== "lessons";
    tabTable.hidden = tabName !== "table";
    tabLeaderboard.hidden = tabName !== "leaderboard";
    tabCharacter.hidden = tabName !== "character";
    tabSettings.hidden = tabName !== "settings";
    tabButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.tab === tabName));
    if (tabName === "leaderboard") syncLiveLeaderboard({ pushUser: true });
    refreshAllViews();
  }

  function switchSettingsSubTab(sub) {
    const isHist = sub === "history";
    settingsPaneGeneral.hidden = isHist;
    settingsPaneHistory.hidden = !isHist;
    settingsSubtabBtnGeneral.classList.toggle("is-active", !isHist);
    settingsSubtabBtnHistory.classList.toggle("is-active", isHist);
    if (isHist) refreshHistoryPane();
  }

  function openIndicatorModal() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    indicatorOptionsEl.innerHTML = "";
    Object.values(DATA_SOURCE.INDICATORS).forEach((ind) => {
      const sel = ind.id === user.activeIndicatorId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `indicator-option${sel ? " is-selected" : ""}`;
      btn.innerHTML = `<span><span class="indicator-opt-name">${locText(ind.name, lang)}</span><span class="indicator-opt-sub">${locText(ind.subtitle, lang)}</span></span><strong>${sel ? "✓" : ""}</strong>`;
      btn.addEventListener("click", () => {
        user.activeIndicatorId = ind.id;
        saveStore();
        indicatorModal.hidden = true;
        refreshAllViews();
      });
      indicatorOptionsEl.appendChild(btn);
    });
    indicatorModal.hidden = false;
  }

  function openReferenceChart() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    referenceChartContent.innerHTML = "";
    Object.values(DATA_SOURCE.INDICATORS).forEach((ind) => {
      const isAct = ind.id === user.activeIndicatorId;
      const stopsHtml = ind.stops.map((st) => `<div class="ref-stop-chip"><span class="ref-stop-dot" style="background:${st.hex};"></span><span class="ref-stop-label">${locText(st.name, lang)}</span><span class="ref-stop-ph">${st.range}</span></div>`).join("");
      const card = document.createElement("div");
      card.className = `ref-chart-card${isAct ? " is-active-ind" : ""}`;
      card.innerHTML = `
        <div class="ref-chart-top">
          <div><strong class="indicator-opt-name">${locText(ind.name, lang)}</strong><span class="indicator-opt-sub">${locText(ind.subtitle, lang)}</span></div>
          <button type="button" class="equip-toggle-btn${isAct ? " is-equipped" : ""}">${isAct ? trStr(lang, "activeTag") : trStr(lang, "useTag")}</button>
        </div>
        <div class="ref-swatches-strip">${stopsHtml}</div>`;
      card.querySelector("button").addEventListener("click", () => {
        user.activeIndicatorId = ind.id;
        saveStore();
        openReferenceChart();
        refreshAllViews();
      });
      referenceChartContent.appendChild(card);
    });
    referenceModal.hidden = false;
  }

  function openDiscoveryBook() {
    const user = currentUser();
    if (!user) return;
    const lang = user.lang || "tr";
    discoveryBookList.innerHTML = "";
    DATA_SOURCE.EVERYDAY_SUBSTANCES.forEach((sub) => {
      const found = user.discoveredIds.includes(sub.id);
      const row = document.createElement("div");
      row.className = `discovery-row${found ? " is-discovered" : ""}`;
      row.innerHTML = `
        <div class="discovery-left"><span class="discovery-emoji">${sub.icon}</span><div><span class="discovery-name">${locText(sub.name, lang)}</span><span class="discovery-ph">pH ${sub.phDisplay}</span></div></div>
        <span class="discovery-star-pill">${found ? trStr(lang, "discoveredStar") : trStr(lang, "undiscoveredStar")}</span>`;
      discoveryBookList.appendChild(row);
    });
    discoveryModal.hidden = false;
  }

  function openSafetyGuide() {
    const lang = activeLang();
    const u = currentUser();
    if (u) {
      u.safetyReadCount = (u.safetyReadCount || 0) + 1;
      const evs = checkUnlocksAndMilestones(u);
      saveStore();
      evs.forEach((ev) => showToast(ev.icon, ev.message));
      refreshCharacterAndShopTab();
    }
    document.getElementById("t-safety-guide-title").textContent = trStr(lang, "safetyRulesBtn");
    safetyGuideList.innerHTML = "";
    (DATA_SOURCE.EXTREME_DANGER_WARNINGS[lang] || DATA_SOURCE.EXTREME_DANGER_WARNINGS.tr).forEach((rule) => {
      const li = document.createElement("li");
      li.textContent = rule;
      safetyGuideList.appendChild(li);
    });
    safetyGuideModal.hidden = false;
  }

  // ============================================================================
  // 9. Event Listeners
  // ============================================================================
  authLangToggle.addEventListener("click", () => {
    store.globalLang = store.globalLang === "tr" ? "en" : "tr";
    saveStore();
    applyTranslations();
  });

  emailLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    beginAccountAuth(loginEmailInput.value, "email");
  });

  googleLoginBtn.addEventListener("click", () => { googlePickerModal.hidden = false; });
  document.querySelectorAll(".google-acc-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      googlePickerModal.hidden = true;
      beginAccountAuth(btn.dataset.email, "google");
    });
  });
  customGoogleGo.addEventListener("click", () => {
    const val = customGoogleEmail.value.trim();
    if (val && val.includes("@")) {
      googlePickerModal.hidden = true;
      beginAccountAuth(val, "google");
    }
  });
  googlePickerCancel.addEventListener("click", () => { googlePickerModal.hidden = true; });
  authStepUsername.addEventListener("submit", completeUsernameStep);

  tabButtons.forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

  openCameraBtn.addEventListener("click", openCameraForScan);
  whiteBalanceBtn.addEventListener("click", handleWhiteBalanceCalibration);
  torchBtn.addEventListener("click", handleTorchToggle);
  closeCameraBtn.addEventListener("click", stopCamera);
  scanBtn.addEventListener("click", handleScan);

  quizNextBtn.addEventListener("click", () => {
    activeQuizIndex = (activeQuizIndex + 1) % (DATA_SOURCE.CHEMISTRY_QUIZ.length || 1);
    quizAnsweredCurrent = false;
    refreshQuizCard();
  });

  leaderboardRefreshBtn.addEventListener("click", () => {
    syncLiveLeaderboard({ pushUser: true });
  });

  scanAgainBtn.addEventListener("click", () => {
    try { if (typeof navigator.vibrate === "function") navigator.vibrate(0); } catch (_) {}
    resultScreen.hidden = true;
    switchTab("home");
    openCameraForScan();
  });

  backToHomeBtn.addEventListener("click", () => {
    try { if (typeof navigator.vibrate === "function") navigator.vibrate(0); } catch (_) {}
    resultScreen.hidden = true;
    stopCamera();
    switchTab("home");
  });

  claimSafetyBadgeBtn.addEventListener("click", handleClaimSafetyBadge);
  homeDailyGiftBtn.addEventListener("click", handleOpenDailyGift);
  changeIndBtn.addEventListener("click", openIndicatorModal);
  indicatorModalClose.addEventListener("click", () => { indicatorModal.hidden = true; });

  ["open-chart-btn-1", "open-chart-btn-2", "open-chart-btn-3"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openReferenceChart);
  });
  referenceClose.addEventListener("click", () => { referenceModal.hidden = true; });

  ["open-discovery-btn-1", "open-discovery-btn-2", "open-discovery-btn-3"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openDiscoveryBook);
  });
  discoveryClose.addEventListener("click", () => { discoveryModal.hidden = true; });

  openSafetyGuideBtn.addEventListener("click", openSafetyGuide);
  safetyGuideClose.addEventListener("click", () => { safetyGuideModal.hidden = true; });
  buyCancelBtn.addEventListener("click", () => { pendingBuyItemId = null; buyConfirmModal.hidden = true; });
  buyConfirmBtn.addEventListener("click", confirmPurchase);

  // Gender Switch (Adapts Hair Styles & Facial Details automatically!)
  function selectGender(newGender) {
    const u = currentUser();
    if (!u) return;
    u.avatar.gender = newGender;
    const hairs = DATA_SOURCE.AVATAR_OPTIONS.hairStylesByGender[newGender] || [];
    u.avatar.hairStyle = hairs[0] ? hairs[0].id : "m_fade";
    u.avatar.facialExtra = "none";
    u.equipped.hair_special = null;
    saveStore();
    refreshAllViews();
  }
  genderFemaleBtn.addEventListener("click", () => selectGender("female"));
  genderMaleBtn.addEventListener("click", () => selectGender("male"));

  // Face Zoom Toggle
  if (avatarZoomBtn) {
    avatarZoomBtn.addEventListener("click", () => {
      avatarFaceZoom = !avatarFaceZoom;
      refreshAllViews();
    });
  }

  // Character Customizer 4-Tab Switcher (Face | Hair | Makeup | Style)
  custTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.custPanel;
      custTabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      Object.entries(custPanels).forEach(([key, panel]) => {
        if (panel) panel.hidden = key !== target;
      });
      // Auto-zoom into face when editing Makeup, and full-body when editing Style
      if (target === "makeup") {
        avatarFaceZoom = true;
        refreshAllViews();
      } else if (target === "style") {
        avatarFaceZoom = false;
        refreshAllViews();
      }
    });
  });

  // One-Tap Randomize Niche Character Look
  if (randomizeAvatarBtn) {
    randomizeAvatarBtn.addEventListener("click", () => {
      const u = currentUser();
      if (!u) return;
      const opts = DATA_SOURCE.AVATAR_OPTIONS;
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
      const g = u.avatar.gender || "male";
      u.avatar.skinTone = pick(opts.skinTones);
      u.avatar.faceShape = pick(opts.faceShapes);
      u.avatar.eyeShape = pick(opts.eyeShapes);
      u.avatar.mouthStyle = pick(opts.mouthStyles);
      u.avatar.hairStyle = pick(opts.hairStylesByGender[g] || opts.hairStylesByGender.male);
      u.avatar.hairColor = pick(opts.hairColors);
      u.avatar.eyeColor = pick(opts.eyeColors);
      u.avatar.eyebrowStyle = pick(opts.eyebrowStyles);
      u.avatar.facialExtra = pick(opts.facialExtrasByGender[g] || opts.facialExtrasByGender.male);
      u.avatar.lashes = pick(opts.lashStyles);
      u.avatar.eyeliner = pick(opts.eyelinerStyles);
      u.avatar.eyeshadow = pick(opts.eyeshadowColors);
      u.avatar.lipColor = pick(opts.lipColors);
      u.avatar.blushStyle = pick(opts.blushStyles);
      u.avatar.outfitStyle = pick(opts.outfitStyles);
      u.avatar.headAccessory = pick(opts.headAccessories);
      u.avatar.glasses = pick(opts.glassesStyles);
      u.avatar.neckAccessory = pick(opts.neckAccessories);
      u.avatar.shirtColor = pick(opts.shirtColors);
      u.avatar.pantsColor = pick(opts.pantsColors);
      u.avatar.shoeColor = pick(opts.shoeColors);
      u.equipped.hair_special = null;
      saveStore();
      refreshAllViews();
    });
  }

  // Morning Notification Settings
  toggleNotifBtn.addEventListener("click", async () => {
    const u = currentUser();
    if (!u) return;
    const lang = u.lang || "tr";
    if (!u.morningNotifEnabled) {
      u.morningNotifEnabled = true;
      if (typeof Notification !== "undefined" && Notification.permission === "default") {
        try {
          const perm = await Notification.requestPermission();
          showToast("🔔", perm === "granted" ? trStr(lang, "notifEnabledToast") : trStr(lang, "notifBlockedToast"));
        } catch (_) {
          showToast("🔔", trStr(lang, "notifBlockedToast"));
        }
      } else {
        showToast("🔔", trStr(lang, "notifEnabledToast"));
      }
    } else {
      u.morningNotifEnabled = false;
    }
    saveStore();
    refreshSettingsTab();
  });

  testMorningNotifBtn.addEventListener("click", async () => {
    const u = currentUser();
    if (!u) return;
    if (typeof Notification !== "undefined" && Notification.permission === "default") {
      try { await Notification.requestPermission(); } catch (_) {}
    }
    sendMorningNotification(u, { isTest: true });
  });

  // Theme, Language, Vibration, Indicator, Rating & Username Settings
  themeLightBtn.addEventListener("click", () => {
    const u = currentUser(); if (!u) return;
    u.theme = "light"; store.globalTheme = "light"; saveStore(); applyTheme("light"); refreshSettingsTab();
  });
  themeDarkBtn.addEventListener("click", () => {
    const u = currentUser(); if (!u) return;
    u.theme = "dark"; store.globalTheme = "dark"; saveStore(); applyTheme("dark"); refreshSettingsTab();
  });
  langTrBtn.addEventListener("click", () => {
    const u = currentUser(); if (!u) return;
    u.lang = "tr"; store.globalLang = "tr"; saveStore(); refreshAllViews();
  });
  langEnBtn.addEventListener("click", () => {
    const u = currentUser(); if (!u) return;
    u.lang = "en"; store.globalLang = "en"; saveStore(); refreshAllViews();
  });
  vibOnBtn.addEventListener("click", () => { const u = currentUser(); if (!u) return; u.vibrationEnabled = true; saveStore(); refreshSettingsTab(); });
  vibOffBtn.addEventListener("click", () => { const u = currentUser(); if (!u) return; u.vibrationEnabled = false; saveStore(); refreshSettingsTab(); });
  settingsIndSelect.addEventListener("change", () => { const u = currentUser(); if (!u) return; u.activeIndicatorId = settingsIndSelect.value; saveStore(); refreshAllViews(); });

  starButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedRatingStars = Number(btn.dataset.star);
      starButtons.forEach((b) => b.classList.toggle("is-lit", Number(b.dataset.star) <= selectedRatingStars));
    });
  });

  submitRatingBtn.addEventListener("click", () => {
    const u = currentUser(); if (!u) return;
    u.rating = { stars: selectedRatingStars, comment: rateCommentInput.value.trim() };
    saveStore();
    refreshSettingsTab();
    showToast("⭐", trStr(u.lang, "ratingThanks", { stars: selectedRatingStars }));
  });

  saveUsernameBtn.addEventListener("click", () => {
    const u = currentUser(); if (!u) return;
    const clean = settingsUsernameInput.value.trim().replace(/^@+/, "");
    if (clean.length >= 2) {
      u.username = clean;
      saveStore();
      refreshAllViews();
      showToast("✓", trStr(u.lang, "usernameSavedToast"));
    }
  });

  logoutBtn.addEventListener("click", handleLogout);

  settingsSubtabBtnGeneral.addEventListener("click", () => switchSettingsSubTab("general"));
  settingsSubtabBtnHistory.addEventListener("click", () => switchSettingsSubTab("history"));
  clearHistoryBtn.addEventListener("click", () => {
    const u = currentUser();
    if (!u) return;
    u.scanHistory = [];
    saveStore();
    refreshHistoryPane();
    showToast("🗑️", trStr(u.lang || "tr", "historyClearedToast"));
  });

  elementModalClose.addEventListener("click", () => { elementModal.hidden = true; });

  [googlePickerModal, indicatorModal, referenceModal, discoveryModal, safetyGuideModal, buyConfirmModal, elementModal].forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m) m.hidden = true; });
  });

  // Boot App: Login OR Main Page (Camera strictly OFF!)
  const existing = currentUser();
  if (existing && existing.username) {
    enterMainApp();
  } else {
    showLoginScreen();
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    locText,
    trStr,
    getTimeGreeting,
    updateDailyStreak,
    buildLeaderboardEntries,
    hexToRgb,
    rgbToHex,
    computeWhiteBalanceGains,
    applyWhiteBalance,
    rgbToLab,
    getDailyQuestsForDate,
    ensureDailyQuestsForToday,
    incrementDailyQuestMetric,
    claimDailyQuestReward,
    evaluateAchievementBadges,
    classifyPh7Tier,
    getClosestSubstances,
    matchIndicatorColor,
    createNewUserAccount,
    normalizeUserAccount,
    getLevelInfo,
    applyScanOutcome,
    claimSafetyBadge,
    buildAvatarSvg,
    buildElementVisualSvg
  };
}
