// ============================================================================
// pH Scout — Editable Science, Bilingual (TR/EN), 9th Grade Lessons,
// Leaderboard, Enhanced Human Avatar (Gender-Based), Streak & Shop Data
// ============================================================================

const I18N = {
  tr: {
    appName: "pH Scout",
    loginSubtitle: "Cep telefonunla güvenli pH renk okuyucu, 9. sınıf kimya rehberi ve kimyager dünyası.",
    emailLabel: "E-posta Adresi",
    emailPlaceholder: "ornek@okul.edu.tr",
    passwordLabel: "Şifre",
    passwordPlaceholder: "••••••••",
    loginBtn: "Giriş Yap / Kayıt Ol",
    orDivider: "veya",
    googleBtn: "Google ile Devam Et",
    chooseUsernameTitle: "Kullanıcı Adını Seç",
    chooseUsernameDesc: "Sıralamada ve ana sayfada görünecek benzersiz kullanıcı adını belirle:",
    usernamePlaceholder: "ör. kimyager_berk",
    usernameError: "Lütfen en az 2 karakterli bir kullanıcı adı girin.",
    startExploringBtn: "Ana Sayfaya Geç 🚀",
    googlePickerTitle: "Google Hesabı Seçin",
    googleAccount1: "Öğrenci Hesabı (ogrenci@gmail.com)",
    googleAccount2: "Bilim Kulübü (bilimkulubu@gmail.com)",

    // Greetings & Streak
    greetMorning: "Günaydın",
    greetAfternoon: "İyi günler",
    greetEvening: "İyi akşamlar",
    greetNight: "İyi geceler",
    homeSubtext: "Bugün hangi çözeltinin pH değerini keşfetmek istersin?",
    streakDayLabel: "{n} Günlük Seri",
    streakGoalLabel: "Her 3 günde +50 🪙",
    streakRewardToast: "🔥 {n} Günlük Seri Tamamlandı! +50 Jeton kazandın!",
    morningNotifTitle: "pH Scout — Günaydın!",
    morningNotifBody: "Günaydın {username}, taramaya hazır mısın? 🧪",
    notifEnabledToast: "🔔 Sabah bildirimleri açıldı! Her sabah seni hatırlatacağız.",
    notifBlockedToast: "Tarayıcı bildirim izni kapalı; uygulama içi sabah hatırlatması aktif.",

    // 6 Bottom Tabs
    tabHome: "Ana Sayfa",
    tabLessons: "Konular",
    tabTable: "Tablo",
    tabLeaderboard: "Sıralama",
    tabCharacter: "Karakter",
    tabSettings: "Ayarlar",

    // Periodic Table Tab
    tableMainTitle: "⚛️ İnteraktif Periyodik Tablo",
    tableSubtitle: "Atom numarasını, türünü, rengini ve güvenlik uyarısını görmek için bir elemente dokun.",
    tableLegendTitle: "Element Türleri",
    elAtomicNum: "Atom Numarası",
    elTypeLabel: "Element Türü",
    elColorLabel: "Doğal Rengi",
    elCautionLabel: "⚠️ Dikkat!",

    // Settings Sub-tabs & Past Scans History
    settingsSubTabGeneral: "⚙️ Ayarlar",
    settingsSubTabHistory: "📋 Geçmiş Taramalar",
    historyTitle: "📋 Geçmiş Taramalarım",
    historySubtitle: "Yaptığın tüm pH taramalarını, değerlerini ve asidik/bazik durumunu buradan incele.",
    historyStatTotal: "Toplam",
    historyStatAcidic: "Asidik",
    historyStatBasic: "Bazik",
    historyStatNeutral: "Nötr",
    historyEmpty: "Henüz kayıtlı tarama yok. Ana Sayfa'dan ilk taramanı yap!",
    historyClearBtn: "🗑️ Geçmişi Temizle",
    historyClearedToast: "Tarama geçmişi temizlendi.",

    // Camera Calibration & Torch
    whiteBalanceBtn: "📄 Beyaz Ayarı",
    whiteBalanceActive: "✓ Beyaz Ayarlı",
    whiteBalanceResetToast: "Beyaz kağıt kalibrasyonu sıfırlandı.",
    whiteBalanceSetToast: "📄 Beyaz kağıt kalibrasyonu ayarlandı! Sarı/loş ışık düzeltildi.",
    whiteBalanceBadToast: "Lütfen hedef kareyi düz beyaz bir kağıda doğrultup tekrar dokunun.",
    torchOnBtn: "🔦 Fener Açık",
    torchOffBtn: "🔦 El Feneri",
    torchUnsupportedToast: "Bu cihaz veya tarayıcı kamera el fenerini desteklemiyor.",

    // Live Global Leaderboard
    leaderboardLiveBadge: "🟢 Canlı Global Sıralama",
    leaderboardOfflineBadge: "📶 Yerel / Çevrimdışı Sıralama",
    leaderboardRefreshBtn: "🔄 Yenile",

    // Daily Quests
    questsTitle: "🎯 Günlük Görevler",
    questsSubtitle: "Her gün yenilenen 3 görevi tamamla ve bonus jeton kazan!",
    questClaimBtn: "Ödülü Al (+{n} 🪙)",
    questClaimedTag: "✓ Tamamlandı",
    questRewardToast: "🎯 Görev tamamlandı! +{n} bonus jeton kazandın!",

    // Mini Chemistry Quiz (inside Konular)
    quizCardTitle: "🧠 Hızlı 9. Sınıf Kimya Quizi",
    quizCardDesc: "Bilgini test et, doğru cevapla ve Günlük Görev + Rozet kazan!",
    quizNextBtn: "Sonraki Soru →",
    quizCorrectToast: "🎉 Doğru cevap! +15 jeton kazandın!",
    quizWrongToast: "❌ Yanlış cevap, konu özetine göz atıp tekrar dene!",

    // Badges Showcase
    badgesTitle: "🏅 Rozet Koleksiyonu",
    badgesSubtitle: "Başarılarını topla ve profilinde sergile!",
    badgeUnlockedToast: "🏅 Yeni Rozet Kazandın: {name}!",
    badgeLockedText: "Kilitli",
    badgeUnlockedText: "✓ Açıldı",

    // Home & Scan Section
    scanCardTitle: "🔬 pH Renk Tarayıcı",
    scanCardDesc: "İndikatör kağıdını veya sıvısını kare hedefe ortala ve rengini oku.",
    activeIndicatorPrefix: "Aktif İndikatör:",
    changeIndicatorBtn: "İndikatör Değiştir",
    openCameraBtn: "📷 Kamerayı Aç ve Tara",
    closeCameraBtn: "✕ Kamerayı Kapat",
    scanNowBtn: "Tara",
    cameraSafetyNotice: "Yalnızca kamera tahmini. Bilinmeyen kimyasallara dokunmayın, koklamayın, tatmayın.",
    cameraHttpsHint: "Kamera için HTTPS bağlantısı (ör. Netlify Drop) veya tarayıcı izni gerekir.",
    refChartBtn: "📊 Renk Tablosu",
    discoveryBookBtn: "📖 Keşif Defteri",

    // Lessons Tab
    lessonsMainTitle: "📚 Kimya Konu Anlatımı",
    lessonsSubtitle: "Asitler-Bazlar ve 9. Sınıf Kimya temel üniteleri (MEB uyumlu özet).",

    // Leaderboard Tab
    leaderboardMainTitle: "🏆 Tarama Sıralaması",
    leaderboardSubtitle: "En çok geçerli pH taraması yapan kimyagerler zirvede!",
    yourRankText: "Senin Sıran: #{rank} · {scans} Tarama",
    scansUnit: "tarama",
    youBadge: "Sen",
    nextRankHint: "Bir üst sıraya geçmek için {diff} tarama daha yap!",
    topRankHint: "🎉 Harika! Tarama sıralamasında 1. sıradasın!",

    // Gifts
    welcomeToast: "Hoş Geldin Hediyesi: +50 Jeton ve Ücretsiz Tişört hesabına eklendi!",
    dailyGiftReadyTitle: "🎁 Günlük Hediye Kutusu Hazır!",
    dailyGiftReadySub: "Açmak için dokun (10–50 rastgele jeton)",
    dailyGiftClaimedTitle: "Günlük Hediye Alındı ✓",
    dailyGiftClaimedSub: "Yeni hediye kutusu için yarın tekrar gel!",
    dailyGiftOpenedToast: "Günlük Hediye Kutusu açıldı: +{n} jeton!",
    dailyGiftWaitToast: "Bugünkü hediye kutusunu zaten açtın. Yarın tekrar gel!",

    // Result Screen
    scanAgainBtn: "Tekrar Tara",
    backToHomeBtn: "Ana Sayfaya Dön",
    detectedLabel: "Algılanan Renk",
    chartLabel: "Referans Tablo",
    zoneAcid: "◀ ASİT",
    zoneNeutral: "NÖTR",
    zoneBase: "BAZ ▶",
    similarTitle: "Benzer pH Değerine Sahip Maddeler:",
    similarDisclaimer: "⚠️ Benzer pH değeri, aynı madde olduğu anlamına GELMEZ.",
    estimateFootnote: "Yalnızca tahmindir (yaklaşık ±1 pH yanılma payı).",
    lowConfidenceTitle: "Düşük güvenilirlik, fotoğrafı tekrar çekin",
    lowConfidenceSub: "Islak indikatörü düz beyaz kağıt üzerinde ve net ışıkta kareye ortalayın. (0 jeton verildi)",
    lowConfidenceBullet: "Tekrar denerken bilinmeyen kimyasallara asla dokunmayın, koklamayın veya tatmayın.",
    safetyBadgeTitle: "Güvenlik Rozeti",
    safetyBadgeDesc: "Tehlikeli pH değerleri için tarama puanı verilmez. Güvenlik kurallarını okuduğunuzu onaylayın:",
    safetyBadgeBtn: "Güvenlik uyarılarını okudum (+20 🪙)",
    safetyBadgeClaimed: "✓ Güvenlik Rozeti Alındı (+{n} 🪙)",
    safetyBadgeCooldown: "✓ Güvenlik uyarıları onaylandı (bekleme süresi aktif)",
    safetyBadgeCap: "✓ Güvenlik uyarıları onaylandı (günlük limit doldu)",
    rewardEarnedBanner: "🪙 +{tokens} jeton kazanıldı!",
    rewardNewDiscovery: " · ⭐ +{bonus} Yeni Keşif: {name}!",
    cooldownBanner: "⏳ Adil oyun süresi: Ödüllü tarama için {s} sn bekleyin.",
    dailyCapBanner: "🏆 Günlük 1.000 jeton limitine ulaştın! Yarın tekrar kazanabilirsin.",

    // 7-tier pH labels
    lblStronglyAcidic: "Kuvvetli Asidik",
    lblAcidic: "Asidik",
    lblWeaklyAcidic: "Zayıf Asidik",
    lblNeutral: "Nötr",
    lblWeaklyBasic: "Zayıf Bazik",
    lblBasic: "Bazik",
    lblStronglyBasic: "Kuvvetli Bazik",

    // Warnings
    dangerAcidTitle: "TEHLİKE — Kuvvetli Asit (pH 2 altı)",
    dangerBaseTitle: "TEHLİKE — Kuvvetli Baz (pH 12 üstü)",
    dangerSubtitle: "Aşındırıcı tehlike — aşağıdaki kuralları hemen okuyun:",
    cautionTitle: "Dikkat — {label}",
    cautionSubtitle: "Cildi ve gözleri tahriş edebilir veya yakabilir. Eldiven ve gözlük takın, temastan kaçının.",
    cautionBullet1: "Koruyucu eldiven ve güvenlik gözlüğü kullanın.",
    cautionBullet2: "Cilt, göz ve kıyafet temasından kaçının. Asla dokunmayın, koklamayın, tatmayın.",
    mildAcidTitle: "Hafif Uyarı — Zayıf Asidik (pH 4–6)",
    mildAcidSub: "Hafif asidik aralık. Gözle temasından kaçının, işlem sonrası ellerinizi yıkayın.",
    mildBaseTitle: "Hafif Uyarı — Zayıf Bazik (pH 8–10)",
    mildBaseSub: "Hafif bazik aralık. Gözle temasından kaçının, işlem sonrası ellerinizi yıkayın.",
    neutralWarnTitle: "Nötr (pH 6–8)",
    neutralWarnSub: "Nötr olması her zaman güvenli olduğu anlamına gelmez — bilinmeyen maddeler yine de zararlı olabilir.",

    // Character & Shop Tab
    tokensLabel: "Jetonların",
    scansLabel: "Tarama",
    levelLabel: "Seviye",
    levelProgressText: "{cur} / {next} toplam jeton (Seviye {nextLv} için)",
    maxLevelText: "{cur} toplam jeton · Maksimum Seviye!",
    characterSectionTitle: "🧑‍🔬 Kimyager Karakterin",
    customizeTitle: "Görünümü Özelleştir",
    randomizeAvatarBtn: "🎲 Rastgele",
    zoomFaceBtn: "🔍 Yüz Yakın",
    zoomBodyBtn: "🧍 Tam Boy",
    custTabFace: "Yüz",
    custTabHair: "Saç",
    custTabMakeup: "Makyaj",
    custTabStyle: "Stil",
    genderLabel: "Cinsiyet Seçimi",
    genderFemale: "👩 Kadın",
    genderMale: "👨 Erkek",
    skinToneLabel: "Ten Rengi",
    faceShapeLabel: "Yüz Şekli",
    eyeShapeLabel: "Göz Şekli",
    mouthStyleLabel: "İfade & Dudak Şekli",
    hairStyleLabel: "Saç Modeli",
    hairColorLabel: "Saç Rengi",
    eyeStyleLabel: "Göz Rengi",
    eyebrowLabel: "Kaş Şekli",
    facialExtraLabel: "Piercing & Yüz Detayı",
    lashesLabel: "Kirpik Stili",
    eyelinerLabel: "Eyeliner / Göz Kalemi",
    eyeshadowLabel: "Göz Farı",
    lipColorLabel: "Ruj & Dudak Rengi",
    blushStyleLabel: "Allık & Yanak Işıltısı",
    outfitStyleLabel: "Üst Kıyafet Stili",
    headAccLabel: "Şapka & Saç Aksesuarı",
    glassesLabel: "Gözlük",
    neckAccLabel: "Boyun Aksesuarı",
    shirtColorLabel: "Üst Rengi",
    pantsColorLabel: "Pantolon Rengi",
    shoeColorLabel: "Ayakkabı Rengi",
    ownedGearTitle: "Sahip Olduğun Kıyafetler",
    equipBtn: "Giy",
    removeBtn: "Çıkar",
    wearingTag: "Giyiliyor",
    milestonesTitle: "Laboratuvar Hedefleri",
    claimedTag: "✓ Alındı",
    shopSectionTitle: "🛍️ Kostüm ve Ekipman Mağazası",
    shopSectionDesc: "Kazandığın jetonlarla karakterine yeni laboratuvar kostümleri ve ekipmanlar al!",
    ownedBadge: "✓ Sahipsin",
    buyBtnText: "Satın Al · 🪙 {price}",
    needMoreText: "🪙 {price} ({diff} eksik)",
    confirmBuyTitle: "{name} satın alınsın mı?",
    confirmBuyDesc: "{price} jeton harcanacak. (Mevcut: {tokens} jeton)",
    cancelBtn: "Vazgeç",
    confirmBtn: "Satın Al",

    // Settings Tab
    settingsTitle: "⚙️ Ayarlar",
    notifCardTitle: "🔔 Sabah Bildirimleri",
    notifCardDesc: "Her sabah sana \"Günaydın kullanıcı, taramaya hazır mısın?\" hatırlatması gönderir.",
    notifToggleLabel: "Sabah Hatırlatıcısı",
    notifEnableBtn: "🔔 Bildirimleri Aç",
    notifDisableBtn: "🔕 Bildirimleri Kapat",
    notifTestBtn: "✨ Örnek Sabah Bildirimi Gönder",
    accountCardTitle: "👤 Hesap Bilgileri",
    loggedInAs: "Giriş yapılan hesap:",
    changeUsernameLabel: "Kullanıcı Adını Güncelle",
    saveUsernameBtn: "Kaydet",
    usernameSavedToast: "Kullanıcı adın güncellendi!",
    appearanceCardTitle: "🎨 Görünüm ve Dil",
    themeLabel: "Tema Modu",
    lightThemeBtn: "☀️ Açık Tema",
    darkThemeBtn: "🌙 Koyu Tema",
    languageLabel: "Uygulama Dili (Language)",
    vibrationLabel: "Tehlike Titreşim Uyarısı",
    vibrationOn: "Açık",
    vibrationOff: "Kapalı",
    defaultIndLabel: "Varsayılan pH İndikatörü",
    rateCardTitle: "⭐ Uygulamayı Değerlendir",
    rateCardDesc: "pH Scout deneyimini puanla ve görüşünü paylaş:",
    rateCommentPlaceholder: "Uygulama hakkında ne düşünüyorsun? (İsteğe bağlı)",
    submitRatingBtn: "Değerlendirmeyi Gönder",
    ratingThanks: "Değerlendirmen için çok teşekkürler! ({stars}/5 ⭐)",
    moreToolsTitle: "📚 Laboratuvar Rehberi ve Veri",
    safetyRulesBtn: "🛡️ Laboratuvar Güvenlik Kuralları",
    logoutBtn: "🚪 Çıkış Yap",
    logoutToast: "Başarıyla çıkış yapıldı.",

    refModalTitle: "📊 pH İndikatör Renk Tablosu",
    refModalLead: "Her indikatörün gerçek renk ölçeği. Taramada kullanmak istediğin indikatörü seçebilirsin.",
    activeTag: "✓ Aktif",
    useTag: "Seç",
    discModalTitle: "📖 Keşif Defteri",
    discModalLead: "Günlük pH aralıklarını keşfederek yıldız (+20 bonus jeton) kazan!",
    discoveredStar: "⭐ Keşfedildi",
    undiscoveredStar: "☆ Keşfedilmedi"
  },

  en: {
    appName: "pH Scout",
    loginSubtitle: "Safe phone pH indicator color scanner, 9th grade chemistry guide & chemist world.",
    emailLabel: "Email Address",
    emailPlaceholder: "student@school.edu",
    passwordLabel: "Password",
    passwordPlaceholder: "••••••••",
    loginBtn: "Log In / Sign Up",
    orDivider: "or",
    googleBtn: "Continue with Google",
    chooseUsernameTitle: "Choose Your Username",
    chooseUsernameDesc: "Pick the unique username shown on your home screen & leaderboard:",
    usernamePlaceholder: "e.g. chemist_alex",
    usernameError: "Please enter a username with at least 2 characters.",
    startExploringBtn: "Continue to Main Page 🚀",
    googlePickerTitle: "Choose a Google Account",
    googleAccount1: "Student Account (student@gmail.com)",
    googleAccount2: "Science Club (scienceclub@gmail.com)",

    greetMorning: "Good morning",
    greetAfternoon: "Good afternoon",
    greetEvening: "Good evening",
    greetNight: "Good night",
    homeSubtext: "Ready to test an indicator color in the lab today?",
    streakDayLabel: "{n}-Day Streak",
    streakGoalLabel: "+50 🪙 every 3 days",
    streakRewardToast: "🔥 {n}-Day Streak Complete! You earned +50 Tokens!",
    morningNotifTitle: "pH Scout — Good Morning!",
    morningNotifBody: "Günaydın {username}, taramaya hazır mısın? (Ready to scan?) 🧪",
    notifEnabledToast: "🔔 Morning notifications enabled!",
    notifBlockedToast: "Browser notification permission is off; in-app morning reminder is active.",

    tabHome: "Home",
    tabLessons: "Topics",
    tabTable: "Table",
    tabLeaderboard: "Ranks",
    tabCharacter: "Character",
    tabSettings: "Settings",

    // Periodic Table Tab
    tableMainTitle: "⚛️ Interactive Periodic Table",
    tableSubtitle: "Tap any element to view its image, atomic number, type, color, and safety caution.",
    tableLegendTitle: "Element Types",
    elAtomicNum: "Atomic Number",
    elTypeLabel: "Element Type",
    elColorLabel: "Natural Color",
    elCautionLabel: "⚠️ Be Careful!",

    // Settings Sub-tabs & Past Scans History
    settingsSubTabGeneral: "⚙️ Settings",
    settingsSubTabHistory: "📋 Past Scans",
    historyTitle: "📋 Past Scans",
    historySubtitle: "Review your saved pH scans, estimated ranges, and acidic/basic results.",
    historyStatTotal: "Total",
    historyStatAcidic: "Acidic",
    historyStatBasic: "Basic",
    historyStatNeutral: "Neutral",
    historyEmpty: "No saved scans yet. Try your first scan from the Home tab!",
    historyClearBtn: "🗑️ Clear History",
    historyClearedToast: "Scan history cleared.",

    // Camera Calibration & Torch
    whiteBalanceBtn: "📄 White Balance",
    whiteBalanceActive: "✓ Calibrated",
    whiteBalanceResetToast: "White-paper calibration cleared.",
    whiteBalanceSetToast: "📄 White-paper calibrated! Indoor lighting color shift corrected.",
    whiteBalanceBadToast: "Aim the target square at plain white paper and tap again.",
    torchOnBtn: "🔦 Torch On",
    torchOffBtn: "🔦 Flashlight",
    torchUnsupportedToast: "Flashlight toggle is not supported by this browser/camera.",

    // Live Global Leaderboard
    leaderboardLiveBadge: "🟢 Live Global Leaderboard",
    leaderboardOfflineBadge: "📶 Local / Offline Rankings",
    leaderboardRefreshBtn: "🔄 Refresh",

    // Daily Quests
    questsTitle: "🎯 Daily Quests",
    questsSubtitle: "Complete 3 rotating daily goals for bonus tokens!",
    questClaimBtn: "Claim (+{n} 🪙)",
    questClaimedTag: "✓ Completed",
    questRewardToast: "🎯 Quest completed! +{n} bonus tokens!",

    // Mini Chemistry Quiz
    quizCardTitle: "🧠 Quick 9th-Grade Chemistry Quiz",
    quizCardDesc: "Test your knowledge to earn tokens, complete quests & unlock badges!",
    quizNextBtn: "Next Question →",
    quizCorrectToast: "🎉 Correct! +15 bonus tokens!",
    quizWrongToast: "❌ Not quite — check the lesson summary and try again!",

    // Badges Showcase
    badgesTitle: "🏅 Badges & Achievements",
    badgesSubtitle: "Unlock science badges to showcase on your Character profile!",
    badgeUnlockedToast: "🏅 New Badge Unlocked: {name}!",
    badgeLockedText: "Locked",
    badgeUnlockedText: "✓ Unlocked",

    scanCardTitle: "🔬 pH Color Scanner",
    scanCardDesc: "Center the reacted pH strip or indicator liquid inside the target square.",
    activeIndicatorPrefix: "Active Indicator:",
    changeIndicatorBtn: "Change Indicator",
    openCameraBtn: "📷 Open Camera to Scan",
    closeCameraBtn: "✕ Close Camera",
    scanNowBtn: "Scan",
    cameraSafetyNotice: "Camera estimate only. Don't touch, smell, or taste unknown chemicals.",
    cameraHttpsHint: "Camera requires HTTPS (such as Netlify Drop) and browser permission.",
    refChartBtn: "📊 Reference Chart",
    discoveryBookBtn: "📖 Discovery Book",

    lessonsMainTitle: "📚 Chemistry Topics (TR)",
    lessonsSubtitle: "Acids & Bases plus 9th Grade Turkish Chemistry Units.",

    leaderboardMainTitle: "🏆 Scan Leaderboard",
    leaderboardSubtitle: "Chemist rankings powered by total valid pH scans!",
    yourRankText: "Your Rank: #{rank} · {scans} Scans",
    scansUnit: "scans",
    youBadge: "You",
    nextRankHint: "Complete {diff} more scan(s) to climb to the next rank!",
    topRankHint: "🎉 Amazing! You are #1 on the scan leaderboard!",

    welcomeToast: "Welcome Gift: +50 Tokens & Free Basic T-shirt added!",
    dailyGiftReadyTitle: "🎁 Daily Gift Box Ready!",
    dailyGiftReadySub: "Tap to open (10–50 random tokens)",
    dailyGiftClaimedTitle: "Daily Gift Claimed ✓",
    dailyGiftClaimedSub: "Come back tomorrow for a new gift box!",
    dailyGiftOpenedToast: "Daily Gift Box opened: +{n} tokens!",
    dailyGiftWaitToast: "You already opened today's gift box. Come back tomorrow!",

    scanAgainBtn: "Scan Again",
    backToHomeBtn: "Back to Home",
    detectedLabel: "Detected Color",
    chartLabel: "Reference Chart",
    zoneAcid: "◀ ACID",
    zoneNeutral: "NEUTRAL",
    zoneBase: "BASE ▶",
    similarTitle: "Similar pH to:",
    similarDisclaimer: "⚠️ Similar pH does NOT mean it is the same substance.",
    estimateFootnote: "Estimate only (about ±1 pH).",
    lowConfidenceTitle: "Low confidence, retake the photo",
    lowConfidenceSub: "Center the wet indicator over plain white paper in steady light. (0 tokens awarded)",
    lowConfidenceBullet: "Never touch, smell, or taste unknown chemicals while retesting.",
    safetyBadgeTitle: "Safety First Badge",
    safetyBadgeDesc: "No scan points are awarded for dangerous pH values. Confirm you read the safety rules above:",
    safetyBadgeBtn: "I read the safety warnings (+20 🪙)",
    safetyBadgeClaimed: "✓ Safety Badge Claimed (+{n} 🪙)",
    safetyBadgeCooldown: "✓ Safety warnings confirmed (cooldown active)",
    safetyBadgeCap: "✓ Safety warnings confirmed (daily cap reached)",
    rewardEarnedBanner: "🪙 +{tokens} tokens earned!",
    rewardNewDiscovery: " · ⭐ +{bonus} New: {name}!",
    cooldownBanner: "⏳ Fair-play cooldown: wait {s}s before next rewarded scan.",
    dailyCapBanner: "🏆 Daily cap of 1,000 tokens reached! Come back tomorrow.",

    lblStronglyAcidic: "Strongly acidic",
    lblAcidic: "Acidic",
    lblWeaklyAcidic: "Weakly acidic",
    lblNeutral: "Neutral",
    lblWeaklyBasic: "Weakly basic",
    lblBasic: "Basic",
    lblStronglyBasic: "Strongly basic",

    dangerAcidTitle: "DANGER — Extreme Acid (pH below 2)",
    dangerBaseTitle: "DANGER — Extreme Base (pH above 12)",
    dangerSubtitle: "Corrosive hazard — read every warning immediately:",
    cautionTitle: "Caution — {label}",
    cautionSubtitle: "Can irritate or burn skin and eyes. Wear gloves and goggles, and avoid contact.",
    cautionBullet1: "Wear protective gloves and safety goggles.",
    cautionBullet2: "Avoid skin, eye, and clothing contact. Never touch, smell, or taste.",
    mildAcidTitle: "Mild Notice — Weakly Acidic (pH 4–6)",
    mildAcidSub: "Mildly acidic range. Avoid eye contact and wash hands after handling.",
    mildBaseTitle: "Mild Notice — Weakly Basic (pH 8–10)",
    mildBaseSub: "Mildly basic range. Avoid eye contact and wash hands after handling.",
    neutralWarnTitle: "Neutral (pH 6–8)",
    neutralWarnSub: "Neutral does not always mean safe — unknown chemicals can still be hazardous.",

    tokensLabel: "Your Tokens",
    scansLabel: "Scans",
    levelLabel: "Level",
    levelProgressText: "{cur} / {next} lifetime tokens (to Level {nextLv})",
    maxLevelText: "{cur} lifetime tokens · Max Level!",
    characterSectionTitle: "🧑‍🔬 Your Chemist Character",
    customizeTitle: "Customize Appearance",
    randomizeAvatarBtn: "🎲 Randomize",
    zoomFaceBtn: "🔍 Face Zoom",
    zoomBodyBtn: "🧍 Full Body",
    custTabFace: "Face",
    custTabHair: "Hair",
    custTabMakeup: "Makeup",
    custTabStyle: "Style",
    genderLabel: "Select Gender",
    genderFemale: "👩 Female",
    genderMale: "👨 Male",
    skinToneLabel: "Skin Tone",
    faceShapeLabel: "Face Shape",
    eyeShapeLabel: "Eye Shape",
    mouthStyleLabel: "Expression & Lips",
    hairStyleLabel: "Hair Style",
    hairColorLabel: "Hair Color",
    eyeStyleLabel: "Eye Color",
    eyebrowLabel: "Eyebrow Shape",
    facialExtraLabel: "Piercings & Face Art",
    lashesLabel: "Eyelashes",
    eyelinerLabel: "Eyeliner",
    eyeshadowLabel: "Eyeshadow",
    lipColorLabel: "Lipstick & Gloss",
    blushStyleLabel: "Blush & Glow",
    outfitStyleLabel: "Top / Outfit Style",
    headAccLabel: "Headwear & Hair Clips",
    glassesLabel: "Eyewear",
    neckAccLabel: "Neck Accessory",
    shirtColorLabel: "Top Color",
    pantsColorLabel: "Pants Color",
    shoeColorLabel: "Shoe Color",
    ownedGearTitle: "Owned Costumes & Gear",
    equipBtn: "Equip",
    removeBtn: "Remove",
    wearingTag: "Equipped",
    milestonesTitle: "Lab Milestones",
    claimedTag: "✓ Claimed",
    shopSectionTitle: "🛍️ Costume & Lab Shop",
    shopSectionDesc: "Spend your tokens on costumes and lab gear right below your character!",
    ownedBadge: "✓ Owned",
    buyBtnText: "Buy · 🪙 {price}",
    needMoreText: "🪙 {price} (Need {diff})",
    confirmBuyTitle: "Buy {name}?",
    confirmBuyDesc: "Spend {price} tokens? (Balance: {tokens} tokens)",
    cancelBtn: "Cancel",
    confirmBtn: "Buy Now",

    settingsTitle: "⚙️ Settings",
    notifCardTitle: "🔔 Morning Notifications",
    notifCardDesc: "Sends a daily morning greeting: \"Günaydın kullanıcı, taramaya hazır mısın?\"",
    notifToggleLabel: "Morning Reminder",
    notifEnableBtn: "🔔 Enable Notifications",
    notifDisableBtn: "🔕 Disable Notifications",
    notifTestBtn: "✨ Preview Morning Notification",
    accountCardTitle: "👤 Account Profile",
    loggedInAs: "Signed in as:",
    changeUsernameLabel: "Change Username",
    saveUsernameBtn: "Save",
    usernameSavedToast: "Username updated!",
    appearanceCardTitle: "🎨 Theme & Language",
    themeLabel: "Theme Mode",
    lightThemeBtn: "☀️ Light Theme",
    darkThemeBtn: "🌙 Dark Theme",
    languageLabel: "Choose Language",
    vibrationLabel: "Danger Vibration Alert",
    vibrationOn: "On",
    vibrationOff: "Off",
    defaultIndLabel: "Default pH Indicator",
    rateCardTitle: "⭐ Rate the Site",
    rateCardDesc: "Rate your pH Scout experience and leave feedback:",
    rateCommentPlaceholder: "Tell us what you think! (Optional)",
    submitRatingBtn: "Submit Rating",
    ratingThanks: "Thank you for rating pH Scout! ({stars}/5 ⭐)",
    moreToolsTitle: "📚 Lab Guide & More",
    safetyRulesBtn: "🛡️ Lab Safety Rules",
    logoutBtn: "🚪 Log Out",
    logoutToast: "Logged out successfully.",

    refModalTitle: "📊 pH Indicator Reference Chart",
    refModalLead: "Real color scales for each indicator.",
    activeTag: "✓ Active",
    useTag: "Select",
    discModalTitle: "📖 Discovery Book",
    discModalLead: "Match everyday pH ranges to earn stars (+20 bonus tokens)!",
    discoveredStar: "⭐ Discovered",
    undiscoveredStar: "☆ Undiscovered"
  }
};

// ============================================================================
// 1. Built-In Turkish Chemistry Lessons (Asitler-Bazlar + 9. Sınıf 4 Temel Konu)
// ============================================================================
const CHEMISTRY_LESSONS = [
  {
    "id": "asit_baz",
    "badge": "Temel Ünite · Asitler ve Bazlar",
    "icon": "🧪",
    "title": "Asitler, Bazlar ve pH Ölçeği",
    "summary": "Arrhenius tanımı, kuvvetli/zayıf asit-bazlar, metallerle tepkimeler, indikatörler, nötralleşme ve çözümlü örnek.",
    "sections": [
      {
        "heading": "1. Asit Nedir? Özellikleri ve Kuvvetli/Zayıf Asitler",
        "points": [
          "Sulu çözeltilerine hidrojen iyonu (H⁺ veya hidronyum H₃O⁺) veren maddelere asit denir. 25 °C'de pH < 7'dir.",
          "Sulu çözeltileri iyon içerdiği için elektrik akımını iletir (elektrolittir).",
          "Mavi turnusol kağıdını KIRMIZIYA çevirir; fenolftalein ile renksiz kalır; metil oranjda kırmızı/turuncu renk verir.",
          "Kuvvetli asitler suda %100 iyonlaşır: HCl (Tuz ruhu), H₂SO₄ (Zaç yağı), HNO₃ (Kezzap). Zayıf asitler kısmen iyonlaşır: CH₃COOH (Sirke asidi), H₂CO₃ (Karbonik asit), HCOOH (Karınca asidi).",
          "Aktif metallerle (Zn, Mg, Fe, Na) tepkimeye girerek tuz ve yanıcı H₂ gazı açığa çıkarırlar: Mg + 2HCl → MgCl₂ + H₂↑.",
          "Karbonatlı bileşiklerle (CaCO₃, NaHCO₃) tepkimeye girip CO₂ gazı çıkarırlar (mermer tezgaha limon dökülünce aşınmasının sebebi budur).",
          "Güvenlik: Asitlerin tadı ekşidir bilgisi teoriktir — bilinmeyen hiçbir kimyasalın tadına bakılmaz, koklanmaz!"
        ]
      },
      {
        "heading": "2. Baz Nedir? Özellikleri ve Amonyak (NH₃) İstisnası",
        "points": [
          "Sulu çözeltilerine hidroksit iyonu (OH⁻) veren maddelere baz denir. 25 °C'de pH > 7'dir.",
          "Kırmızı turnusol kağıdını MAVİYE, fenolftaleini PEMBE/MACENTA rengine çevirir.",
          "Kuvvetli bazlar: NaOH (Sud kostik), KOH (Potas kostik), Ca(OH)₂ (Sönmüş kireç). Zayıf baz: NH₃ (Amonyak).",
          "Önemli sınav tuzağı: NH₃ (amonyak) yapısında OH grubu bulundurmadığı halde suyla tepkimeye girip OH⁻ oluşturduğu için 'susuz baz'dır: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.",
          "Kuvvetli bazlar yalnızca amfoter metallerle (Al, Zn, Cr, Pb, Sn) tepkimeye girip H₂ gazı çıkarır."
        ]
      },
      {
        "heading": "3. pH Ölçeği (0–14) ve Nötralleşme Tepkimeleri",
        "points": [
          "pH ölçeği logaritmiktir: pH 3 olan bir çözelti, pH 4 olan çözeltiden 10 kat; pH 5 olandan 100 kat daha asidiktir!",
          "25 °C'de: pH < 7 Asidik | pH = 7 Nötr (H⁺ = OH⁻) | pH > 7 Bazik.",
          "Nötralleşme Tepkimesi: Asit + Baz → Tuz + Su. Örnek: HCl(suda) + NaOH(suda) → NaCl(suda) + H₂O(s). Net iyon denklemi her zaman H⁺ + OH⁻ → H₂O'dur.",
          "Günlük yaşam örneği: Mide yanmasında aşırı HCl asidi, bazik magnezya sütü Mg(OH)₂ ile nötralleştirilir; arı sokmasında asidik zehir karbonatla dengelenir."
        ]
      },
      {
        "heading": "4. Çözümlü Örnek Soru",
        "points": [
          "Soru: X çözeltisi mavi turnusolü kırmızıya çeviriyor, Y çözeltisi fenolftalein damlatıldığında pembe oluyor. X ve Y için pH değerleri ne olabilir?",
          "Çözüm: Mavi turnusolü kırmızıya çeviren X ASİTTİR (pH < 7, örn. pH 3). Fenolftaleini pembe yapan Y BAZDIR (pH > 8.2, örn. pH 10). İkisi karıştırılırsa nötralleşme tepkimesi gerçekleşir."
        ]
      }
    ]
  },
  {
    "id": "g9_kimya_bilimi",
    "badge": "9. Sınıf · Ünite 1",
    "icon": "⚗️",
    "title": "Kimya Bilimi ve Laboratuvar",
    "summary": "Simyadan kimyaya, bilim insanları, alt disiplinler, yaygın bileşik adları ve laboratuvar cam malzemeleri.",
    "sections": [
      {
        "heading": "1. Simyadan Kimyaya ve Öncü Bilim İnsanları",
        "points": [
          "Simya (Alşimi); değersiz metalleri altına çevirme ve ölümsüzlük iksirini bulma arayışıdır. Teorik temeli, sistematik bilgi birikimi ve kontrollü deneyi olmadığı için bilim sayılmaz.",
          "Cabir bin Hayyan: İlk kimya laboratuvarını kurdu; imbik aletini geliştirdi; HCl, HNO₃, H₂SO₄ ve kral suyunu elde etti.",
          "Ebubekir er-Razi: Kroze ve fırın gibi araçlar geliştirdi; karıncalardan formik asidi damıttı.",
          "Robert Boyle: 'Kuşkucu Kimyager' kitabıyla elementi 'kendinden daha basit maddelere ayrılamayan saf madde' olarak tanımladı.",
          "Antoine Lavoisier: Terazi kullanarak Kütlenin Korunumu Kanunu'nu buldu ve modern kimyayı başlattı."
        ]
      },
      {
        "heading": "2. Kimyanın Alt Disiplinleri",
        "points": [
          "Analitik Kimya: Bir maddenin içinde ne olduğunu (nitel) ve ne kadar olduğunu (nicel) belirler (kan tahlili, su pH analizi).",
          "Organik Kimya: Karbon (C) temelli bileşikleri inceler (plastik, ilaç, petrol).",
          "Anorganik Kimya: Asit, baz, tuz, su ve mineraller gibi organik olmayan bileşikleri inceler.",
          "Biyokimya: Canlı organizmalardaki kimyasal süreçleri (DNA, enzim, fotosentez) inceler.",
          "Fizikokimya: Sıcaklık, basınç, enerji ve tepkime hızlarını inceler."
        ]
      },
      {
        "heading": "3. Elementler ve Sınavlarda En Çok Çıkan Bileşik Adları",
        "points": [
          "Elementler tek cins atom içerir, fiziksel veya kimyasal yollarla ayrışmaz, sembollerle gösterilir (H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca).",
          "Bileşikler farklı elementlerin sabit oranlarda kimyasal bağla birleşmesidir; kendi özelliklerini kaybederler ve formülle gösterilirler.",
          "Yaygın Adlar: H₂O (Su), HCl (Tuz ruhu), H₂SO₄ (Zaç yağı), HNO₃ (Kezzap), CH₃COOH (Sirke asidi), NaOH (Sud kostik), KOH (Potas kostik), NH₃ (Amonyak), NaHCO₃ (Yemek sodası), CaCO₃ (Kireç taşı), NaCl (Yemek tuzu)."
        ]
      },
      {
        "heading": "4. Laboratuvar Malzemeleri ve Güvenlik",
        "points": [
          "Beherglas: Karıştırma ve ısıtma kabı | Erlenmayer: Titrasyon ve çalkalama kabı | Büret: Titrasyonda damla damla sıvı ekleme | Balon Joje: Hassas derişimli çözelti hazırlama | Ayırma Hunisi: Zeytinyağı-su gibi heterojen sıvıları ayırma.",
          "Örnek: Asit seyreltilirken ASLA asidin üzerine su dökülmez; her zaman suyun üzerine yavaşça asit eklenir!"
        ]
      }
    ]
  },
  {
    "id": "g9_atom_periyodik",
    "badge": "9. Sınıf · Ünite 2",
    "icon": "⚛️",
    "title": "Atom ve Periyodik Sistem",
    "summary": "Atom modelleri, temel tanecik hesapları, izotop-izoton-izobar, katman dizilimi ve periyodik değişimler.",
    "sections": [
      {
        "heading": "1. Atom Modellerinin Tarihsel Gelişimi",
        "points": [
          "Dalton (1803): Atom içi dolu, parçalanamayan berk küredir. (Eksik: Atom altı tanecikler ve izotoplar bilinmiyordu.)",
          "Thomson (1897): Üzümlü kek modeli — pozitif küre içinde negatif elektronlar homojen dağılmıştır.",
          "Rutherford (1911): Altın levha deneyi ile pozitif yükün merkezde çok küçük bir 'çekirdek'te toplandığını ve atomun büyük kısmının boşluk olduğunu kanıtladı.",
          "Bohr (1913): Elektronlar çekirdek etrafında belirli enerjili dairesel katmanlarda (K, L, M, N veya n=1,2,3,4) bulunur. Enerji alınca üst katmana geçer (uyarılma), inerken ışık (emisyon) yayar.",
          "Modern Atom Teorisi: Elektronların yeri kesin bilinemez; bulunma olasılığının yüksek olduğu bölgelere 'orbital' denir."
        ]
      },
      {
        "heading": "2. Temel Tanecikler ve Atom Türleri",
        "points": [
          "Atom Numarası (Z) = Proton Sayısı (p⁺) — Elementin kimliğini belirler! Nötr atomda p⁺ = e⁻.",
          "Kütle Numarası (A) = Proton (p⁺) + Nötron (n⁰). İyon Yükü = Proton (p⁺) - Elektron (e⁻).",
          "İzotop: Protonları AYNI, nötronları FARKLI (kimyasal özellikleri aynı, fiziksel özellikleri farklı; ör. ¹²C ve ¹⁴C).",
          "İzoton: Nötronları AYNI, protonları FARKLI | İzobar: Kütle numaraları AYNI, protonları FARKLI | İzoelektronik: Elektron sayısı ve dizilimi AYNI."
        ]
      },
      {
        "heading": "3. Periyodik Tabloda Yer Bulma ve Özellik Değişimleri",
        "points": [
          "İlk 20 element için katman dizilimi (2-8-8-2): Katman sayısı = Periyot numarası, Son katmandaki elektron = Grup numarası (A grubu). İstisna: ₂He (2) 1. periyot 8A grubundadır!",
          "Soldan Sağa (Aynı Periyotta): Atom numarası artar, Atom yarıçapı AZALIR, İyonlaşma enerjisi ve Elektronegatiflik genellikle ARTAR, Ametalik özellik artar.",
          "Yukarıdan Aşağıya (Aynı Grupta): Katman sayısı arttığı için Atom yarıçapı ARTAR, İyonlaşma enerjisi AZALIR, Metalik özellik ARTAR.",
          "Çözümlü Örnek: ₁₇Cl atomunun dizilimi 2) 8) 7)'dir → 3. Periyot, 7A Grubu (Halojen, ametal)."
        ]
      }
    ]
  },
  {
    "id": "g9_etkilesimler",
    "badge": "9. Sınıf · Ünite 3",
    "icon": "🔗",
    "title": "Kimyasal Türler Arası Etkileşimler",
    "summary": "İyonik, kovalent ve metalik güçlü bağlar; hidrojen bağı, London kuvvetleri ve fiziksel/kimyasal değişim.",
    "sections": [
      {
        "heading": "1. Kimyasal Türler ve Bağların Sınıflandırılması",
        "points": [
          "3 temel kimyasal tür vardır: Atom (Na, He), Molekül (H₂, H₂O, CO₂ — en az 2 ametal atomu), İyon (Na⁺ katyon, Cl⁻ anyon, SO₄²⁻ kök iyon).",
          "Bağı koparmak için gereken enerji genellikle 40 kJ/mol'den BÜYÜK ise Güçlü Etkileşim (Kimyasal bağ), KÜÇÜK ise Zayıf Etkileşim (Fiziksel bağ) kabul edilir."
        ]
      },
      {
        "heading": "2. Güçlü Etkileşimler (Atomlar Arası)",
        "points": [
          "İyonik Bağ: Metal elektron verir (+ katyon), ametal elektron alır (- anyon). Elektrostatik çekimle kristal örgü oluştururlar (NaCl, MgO). Oda sıcaklığında katıdırlar; katı halde elektriği iletmez, sıvı/sulu çözeltide iletirler.",
          "Kovalent Bağ: Ametal atomlarının elektron ortaklaşmasıyla oluşur. Aynı ametaller arası Apolar Kovalent (O₂, N₂, Cl₂), farklı ametaller arası Polar Kovalent (HCl, H₂O, NH₃).",
          "Metalik Bağ: Metal katyonları ile serbest hareket eden 'elektron denizi' arasındaki çekimdir. Metallere tel-levha olma, parlaklık ve ısı/elektrik iletkenliği kazandırır."
        ]
      },
      {
        "heading": "3. Zayıf Etkileşimler (Moleküller Arası)",
        "points": [
          "Hidrojen Bağı: Hidrojen atomunun F, O veya N atomlarına doğrudan bağlı olduğu moleküller arasında (HF, H₂O, NH₃) görülür. Zayıf etkileşimlerin en güçlüsüdür ve kaynama noktasını ciddi yükseltir.",
          "Dipol-Dipol: Polar moleküllerin kalıcı kutupları arasında görülür (HCl – HCl).",
          "London Kuvvetleri: Geçici (indüklenmiş) dipollerdir. Tüm moleküllerde bulunur; apolar moleküllerde (CH₄, CO₂, I₂) ve soygazlarda (He, Ne) TEK etkileşim türüdür. Elektron sayısı arttıkça güçlenir."
        ]
      }
    ]
  },
  {
    "id": "g9_maddenin_halleri",
    "badge": "9. Sınıf · Ünite 4",
    "icon": "🧊",
    "title": "Maddenin Halleri",
    "summary": "Amorf/kristal katılar, viskozite, buhar basıncı, kaynama, gaz yasaları parametreleri ve hâl değişim grafiği.",
    "sections": [
      {
        "heading": "1. Katılar: Amorf ve Kristal Katılar",
        "points": [
          "Amorf Katılar: Tanecikleri rastgele dizilmiştir, belirli erime noktaları yoktur, ısıtılınca yumuşarlar (camsı geçiş sıcaklığı). Örnek: Cam, plastik, lastik, tereyağı.",
          "Kristal Katılar: Belirli geometrik düzene ve sabit erime noktasına sahiptirler: İyonik (NaCl), Moleküler (Buz H₂O, Kuru buz CO₂, Şeker), Kovalent (Elmas, Grafit, Kuvars SiO₂), Metalik (Fe, Cu, Au)."
        ]
      },
      {
        "heading": "2. Sıvılar: Viskozite, Buhar Basıncı ve Kaynama",
        "points": [
          "Viskozite: Sıvıların akmaya karşı gösterdiği dirençtir. Moleküller arası çekim arttıkça viskozite artar; sıcaklık arttıkça viskozite AZALIR (bal ısıtılınca daha hızlı akar).",
          "Buharlaşma her sıcaklıkta ve sıvı yüzeyinde olur. Kaynama ise sıvının buhar basıncının dış basınca eşit olduğu tek bir sıcaklıkta ve sıvının her yerinde olur.",
          "Sınav Altın Kuralı: Denge buhar basıncı yalnızca 3 şeye bağlıdır: 1) Sıvının cinsi, 2) Sıcaklık, 3) Safsızlık (tuz eklenirse buhar basıncı düşer, kaynama noktası yükselir). Kabın şekline veya dış basınca BAĞLI DEĞİLDİR!"
        ]
      },
      {
        "heading": "3. Gazlar, Hâl Değişim Grafiği ve Plazma",
        "points": [
          "Gazlar P (Basınç - atm/mmHg), V (Hacim - L), T (Mutlak Sıcaklık: Kelvin = °C + 273) ve n (Mol) ile tanımlanır.",
          "Saf bir maddenin ısınma grafiğinde: Eğik bölgelerde sıcaklık ve kinetik enerji artar (tek faz); yatay bölgelerde (erime/kaynama) sıcaklık ve kinetik enerji SABİT kalır, potansiyel enerji artar (iki faz bir arada).",
          "Plazma: Atom, molekül, iyon ve serbest elektronların birlikte bulunduğu nötr, yüksek enerjili haldir (Güneş, yıldızlar, şimşek, aurora, floresan)."
        ]
      }
    ]
  },
  {
    "id": "g9_doga_kimya",
    "badge": "9. Sınıf · Ünite 5",
    "icon": "🌍",
    "title": "Doğa ve Kimya (Çevre Bilinci)",
    "summary": "Sert ve yumuşak su, sera etkisi, asit yağmurları ve çevre kirleticiler.",
    "sections": [
      {
        "heading": "1. Su ve Hayat: Sert Su vs Yumuşak Su",
        "points": [
          "İçinde yüksek oranda kalsiyum (Ca²⁺) ve magnezyum (Mg²⁺) iyonu bulunduran sulara SERT SU denir.",
          "Sert su sabunun köpürmesini zorlaştırır, çaydanlık ve borularda kireç (CaCO₃) tortusu oluşturur.",
          "Yumuşak sularda Ca²⁺ ve Mg²⁺ iyonları azdır; temizlikte daha az sabun harcanır ve içimi daha lezzetlidir."
        ]
      },
      {
        "heading": "2. Hava Kirleticiler ve Asit Yağmurları",
        "points": [
          "Fosil yakıtlardan çıkan CO₂, CH₄ ve su buharı atmosferde ısıyı hapsederek Sera Etkisi ve küresel ısınmaya yol açar.",
          "Ametal oksitler (SO₂, SO₃, NO₂, CO₂) havadaki su buharıyla tepkimeye girerek sülfürik asit (H₂SO₄), nitrik asit (HNO₃) ve karbonik asit (H₂CO₃) oluşturur; bu yağışlara ASİT YAĞMURU denir (pH < 5.6).",
          "Asit yağmurları ormanlara, tarihi mermer eserlere ve göl ekosistemlerine büyük zarar verir."
        ]
      },
      {
        "heading": "3. Su ve Toprak Kirliliği",
        "points": [
          "Plastikler doğada yüzlerce yıl bozunmaz; atık pillerdeki ağır metaller (Hg, Cd, Pb) yeraltı sularını zehirler.",
          "Kimyasal atıklar asla lavaboya veya toprağa dökülmemeli, okul laboratuvarındaki özel atık kaplarında toplanmalıdır."
        ]
      }
    ]
  },
  {
    "id": "g9_element_bilesik",
    "badge": "9. Sınıf · Ünite 1B",
    "icon": "☣️",
    "title": "Güvenlik Piktogramları (GHS) ve Yaygın Bileşikler",
    "summary": "8 temel kimyasal güvenlik işareti, ilk 20 element + yaygın metaller, 15 yaygın bileşik adı ve laboratuvar kuralları.",
    "sections": [
      {
        "heading": "1. Kimyasal Güvenlik Uyarı İşaretleri (GHS Piktogramları)",
        "points": [
          "🔥 Yanıcı (Alev): Aseton, alkol, benzin gibi kolay tutuşan maddeler. Açık alevden ve kıvılcımdan uzak tutulmalıdır.",
          "⭕ Yakıcı / Oksitleyici (Çember Üzerinde Alev): O₂, H₂O₂ (oksijenli su), KMnO₄ gibi yanmayı şiddetlendiren maddeler. Yanıcı maddelerle yan yana depolanmaz.",
          "🧪 Aşındırıcı / Korozif (El ve Metal Üzerine Damla): HCl, H₂SO₄, NaOH gibi kuvvetli asit ve bazlar. Cildi, gözü ve metalleri yakar — eldiven ve gözlük şarttır!",
          "☠️ Toksik / Zehirli (Kuru Kafa): Ağız, deri veya solunum yoluyla zehirleyen maddeler (cıva, siyanür, karbonmonoksit).",
          "💥 Patlayıcı: Çarpma, sürtünme veya ısıyla patlayabilen maddeler (TNT, nitrogliserin).",
          "⚠️ Tahriş Edici (Ünlem İşareti): Ciltte kızarıklık, kaşıntı veya göz/solunum tahrişi yapan maddeler (çamaşır suyu, deterjan).",
          "🐟 Çevreye Zararlı (Ölü Balık ve Ağaç): Su ekosistemine ve toprağa zarar verir; lavaboya dökülmez.",
          "☢️ Radyoaktif (Üç Yapraklı Pervane): Canlı dokularda kalıcı genetik hasar oluşturan ışınım yayan maddeler."
        ]
      },
      {
        "heading": "2. Sınavlarda En Çok Sorulan 15 Yaygın Bileşik Adı",
        "points": [
          "H₂O → Su | HCl → Tuz ruhu (Hidroklorik asit) | H₂SO₄ → Zaç yağı (Sülfürik asit) | HNO₃ → Kezzap (Nitrik asit).",
          "CH₃COOH → Sirke asidi (Asetik asit) | NH₃ → Amonyak | NaOH → Sud kostik | KOH → Potas kostik.",
          "Ca(OH)₂ → Sönmüş kireç | CaO → Sönmemiş kireç | CaCO₃ → Kireç taşı (Mermer).",
          "NaHCO₃ → Yemek sodası (Kabartma tozu) | Na₂CO₃ → Çamaşır sodası | NaCl → Yemek tuzu | NaClO → Çamaşır suyu."
        ]
      },
      {
        "heading": "3. İlk 20 Element + Günlük Yaşam Elementleri",
        "points": [
          "İlk 20: H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca.",
          "Ek önemli elementler: Cr (Krom), Mn (Mangan), Fe (Demir), Co (Kobalt), Ni (Nikel), Cu (Bakır), Zn (Çinko), Br (Brom), Ag (Gümüş), Sn (Kalay), I (İyot), Ba (Baryum), Pt (Platin), Au (Altın), Hg (Cıva), Pb (Kurşun).",
          "Dikkat: Co (Kobalt) bir elementtir, CO (Karbonmonoksit) ise iki farklı elementten oluşan bir BİLEŞİKTİR!"
        ]
      }
    ]
  },
  {
    "id": "g9_atom_modelleri",
    "badge": "9. Sınıf · Ünite 2A",
    "icon": "⚛️",
    "title": "Atom Modelleri ve Atom Türleri (İzotop / İzoton / İzobar)",
    "summary": "Dalton, Thomson, Rutherford, Bohr ve Modern Atom Teorisi; proton-nötron-elektron hesabı ve izotop/izoton/izobar farkları.",
    "sections": [
      {
        "heading": "1. Tarihsel Sırayla Atom Modelleri",
        "points": [
          "Dalton Atom Modeli (1803): Atom içi dolu, parçalanamayan berk küredir. Bir elementin tüm atomları özdeştir (İzotoplar keşfedilince çürütüldü).",
          "Thomson Atom Modeli (1897 — Üzümlü Kek): Pozitif yüklü küre içinde negatif yüklü elektronlar homojen dağılmıştır. Nötr atom fikrini ortaya attı.",
          "Rutherford Atom Modeli (1911 — Altın Levha Deneyi): Pozitif yüklerin tamamı atomun merkezindeki çok küçük ÇEKİRDEKTE toplanır; atomun büyük kısmı boşluktur.",
          "Bohr Atom Modeli (1913 — Yörünge Modeli): Elektronlar çekirdek çevresinde belirli enerjili katmanlarda (K, L, M, N veya n=1, 2, 3, 4) bulunur. Enerji alırsa üst katmana (uyarılma), geri dönerken ışık (emisyon) yayar.",
          "Modern Atom Teorisi (Kuantum / Bulut Modeli): Elektronların tam yeri bilinemez; bulunma olasılığının yüksek olduğu bölgelere ORBİTAL (elektron bulutu) denir."
        ]
      },
      {
        "heading": "2. Temel Tanecikler ve İyon Hesaplamaları",
        "points": [
          "Atom Numarası (Z) = Proton Sayısı (p⁺) = Çekirdek Yükü (Elementin kimliğini belirler!).",
          "Kütle Numarası (A) = Nükleon Sayısı = Proton (p⁺) + Nötron (n⁰).",
          "İyon Yükü = Proton Sayısı − Elektron Sayısı. Elektron veren atom (+) yüklü KATYON olur ve çapı küçülür; elektron alan atom (−) yüklü ANYON olur ve çapı büyür."
        ]
      },
      {
        "heading": "3. İzotop, İzoton, İzobar ve İzoelektronik (Sınav Garantisi!)",
        "points": [
          "İzoTOP (P harfinden hatırla): Proton sayıları AYNI, nötron sayıları FARKLI atomlardır (örn. ¹²₆C ve ¹⁴₆C). Kimyasal özellikleri aynı, fiziksel özellikleri farklıdır.",
          "İzoTON (N harfinden hatırla): Nötron sayıları AYNI, proton sayıları FARKLI atomlardır (örn. ²³₁₁Na ve ²⁴₁₂Mg — ikisinin de 12 nötronu var).",
          "İzoBAR: Kütle numaraları AYNI, proton sayıları FARKLI atomlardır (örn. ⁴⁰₁₈Ar ve ⁴⁰₂₀Ca).",
          "İzoELEKTRONİK: Elektron sayıları ve elektron dizilimleri AYNI, proton sayıları FARKLI taneciklerdir (örn. ¹¹Na⁺, ¹⁰Ne, ⁹F⁻ — hepsi 10 elektronlu)."
        ]
      }
    ]
  },
  {
    "id": "g9_zayif_etkilesimler",
    "badge": "9. Sınıf · Ünite 3B",
    "icon": "🔗",
    "title": "Zayıf Etkileşimler, Hidrojen Bağı ve Bileşik Adlandırma",
    "summary": "Dipol-dipol, London kuvvetleri, hidrojen bağı (F-O-N), iyonik/kovalent bileşik adlandırma ve fiziksel-kimyasal değişimler.",
    "sections": [
      {
        "heading": "1. Zayıf Etkileşimler (Moleküller Arası Çekimler)",
        "points": [
          "Genellikle bağ enerjisi 40 kJ/mol'den küçüktür; maddenin erime noktası, kaynama noktası ve çözünürlüğü gibi FİZİKSEL özelliklerini belirler.",
          "Dipol-Dipol Etkileşimi: İki polar molekül arasında (örn. HCl – HCl) kalıcı (+) ve (−) kutuplar arasındaki çekimdir.",
          "İyon-Dipol Etkileşimi: İyonik bir bileşiğin polar çözücüde (örn. NaCl'nin suda) çözünmesi sırasında iyonlarla su molekülleri arasında oluşur.",
          "London (Dağılım) Kuvvetleri: Tüm moleküllerde bulunur ama apolar moleküllerde (CH₄, O₂, CO₂) ve soygazlarda (He, Ne, Ar) tek etkileşimdir. Elektron sayısı (mol kütlesi) arttıkça London kuvveti ve kaynama noktası artar!"
        ]
      },
      {
        "heading": "2. Hidrojen Bağı (En Güçlü Zayıf Etkileşim!)",
        "points": [
          "Hidrojen atomunun elektronegatifliği çok yüksek F, O veya N atomlarına doğrudan bağlı olduğu moleküllerde (HF, H₂O, NH₃, alkoller) görülür.",
          "Suyun (H₂O) oda sıcaklığında sıvı olmasının, buzun su üzerinde yüzmesinin ve DNA sarmalının bir arada durmasının sebebi hidrojen bağıdır."
        ]
      },
      {
        "heading": "3. İyonik ve Kovalent Bileşiklerin Adlandırılması",
        "points": [
          "Sabit değerlikli İyonik Bileşikler: Katyon adı + Anyon adı + '-ür / -it / -at'. Örn: NaCl (Sodyum klorür), MgO (Magnezyum oksit), CaCO₃ (Kalsiyum karbonat).",
          "Değişken değerlikli metaller (Fe, Cu, Hg, Pb, Sn, Cr) için Roma rakamı yazılır: FeCl₂ → Demir(II) klorür | FeCl₃ → Demir(III) klorür | CuO → Bakır(II) oksit.",
          "Kovalent Bileşikler (Latince sayılar: mono, di, tri, tetra, penta, hekza...): İlk element 1 tane ise 'mono' okunmaz! Örn: CO₂ (Karbon dioksit), N₂O₅ (Diazot pentaoksit), SF₆ (Kükürt hekzaflorür)."
        ]
      },
      {
        "heading": "4. Fiziksel ve Kimyasal Değişimler",
        "points": [
          "Fiziksel Değişim: Yalnızca zayıf etkileşimler kopar/oluşur; maddenin kimliği değişmez (erime, donma, buharlaşma, tuzun/şekerin suda çözünmesi, kağıdın yırtılması).",
          "Kimyasal Değişim: Hem güçlü hem zayıf bağlar kopar/oluşur; yeni madde meydana gelir (yanma, paslanma, mayalanma, fotosentez, elektroliz, asit-baz nötralleşmesi, metallerin asitte çözünmesi)."
        ]
      }
    ]
  },
  {
    "id": "g9_gazlar_plazma",
    "badge": "9. Sınıf · Ünite 4B",
    "icon": "💨",
    "title": "Gazlar, Plazma ve Hal Değişim Grafikleri",
    "summary": "Gaz parametreleri (P, V, T, n), ısınma-soğuma grafikleri, kaynama-buharlaşma farkı, bağıl nem ve maddenin 4. hali plazma.",
    "sections": [
      {
        "heading": "1. Gazların Genel Özellikleri ve Temel Büyüklükler",
        "points": [
          "Gaz tanecikleri öteleme, dönme ve titreşim hareketi yapar; bulundukları kabın şeklini ve hacmini tamamen doldururlar ve sıkıştırılabilirler.",
          "Basınç (P): Birim yüzeye etki eden dik kuvvettir (atm, mmHg, Torr). 1 atm = 760 mmHg = 76 cmHg.",
          "Hacim (V): Gazın bulunduğu kabın hacmidir (1 L = 1000 mL = 1 dm³).",
          "Sıcaklık (T): Mutlak sıcaklık birimi Kelvin (K)'dir: T(K) = t(°C) + 273. (Örn: 27 °C = 300 K).",
          "Madde Miktarı (n): Mol sayısıdır; 1 mol tanecik Avogadro sayısı (6,02 × 10²³) kadar atom veya molekül içerir."
        ]
      },
      {
        "heading": "2. Saf Maddelerin Hal Değişim (Isınma) Grafikleri",
        "points": [
          "Saf bir katı ısıtıldığında sıcaklık artarken taneciklerin KİNETİK enerjisi artar (katı, sıvı veya gaz tek fazlı bölgeler).",
          "Erime ve kaynama noktalarında sıcaklık SABİT kalır! Bu düz bölgelerde verilen ısı hal değişimine gider, yani POTANSİYEL enerji artar, kinetik enerji değişmez.",
          "Önemli fark: Buharlaşma HER sıcaklıkta ve yalnızca sıvı yüzeyinde gerçekleşir; Kaynama ise yalnızca sıvının buhar basıncının dış basınca eşit olduğu belirli sıcaklıkta ve sıvının her yerinde olur."
        ]
      },
      {
        "heading": "3. Maddenin 4. Hali: Plazma",
        "points": [
          "Gazlara çok yüksek enerji verildiğinde elektronlar atomlardan kopar; pozitif iyonlar, serbest elektronlar ve nötr atomların bir arada bulunduğu bu iyonize gaza PLAZMA denir.",
          "Elektriksel olarak toplamda NÖTRDÜR ama serbest yüklü tanecikler içerdiği için elektriği çok iyi iletir ve manyetik alandan etkilenir.",
          "Örnekler: Güneş ve yıldızlar, şimşek ve yıldırım, kutup ışıkları (aurora), mum alevi, neon lambalar ve plazma TV'ler."
        ]
      }
    ]
  },
  {
    "id": "g9_yesil_kimya",
    "badge": "9. Sınıf · Maarif Modeli",
    "icon": "🌱",
    "title": "Yeşil Kimya, Nanopartiküller ve Sürdürülebilirlik",
    "summary": "Yeni 9. sınıf müfredatına uygun yeşil kimya ilkeleri, metalik nanopartiküller, karbon/su ayak izi ve geri dönüşüm.",
    "sections": [
      {
        "heading": "1. Yeşil Kimya ve 12 Temel Yaklaşım",
        "points": [
          "Yeşil Kimya; tehlikeli kimyasal maddelerin kullanımını ve atık oluşumunu daha tasarım aşamasında en aza indirmeyi amaçlayan sürdürülebilir kimya yaklaşımıdır.",
          "Atığı sonradan temizlemek yerine baştan atık üretmemek, yenilenebilir hammaddeler kullanmak, enerji verimliliği sağlamak ve doğada çözünebilir ürünler tasarlamak temel hedefleridir."
        ]
      },
      {
        "heading": "2. Metalik Yapılar ve Nanopartiküller",
        "points": [
          "1 nanometre (nm) = 10⁻⁹ metre! Boyutu 1–100 nm aralığındaki taneciklere NANOPARTİKÜL denir.",
          "Nanoboyutta yüzey alanı/hacim oranı devasa ölçüde arttığı için maddelerin rengi, erime noktası ve kimyasal aktifliği makro haline göre tamamen değişebilir (örn. nano altın kırmızı-mor renkli olabilir).",
          "Kullanım alanları: Gümüş nanopartiküller (antibakteriyel tekstil ve medikal malzemeler), titanyum dioksit (güneş kremleri), kendi kendini temizleyen camlar ve hedefe yönelik ilaç taşıyıcılar."
        ]
      },
      {
        "heading": "3. Karbon Ayak İzi, Su Ayak İzi ve Geri Dönüşüm",
        "points": [
          "Karbon Ayak İzi: Bireysel veya endüstriyel faaliyetlerin atmosfere saldığı toplam sera gazı (CO₂ eşdeğeri) miktarıdır.",
          "Su Ayak İzi: Bir ürünün üretiminden tüketimine kadar doğrudan ve dolaylı harcanan toplam tatlı su miktarıdır.",
          "Sıfır Atık & Geri Dönüşüm: Cam, metal (Al, Fe), kağıt ve plastiklerin ayrıştırılarak yeniden kullanılması enerji tüketimini ve ham madde ihtiyacını büyük ölçüde azaltır."
        ]
      }
    ]
  },
  {
    "id": "g9_sinav_ozet",
    "badge": "9. Sınıf · Sınav Rehberi",
    "icon": "📝",
    "title": "9. Sınıf Kimya Hızlı Sınav Özeti & Kök İyonlar",
    "summary": "Yazılı öncesi 2 dakikalık tekrar: çok atomlu kök iyonlar, periyodik ok yönleri, bağ gücü sırası ve tuzak sorular.",
    "sections": [
      {
        "heading": "1. Mutlaka Bilinmesi Gereken Kök İyonlar (Çok Atomlu İyonlar)",
        "points": [
          "+1 Yüklü: NH₄⁺ (Amonyum).",
          "−1 Yüklü: OH⁻ (Hidroksit), NO₃⁻ (Nitrat), CN⁻ (Siyanür), CH₃COO⁻ (Asetat), HCO₃⁻ (Bikarbonat).",
          "−2 Yüklü: SO₄²⁻ (Sülfat), CO₃²⁻ (Karbonat), C₂O₄²⁻ (Okzalat).",
          "−3 Yüklü: PO₄³⁻ (Fosfat)."
        ]
      },
      {
        "heading": "2. Periyodik Tablo Hızlı Yön Kuralları",
        "points": [
          "Kardan Adam Kuralı (Atom Yarıçapı): Soldan sağa KÜÇÜLÜR, yukarıdan aşağıya BÜYÜR.",
          "İyonlaşma Enerjisi & Elektronegatiflik: Soldan sağa genellikle ARTAR (3 aşağı 5 yukarı istisnası: 2A > 3A, 5A > 6A!), yukarıdan aşağıya AZALIR.",
          "Metalik Özellik sola ve aşağıya doğru artar; Ametalik Özellik sağa ve yukarıya doğru artar (En aktif ametal: Flor F, 7A; Soygazlar 8A bağ yapmaz)."
        ]
      },
      {
        "heading": "3. Sınavlarda En Sık Düşülen 4 Tuzak",
        "points": [
          "Tuzak 1: H (Hidrojen) 1A grubundadır ama METAL DEĞİL, AMETALDİR!",
          "Tuzak 2: He (Helyum) 8A grubundadır ama değerlik elektron sayısı 8 değil, 2'dir!",
          "Tuzak 3: NH₃ (Amonyak) içinde OH⁻ yok ama susuz BAZDIR; CH₃COOH içinde OH görünüyor ama ASİTTİR!",
          "Tuzak 4: CO₂, SO₂, NO₂ gibi oksijence zengin ametal oksitler suda çözününce ASİDİK özellik gösterir."
        ]
      }
    ]
  }
];

// ============================================================================
// 2. Leaderboard Starter Rivals (Merged live with real users' scan counts!)
// ============================================================================
const LEADERBOARD_RIVALS = [
  { username: "kimya_zeynep", scans: 28, gender: "female", skinTone: "tone_2", hairStyle: "f_wavy", hairColor: "espresso", coat: "lab_coat" },
  { username: "atom_kaan",    scans: 19, gender: "male",   skinTone: "tone_3", hairStyle: "m_fade", hairColor: "black",    coat: "lab_coat" },
  { username: "ph_duru",      scans: 14, gender: "female", skinTone: "tone_1", hairStyle: "f_ponytail", hairColor: "copper", coat: null },
  { username: "lab_emre9b",   scans: 9,  gender: "male",   skinTone: "tone_4", hairStyle: "m_waves", hairColor: "espresso", coat: "lab_coat" },
  { username: "asit_selin",   scans: 5,  gender: "female", skinTone: "tone_2", hairStyle: "f_bob", hairColor: "blonde",   coat: null },
  { username: "merakli_efe",  scans: 2,  gender: "male",   skinTone: "tone_2", hairStyle: "m_curly", hairColor: "chestnut", coat: null }
];

// ============================================================================
// 3. Universal Indicator & 5 Additional Indicators
// ============================================================================
const UNIVERSAL_INDICATOR_COLORS = [
  { ph: 1.5,  range: "pH 1–2",   name: { tr: "Kırmızı",      en: "Red" },           hex: "#D32F2F", samples: ["#D32F2F", "#B71C1C", "#C62828", "#E53935"] },
  { ph: 3.0,  range: "pH 2–3",   name: { tr: "Turuncu-Kırmızı", en: "Orange-Red" }, hex: "#F4511E", samples: ["#F4511E", "#E64A19", "#FF5722"] },
  { ph: 4.0,  range: "pH 3–4",   name: { tr: "Turuncu",      en: "Orange" },        hex: "#FB8C00", samples: ["#FB8C00", "#F57C00", "#EF6C00"] },
  { ph: 5.0,  range: "pH 4–5",   name: { tr: "Sarı-Turuncu", en: "Yellow-Orange" }, hex: "#FFB300", samples: ["#FFB300", "#FFA000", "#FF8F00"] },
  { ph: 6.0,  range: "pH 5–6",   name: { tr: "Sarı",         en: "Yellow" },        hex: "#FDD835", samples: ["#FDD835", "#FBC02D", "#FFEE58"] },
  { ph: 7.0,  range: "pH 6–8",   name: { tr: "Yeşil",        en: "Green" },         hex: "#43A047", samples: ["#43A047", "#2E7D32", "#66BB6A"] },
  { ph: 8.0,  range: "pH 8–9",   name: { tr: "Mavi-Yeşil",   en: "Blue-Green" },    hex: "#00897B", samples: ["#00897B", "#26A69A", "#00796B"] },
  { ph: 9.0,  range: "pH 9–10",  name: { tr: "Mavi",         en: "Blue" },          hex: "#1E88E5", samples: ["#1E88E5", "#1976D2", "#42A5F5"] },
  { ph: 10.0, range: "pH 10–11", name: { tr: "Çivit Mavisi", en: "Indigo" },        hex: "#3949AB", samples: ["#3949AB", "#303F9F", "#283593"] },
  { ph: 12.8, range: "pH 11–14", name: { tr: "Mor",          en: "Violet" },        hex: "#7B1FA2", samples: ["#7B1FA2", "#6A1B9A", "#8E24AA", "#4A148C"] }
];

const INDICATORS = {
  universal: {
    id: "universal",
    name: { tr: "Üniversal İndikatör", en: "Universal Indicator" },
    subtitle: { tr: "Tam pH 1–14 ölçeği (Kırmızıdan Mora)", en: "Full pH 1–14 spectrum (Red to Violet)" },
    mode: "continuous",
    allowsAchromatic: false,
    maxDistance: 35,
    stops: UNIVERSAL_INDICATOR_COLORS
  },
  litmus: {
    id: "litmus",
    name: { tr: "Turnusol Kağıdı", en: "Litmus" },
    subtitle: { tr: "Kırmızı (< 4.5), Mor (4.5–8.3), Mavi (> 8.3)", en: "Red (< 4.5), Purple (4.5–8.3), Blue (> 8.3)" },
    mode: "zone",
    allowsAchromatic: false,
    maxDistance: 34,
    stops: [
      { ph: 3.0, range: "pH 1–4.5", name: { tr: "Kırmızı", en: "Red" }, labelKey: "lblAcidic", tierOverride: "caution", hex: "#D64550", samples: ["#D64550", "#E53935", "#C93B4B", "#E57373"] },
      { ph: 7.0, range: "pH 5–8", name: { tr: "Mor", en: "Purple" }, labelKey: "lblNeutral", tierOverride: "neutral", hex: "#8A569E", samples: ["#8A569E", "#7E57C2", "#9575CD", "#7B4F8E"] },
      { ph: 10.5, range: "pH 8.5–14", name: { tr: "Mavi", en: "Blue" }, labelKey: "lblBasic", tierOverride: "caution", hex: "#3B66B8", samples: ["#3B66B8", "#1E88E5", "#2B579A", "#6495ED"] }
    ]
  },
  phenolphthalein: {
    id: "phenolphthalein",
    name: { tr: "Fenolftalein", en: "Phenolphthalein" },
    subtitle: { tr: "Renksiz (< 8.2) → Pembe / Macenta (> 8.2)", en: "Colorless (< 8.2) to Pink / Magenta (> 8.2)" },
    mode: "zone",
    allowsAchromatic: true,
    maxDistance: 32,
    stops: [
      { ph: 5.5, range: "pH 1–8", name: { tr: "Renksiz / Beyaz", en: "Colorless / White" }, labelKey: "lblWeaklyAcidic", tierOverride: "caution", isAchromaticStop: true, hex: "#F1F5F9", samples: ["#F1F5F9", "#FFFFFF", "#E2E8F0", "#CBD5E1"] },
      { ph: 9.0, range: "pH 8–10", name: { tr: "Açık Pembe", en: "Light Pink" }, labelKey: "lblWeaklyBasic", tierOverride: "mild-base", hex: "#F48FB1", samples: ["#F48FB1", "#F8BBD0", "#F06292"] },
      { ph: 11.0, range: "pH 10–14", name: { tr: "Pembe / Macenta", en: "Pink / Magenta" }, labelKey: "lblBasic", tierOverride: "caution", hex: "#D81B60", samples: ["#D81B60", "#EC407A", "#C2185B", "#E91E63"] }
    ]
  },
  methyl_orange: {
    id: "methyl_orange",
    name: { tr: "Metil Oranj", en: "Methyl Orange" },
    subtitle: { tr: "Kırmızı (< 3.1), Turuncu (3.1–4.4), Sarı (> 4.4)", en: "Red (< 3.1), Orange (3.1–4.4), Yellow (> 4.4)" },
    mode: "zone",
    allowsAchromatic: false,
    maxDistance: 33,
    stops: [
      { ph: 2.2, range: "pH 1–3", name: { tr: "Kırmızı", en: "Red" }, labelKey: "lblAcidic", tierOverride: "caution", hex: "#E53935", samples: ["#E53935", "#C62828", "#D32F2F"] },
      { ph: 3.7, range: "pH 3–4.5", name: { tr: "Turuncu", en: "Orange" }, labelKey: "lblAcidic", tierOverride: "caution", hex: "#FB8C00", samples: ["#FB8C00", "#F57C00", "#F4511E", "#FF9800"] },
      { ph: 7.0, range: "pH 4.5–14", name: { tr: "Sarı", en: "Yellow" }, labelKey: "lblNeutral", tierOverride: "caution", hex: "#FDD835", samples: ["#FDD835", "#FBC02D", "#FFEE58", "#F9A825"] }
    ]
  },
  bromothymol_blue: {
    id: "bromothymol_blue",
    name: { tr: "Bromtimol Mavisi", en: "Bromothymol Blue" },
    subtitle: { tr: "Sarı (< 6.0), Yeşil (6.0–7.6), Mavi (> 7.6)", en: "Yellow (< 6.0), Green (6.0–7.6), Blue (> 7.6)" },
    mode: "zone",
    allowsAchromatic: false,
    maxDistance: 33,
    stops: [
      { ph: 4.8, range: "pH 1–6", name: { tr: "Sarı", en: "Yellow" }, labelKey: "lblAcidic", tierOverride: "caution", hex: "#FDD835", samples: ["#FDD835", "#FBC02D", "#F9A825"] },
      { ph: 7.0, range: "pH 6–7.6", name: { tr: "Yeşil", en: "Green" }, labelKey: "lblNeutral", tierOverride: "neutral", hex: "#43A047", samples: ["#43A047", "#2E7D32", "#66BB6A", "#00897B"] },
      { ph: 9.2, range: "pH 7.6–14", name: { tr: "Mavi", en: "Blue" }, labelKey: "lblBasic", tierOverride: "caution", hex: "#1E88E5", samples: ["#1E88E5", "#1565C0", "#0D47A1", "#2979FF"] }
    ]
  },
  red_cabbage: {
    id: "red_cabbage",
    name: { tr: "Kırmızı Lahana Suyu", en: "Red Cabbage Juice" },
    subtitle: { tr: "Kırmızı (asit) → Mor (nötr) → Mavi/Yeşil/Sarı (baz)", en: "Red (acid) → Violet (neutral) → Blue/Green/Yellow (base)" },
    mode: "continuous",
    allowsAchromatic: false,
    maxDistance: 35,
    stops: [
      { ph: 1.5,  range: "pH 1–2",     name: { tr: "Parlak Kırmızı", en: "Bright Red" },    hex: "#D32F2F", samples: ["#D32F2F", "#C62828", "#E53935"] },
      { ph: 2.6,  range: "pH 2–3",     name: { tr: "Pembemsi Kırmızı", en: "Pinkish-Red" }, hex: "#D81B60", samples: ["#D81B60", "#E91E63", "#EC407A"] },
      { ph: 4.0,  range: "pH 3–5",     name: { tr: "Mor",            en: "Purple" },        hex: "#8E24AA", samples: ["#8E24AA", "#9C27B0", "#AB47BC"] },
      { ph: 6.0,  range: "pH 5–7",     name: { tr: "Menekşe",        en: "Violet" },        hex: "#5E35B1", samples: ["#5E35B1", "#673AB7", "#512DA8"] },
      { ph: 7.0,  range: "pH 6.5–7.5", name: { tr: "Mavi-Mor",       en: "Blue-Violet" },   hex: "#3949AB", samples: ["#3949AB", "#3F51B5"] },
      { ph: 8.2,  range: "pH 8–9",     name: { tr: "Mavi",           en: "Blue" },          hex: "#1E88E5", samples: ["#1E88E5", "#1976D2"] },
      { ph: 10.0, range: "pH 9–10.5",  name: { tr: "Mavi-Yeşil",     en: "Blue-Green" },    hex: "#00897B", samples: ["#00897B", "#00ACC1", "#26A69A"] },
      { ph: 11.2, range: "pH 10.5–12", name: { tr: "Yeşil",          en: "Green" },         hex: "#43A047", samples: ["#43A047", "#66BB6A", "#7CB342"] },
      { ph: 12.8, range: "pH 12–14",   name: { tr: "Sarı",           en: "Yellow" },        hex: "#FDD835", samples: ["#FDD835", "#FBC02D", "#C0CA33"] }
    ]
  }
};

// 4. 19 Everyday Substances
const EVERYDAY_SUBSTANCES = [
  { id: "battery_acid",     name: { tr: "Akü asidi",            en: "Battery acid" },         icon: "🔋", phDisplay: "~0–1",    ph: 0.5 },
  { id: "stomach_acid",     name: { tr: "Mide asidi",           en: "Stomach acid" },         icon: "🧪", phDisplay: "~1.5–2",  ph: 1.75 },
  { id: "lemon_juice",      name: { tr: "Limon suyu",           en: "Lemon juice" },          icon: "🍋", phDisplay: "~2",      ph: 2.0 },
  { id: "cola",             name: { tr: "Kola",                 en: "Cola" },                 icon: "🥤", phDisplay: "~2.5",    ph: 2.5 },
  { id: "vinegar",          name: { tr: "Sirke",                en: "Vinegar" },              icon: "🫙", phDisplay: "~2.5–3",  ph: 2.75 },
  { id: "orange_juice",     name: { tr: "Portakal suyu",        en: "Orange juice" },         icon: "🍊", phDisplay: "~3.5",    ph: 3.5 },
  { id: "tomato_juice",     name: { tr: "Domates suyu",         en: "Tomato juice" },         icon: "🍅", phDisplay: "~4.3",    ph: 4.3 },
  { id: "black_coffee",     name: { tr: "Sade kahve",           en: "Black coffee" },         icon: "☕", phDisplay: "~5",      ph: 5.0 },
  { id: "rain_water",       name: { tr: "Yağmur suyu",          en: "Rain water" },           icon: "🌧️", phDisplay: "~5.6",    ph: 5.6 },
  { id: "milk",             name: { tr: "Süt",                  en: "Milk" },                 icon: "🥛", phDisplay: "~6.5",    ph: 6.5 },
  { id: "pure_water",       name: { tr: "Saf su",               en: "Pure water" },           icon: "💧", phDisplay: "7",       ph: 7.0 },
  { id: "blood",            name: { tr: "Kan",                  en: "Blood" },                icon: "🩸", phDisplay: "~7.4",    ph: 7.4 },
  { id: "sea_water",        name: { tr: "Deniz suyu",           en: "Sea water" },            icon: "🌊", phDisplay: "~8.1",    ph: 8.1 },
  { id: "baking_soda",      name: { tr: "Karbonatlı su",        en: "Baking soda solution" }, icon: "🧁", phDisplay: "~8.3–9",  ph: 8.65 },
  { id: "soap",             name: { tr: "Sabun",                en: "Soap" },                 icon: "🧼", phDisplay: "~9–10",   ph: 9.5 },
  { id: "milk_of_magnesia", name: { tr: "Magnezya sütü",        en: "Milk of magnesia" },     icon: "🧴", phDisplay: "~10.5",   ph: 10.5 },
  { id: "ammonia",          name: { tr: "Ev tipi amonyak",      en: "Household ammonia" },    icon: "🧹", phDisplay: "~11–12",  ph: 11.5 },
  { id: "bleach",           name: { tr: "Çamaşır suyu",         en: "Bleach" },               icon: "🫧", phDisplay: "~12.5–13", ph: 12.75 },
  { id: "drain_cleaner",    name: { tr: "Lavabo açıcı",         en: "Drain cleaner" },        icon: "🪠", phDisplay: "~14",     ph: 14.0 }
];

// 5. Emergency Warnings
const EXTREME_DANGER_WARNINGS = {
  tr: [
    "KESİNLİKLE DOKUNMAYIN.",
    "KESİNLİKLE KOKLAMAYIN. Buharı burnunuzu, boğazınızı ve akciğerlerinizi yakabilir.",
    "KESİNLİKLE TATMAYIN. Yüzünüzden ve gözlerinizden uzak tutun.",
    "Eldiven ve koruyucu gözlük takın. Havalandırılan bir ortamda çalışın.",
    "Asla başka kimyasallarla karıştırmayın.",
    "Çocukları ve evcil hayvanları uzak tutun.",
    "Cilde veya göze temas ederse, 15 dakika bol akan suyla yıkayın ve tıbbi yardım alın.",
    "Öğrenciler: Hemen durun ve bir öğretmene veya yetişkine haber verin."
  ],
  en: [
    "DO NOT TOUCH it.",
    "DO NOT SMELL it. The fumes can burn your nose, throat, and lungs.",
    "DO NOT TASTE it. Keep it away from your face and eyes.",
    "Wear gloves and goggles. Work in a ventilated place.",
    "Never mix it with other chemicals.",
    "Keep children and pets away.",
    "If it touches skin or eyes, rinse with running water for 15 minutes and get medical help.",
    "Students: stop and tell a teacher or an adult now."
  ]
};

// 6. Rewards, Streak & Levels
const REWARD_CONFIG = {
  acidicTokens: 100,
  neutralTokens: 25,
  basicTokens: 50,
  newSubstanceBonus: 20,
  safetyBadgeTokens: 20,
  streakIntervalDays: 3,    // Every 3 days of consecutive login -> +50 tokens!
  streakRewardTokens: 50,
  cooldownSeconds: 10,
  dailyCapTokens: 1000,
  welcomeTokens: 50,
  welcomeItemId: "basic_tshirt",
  dailyGiftMin: 10,
  dailyGiftMax: 50
};

const LEVELS = [
  { level: 1, minTokens: 0,    title: { tr: "Çırak Kaşif",       en: "Junior Scout" },         giftTokens: 0,   giftItemId: null },
  { level: 2, minTokens: 500,  title: { tr: "Lab Asistanı",      en: "Lab Apprentice" },       giftTokens: 75,  giftItemId: "lab_coat" },
  { level: 3, minTokens: 1500, title: { tr: "pH Kaşifi",         en: "pH Explorer" },          giftTokens: 125, giftItemId: null },
  { level: 4, minTokens: 3000, title: { tr: "İndikatör Uzmanı",  en: "Indicator Specialist" }, giftTokens: 200, giftItemId: null },
  { level: 5, minTokens: 5000, title: { tr: "Kıdemli Kimyager",  en: "Senior Chemist" },       giftTokens: 300, giftItemId: null },
  { level: 6, minTokens: 8000, title: { tr: "Usta Simyacı",      en: "Master Alchemist" },     giftTokens: 500, giftItemId: null }
];

const MILESTONES = [
  { id: "scan_10",    title: { tr: "10. Tarama Hediyesi", en: "10th Scan Gift" },     desc: { tr: "10 geçerli pH taraması tamamla", en: "Complete 10 valid scans" },      type: "scans",       target: 10, giftTokens: 100 },
  { id: "scan_50",    title: { tr: "50. Tarama Hediyesi", en: "50th Scan Gift" },     desc: { tr: "50 geçerli pH taraması tamamla", en: "Complete 50 valid scans" },      type: "scans",       target: 50, giftTokens: 300 },
  { id: "discover_5", title: { tr: "5 Madde Keşfi Hediyesi", en: "5 Substances Gift" }, desc: { tr: "5 farklı günlük madde pH'ı keşfet", en: "Discover 5 everyday substances" }, type: "discoveries", target: 5,  giftTokens: 150 }
];

// 7. Niche Studio Human Avatar Options (Face/Eye/Mouth Sculpting, 24 Hairstyles, Bold Makeup, 6 Outfits & 8 Headwear)
const AVATAR_OPTIONS = {
  skinTones: [
    { id: "tone_0",  name: { tr: "Fildişi",     en: "Alabaster" },  main: "#FFF0E5", shade: "#E6C7B3", blush: "#F9A8D4" },
    { id: "tone_1",  name: { tr: "Açık",        en: "Porcelain" },  main: "#FDE3CE", shade: "#EBC0A0", blush: "#F48FB1" },
    { id: "tone_1b", name: { tr: "Soğuk Krem",  en: "Cool Ivory" }, main: "#F6D5C0", shade: "#D9B097", blush: "#F472B6" },
    { id: "tone_2",  name: { tr: "Buğday",      en: "Warm Peach" }, main: "#F6C8A4", shade: "#DBA37B", blush: "#EC7063" },
    { id: "tone_2b", name: { tr: "Zeytin",      en: "Olive" },      main: "#E5B88A", shade: "#C49363", blush: "#E07A7A" },
    { id: "tone_3",  name: { tr: "Bronz",       en: "Golden Tan" }, main: "#DFA473", shade: "#BF8252", blush: "#E57373" },
    { id: "tone_4",  name: { tr: "Karamel",     en: "Caramel" },    main: "#C68642", shade: "#A3662A", blush: "#D96B6B" },
    { id: "tone_4b", name: { tr: "Tarçın",      en: "Terracotta" }, main: "#A86939", shade: "#844D23", blush: "#C95D63" },
    { id: "tone_5",  name: { tr: "Esmer",       en: "Rich Umber" }, main: "#8D5524", shade: "#6B3D16", blush: "#B85C5C" },
    { id: "tone_6",  name: { tr: "Koyu Kahve",  en: "Espresso" },   main: "#5C3824", shade: "#422414", blush: "#944646" }
  ],
  faceShapes: [
    { id: "oval",   name: { tr: "Oval Klasik",   en: "Classic Oval" } },
    { id: "sharp",  name: { tr: "Keskin V-Çene", en: "Sharp V-Line" } },
    { id: "soft",   name: { tr: "Yumuşak",       en: "Soft Round" } },
    { id: "square", name: { tr: "Köşeli Çene",   en: "Sculpted Jaw" } },
    { id: "heart",  name: { tr: "Kalp Yüz",      en: "Heart Shape" } }
  ],
  eyeShapes: [
    { id: "almond", name: { tr: "Badem",         en: "Almond" } },
    { id: "siren",  name: { tr: "Siren / Kedi",  en: "Siren Cat" } },
    { id: "doe",    name: { tr: "Büyük Parlak",  en: "Big Doe" } },
    { id: "sleepy", name: { tr: "Uykulu Cool",   en: "Sleepy Chill" } },
    { id: "fox",    name: { tr: "Keskin Tilki",  en: "Sharp Fox" } },
    { id: "wink",   name: { tr: "Göz Kırpma 😉", en: "Wink 😉" } }
  ],
  mouthStyles: [
    { id: "smile",   name: { tr: "Sıcak Gülüş",   en: "Warm Smile" } },
    { id: "smirk",   name: { tr: "Kendinden Emin",en: "Cool Smirk" } },
    { id: "pout",    name: { tr: "Dolgun Dudak",  en: "Plush Pout" } },
    { id: "cat",     name: { tr: "Kedi Gülüşü :3",en: "Cat Smile :3" } },
    { id: "grin",    name: { tr: "Neşeli Gülüş",  en: "Bright Grin" } },
    { id: "neutral", name: { tr: "Soğuk Nötr",    en: "Stoic Cool" } }
  ],
  hairStylesByGender: {
    female: [
      { id: "f_wavy",      name: { tr: "Uzun Dalgalı",     en: "Long Wavy" } },
      { id: "f_wolfcut",   name: { tr: "Wolf Cut",         en: "Wolf Cut" } },
      { id: "f_hime",      name: { tr: "Hime Kesim",       en: "Hime Cut" } },
      { id: "f_twintails", name: { tr: "Uzun Çift Kuyruk", en: "Long Twin-Tails" } },
      { id: "f_curtain",   name: { tr: "Perde Kâkül",      en: "Curtain Bangs" } },
      { id: "f_ponytail",  name: { tr: "At Kuyruğu",       en: "High Ponytail" } },
      { id: "f_spacebuns", name: { tr: "Çift Topuz",       en: "Space Buns" } },
      { id: "f_braids",    name: { tr: "İkili Örgü",       en: "Twin Braids" } },
      { id: "f_bob",       name: { tr: "Küt Kesim",        en: "Sleek Bob" } },
      { id: "f_pixie",     name: { tr: "Kısa Pixie",       en: "Edgy Pixie" } },
      { id: "f_bun",       name: { tr: "Lab Topuzu",       en: "Lab Bun" } },
      { id: "f_afro",      name: { tr: "Hacimli Kıvırcık", en: "Curly Afro" } }
    ],
    male: [
      { id: "m_fade",       name: { tr: "Modern Kısa",     en: "Modern Fade" } },
      { id: "m_mullet",     name: { tr: "Modern Mullet",   en: "Modern Mullet" } },
      { id: "m_middlepart", name: { tr: "Orta Ayrım 90s",  en: "90s Middle Part" } },
      { id: "m_wolfcut",    name: { tr: "Uzun Wolf Cut",   en: "Shaggy Wolf Cut" } },
      { id: "m_emo",        name: { tr: "Alt / Emo Kâkül", en: "Alt Side Fringe" } },
      { id: "m_spiky",      name: { tr: "Dikenli Sokak",   en: "Spiky Street" } },
      { id: "m_waves",      name: { tr: "Dağınık Dalgalı", en: "Messy Waves" } },
      { id: "m_sweep",      name: { tr: "Yana Taralı",     en: "Side Sweep" } },
      { id: "m_curly",      name: { tr: "Kıvırcık Kısa",   en: "Short Curly" } },
      { id: "m_manbun",     name: { tr: "Yarım Topuz",     en: "Top Knot" } },
      { id: "m_dreads",     name: { tr: "Rasta / Locs",    en: "Short Locs" } },
      { id: "m_buzz",       name: { tr: "Subay / Buzz",    en: "Buzz Cut" } }
    ]
  },
  hairColors: [
    { id: "black",        name: { tr: "Gece Siyahı",      en: "Jet Black" },       hex: "#18181B", highlight: "#52525B" },
    { id: "espresso",     name: { tr: "Koyu Kahve",       en: "Dark Espresso" },   hex: "#4E342E", highlight: "#8D6E63" },
    { id: "chestnut",     name: { tr: "Kumral",           en: "Chestnut" },        hex: "#8D5524", highlight: "#C68642" },
    { id: "honey",        name: { tr: "Bal Köpüğü",       en: "Honey Brown" },     hex: "#A67C52", highlight: "#E6BE8A" },
    { id: "copper",       name: { tr: "Bakır Kızıl",      en: "Copper Ginger" },   hex: "#B45309", highlight: "#FB923C" },
    { id: "blonde",       name: { tr: "Altın Sarı",       en: "Golden Blonde" },   hex: "#D9A426", highlight: "#FEF08A" },
    { id: "platinum",     name: { tr: "Platin",           en: "Platinum" },        hex: "#E2E8F0", highlight: "#FFFFFF" },
    { id: "silver",       name: { tr: "Gümüş Gri",        en: "Lab Silver" },      hex: "#94A3B8", highlight: "#E2E8F0" },
    { id: "wine",         name: { tr: "Şarap Bordo",      en: "Wine Red" },        hex: "#881337", highlight: "#E11D48" },
    { id: "crimson",      name: { tr: "Ateş Kızılı",      en: "Crimson Red" },     hex: "#DC2626", highlight: "#FCA5A5" },
    { id: "sakura",       name: { tr: "Sakura Pembe",     en: "Sakura Pink" },     hex: "#F472B6", highlight: "#FCE7F3" },
    { id: "lavender",     name: { tr: "Lavanta Mor",      en: "Lavender" },        hex: "#8B5CF6", highlight: "#DDD6FE" },
    { id: "cobalt",       name: { tr: "Kobalt Mavi",      en: "Electric Blue" },   hex: "#1D4ED8", highlight: "#93C5FD" },
    { id: "cyan",         name: { tr: "Neon Turkuaz",     en: "Cyber Cyan" },      hex: "#06B6D4", highlight: "#A5F3FC" },
    { id: "teal",         name: { tr: "Okyanus Yeşil",    en: "Deep Teal" },       hex: "#0D9488", highlight: "#5EEAD4" },
    { id: "matcha",       name: { tr: "Matcha Yeşil",     en: "Matcha Green" },    hex: "#4D7C0F", highlight: "#BEF264" },
    { id: "split_bw",     name: { tr: "Çift: Siyah/Beyaz",en: "Split: B/W" },      hex: "#18181B", highlight: "#E2E8F0", splitHex: "#F1F5F9" },
    { id: "split_red",    name: { tr: "Çift: Siyah/Kızıl",en: "Split: Black/Red"}, hex: "#18181B", highlight: "#F87171", splitHex: "#DC2626" },
    { id: "split_pink",   name: { tr: "Çift: Siyah/Pembe",en: "Split: Black/Pink"},hex: "#18181B", highlight: "#FBCFE8", splitHex: "#F472B6" },
    { id: "split_pastel", name: { tr: "Çift: Lila/Buz",   en: "Split: Lilac/Ice"}, hex: "#A78BFA", highlight: "#E0F2FE", splitHex: "#38BDF8" }
  ],
  eyeColors: [
    { id: "dark_brown",    name: { tr: "Koyu Kahve",       en: "Dark Brown" },     hex: "#2B1810" },
    { id: "brown",         name: { tr: "Kahverengi",       en: "Warm Brown" },     hex: "#5C3A21" },
    { id: "hazel",         name: { tr: "Ela",              en: "Hazel" },          hex: "#854D0E" },
    { id: "amber",         name: { tr: "Kehribar Altın",   en: "Amber Gold" },     hex: "#D97706" },
    { id: "blue",          name: { tr: "Okyanus Mavi",     en: "Ocean Blue" },     hex: "#1D4ED8" },
    { id: "ice_blue",      name: { tr: "Buz Mavisi",       en: "Ice Blue" },       hex: "#38BDF8" },
    { id: "green",         name: { tr: "Orman Yeşili",     en: "Forest Green" },   hex: "#15803D" },
    { id: "emerald",       name: { tr: "Zümrüt",           en: "Emerald" },        hex: "#10B981" },
    { id: "grey",          name: { tr: "Çelik Gri",        en: "Steel Grey" },     hex: "#64748B" },
    { id: "violet",        name: { tr: "Menekşe",          en: "Violet" },         hex: "#7C3AED" },
    { id: "crimson_eye",   name: { tr: "Yakut Kırmızı",    en: "Ruby Crimson" },   hex: "#DC2626" },
    { id: "heterochromia", name: { tr: "Çift: Mavi/Altın", en: "Blue / Amber" },   hex: "#1D4ED8", rightHex: "#D97706" },
    { id: "hetero_gp",     name: { tr: "Çift: Yeşil/Mor",  en: "Green / Violet" }, hex: "#10B981", rightHex: "#7C3AED" },
    { id: "hetero_ir",     name: { tr: "Çift: Buz/Kızıl",  en: "Ice / Crimson" },  hex: "#38BDF8", rightHex: "#DC2626" }
  ],
  eyebrowStyles: [
    { id: "natural",  name: { tr: "Doğal",      en: "Natural" } },
    { id: "arched",   name: { tr: "Kavisli",    en: "High Arch" } },
    { id: "thick",    name: { tr: "Gür",        en: "Bold Thick" } },
    { id: "straight", name: { tr: "Düz Keskin", en: "Sharp Straight" } },
    { id: "slit",     name: { tr: "Çizikli Kaş",en: "Eyebrow Slit" } }
  ],
  facialExtrasByGender: {
    female: [
      { id: "none",          name: { tr: "Yok",             en: "None" } },
      { id: "freckles",      name: { tr: "Çiller",          en: "Freckles" } },
      { id: "beauty_mark",   name: { tr: "Ben (Göz/Dudak)", en: "Beauty Marks" } },
      { id: "septum",        name: { tr: "Septum Piercing", en: "Septum Ring" } },
      { id: "lip_ring",      name: { tr: "Dudak Piercing",  en: "Lip Ring" } },
      { id: "earrings",      name: { tr: "İnci Küpe",       en: "Pearl Studs" } },
      { id: "hoop_earrings", name: { tr: "Altın Halka Küpe",en: "Gold Hoops" } },
      { id: "cross_ear",     name: { tr: "Gümüş Sallantı",  en: "Drop Earrings" } },
      { id: "bandaid",       name: { tr: "Burun Bandı",     en: "Nose Bandage" } },
      { id: "star_stickers", name: { tr: "Yıldız Sticker",  en: "Face Stars" } }
    ],
    male: [
      { id: "none",          name: { tr: "Sinekkaydı",      en: "Clean Shaven" } },
      { id: "freckles",      name: { tr: "Çiller",          en: "Freckles" } },
      { id: "stubble",       name: { tr: "Kirli Sakal",     en: "Light Stubble" } },
      { id: "beard",         name: { tr: "Kimyager Sakalı", en: "Trimmed Beard" } },
      { id: "goatee",        name: { tr: "Keçi Sakalı",     en: "Goatee" } },
      { id: "mustache",      name: { tr: "Bıyık",           en: "Mustache" } },
      { id: "septum",        name: { tr: "Septum Piercing", en: "Septum Ring" } },
      { id: "brow_pierce",   name: { tr: "Kaş Piercing",    en: "Brow Piercing" } },
      { id: "bandaid",       name: { tr: "Burun Bandı",     en: "Nose Bandage" } },
      { id: "scar",          name: { tr: "Kaş İzi",         en: "Subtle Scar" } }
    ]
  },
  lashStyles: [
    { id: "natural",  name: { tr: "Doğal",          en: "Natural" } },
    { id: "wispy",    name: { tr: "Uzun İpek",      en: "Long Wispy" } },
    { id: "doll",     name: { tr: "Bebek Kirpik",   en: "Doll Lashes" } },
    { id: "manga",    name: { tr: "Manga Dikenli",  en: "Spiky Manga" } },
    { id: "dramatic", name: { tr: "Dramatik Kanat", en: "Dramatic Wing" } }
  ],
  eyelinerStyles: [
    { id: "none",       name: { tr: "Yok",             en: "None" } },
    { id: "subtle",     name: { tr: "İnce Çizgi",      en: "Tightline" } },
    { id: "winged",     name: { tr: "Kalın Kuyruklu",  en: "Bold Cat-Eye" } },
    { id: "graphic",    name: { tr: "Grafik Çift",     en: "Graphic Crease" } },
    { id: "underliner", name: { tr: "Alt Göz Kalemi",  en: "E-Girl Under" } },
    { id: "smoky",      name: { tr: "Dumanlı Grunge",  en: "Smoky Grunge" } }
  ],
  eyeshadowColors: [
    { id: "none",     name: { tr: "Yok",            en: "None" },           hex: "transparent" },
    { id: "peach",    name: { tr: "Şeftali",        en: "Warm Peach" },     hex: "#FB923C" },
    { id: "rose",     name: { tr: "Gül Kurusu",     en: "Dusty Rose" },     hex: "#F472B6" },
    { id: "neon_pink",name: { tr: "Neon Pembe",     en: "Hot Pink" },       hex: "#EC4899" },
    { id: "bronze",   name: { tr: "Altın Bronz",    en: "Gold Bronze" },    hex: "#B45309", shimmer: true },
    { id: "sunset",   name: { tr: "Gün Batımı",     en: "Sunset Ombre" },   hex: "#F97316", shimmer: true },
    { id: "lavender", name: { tr: "Lavanta",        en: "Lavender" },       hex: "#A78BFA" },
    { id: "plum",     name: { tr: "Mürdüm",         en: "Deep Plum" },      hex: "#7E22CE" },
    { id: "emerald",  name: { tr: "Zümrüt",         en: "Emerald" },        hex: "#10B981" },
    { id: "cobalt",   name: { tr: "Kobalt Mavi",    en: "Cobalt Blue" },    hex: "#2563EB" },
    { id: "glitter",  name: { tr: "Gümüş Simli",    en: "Silver Shimmer" }, hex: "#E2E8F0", shimmer: true },
    { id: "goth_blk", name: { tr: "Dumanlı Siyah",  en: "Goth Charcoal" },  hex: "#18181B" }
  ],
  lipColors: [
    { id: "natural",  name: { tr: "Doğal",            en: "Natural" },        hex: "#C27D76" },
    { id: "nude",     name: { tr: "Karamel Nude",     en: "Caramel Nude" },   hex: "#C68B77" },
    { id: "gloss",    name: { tr: "Şeffaf Parlatıcı", en: "Clear Gloss" },    hex: "#F472B6", glossy: true },
    { id: "korean",   name: { tr: "Kore Ombre",       en: "Korean Gradient"}, hex: "#E11D48", glossy: true },
    { id: "rose",     name: { tr: "Gül Pembesi",      en: "Rose Pink" },      hex: "#DB2777" },
    { id: "coral",    name: { tr: "Mercan",           en: "Warm Coral" },     hex: "#F97316" },
    { id: "cherry",   name: { tr: "Vişne Parlatıcı",  en: "Cherry Gloss" },   hex: "#E11D48", glossy: true },
    { id: "crimson",  name: { tr: "Klasik Kırmızı",   en: "Classic Red" },    hex: "#DC2626" },
    { id: "berry",    name: { tr: "Böğürtlen",        en: "Berry Matte" },    hex: "#9D174D" },
    { id: "burgundy", name: { tr: "Bordo",            en: "Deep Burgundy" },  hex: "#7F1D1D" },
    { id: "plum",     name: { tr: "Vampir Mor",       en: "Vamp Plum" },      hex: "#4C1D95" },
    { id: "goth_blk", name: { tr: "Siyah Goth",       en: "Goth Black" },     hex: "#18181B", glossy: true }
  ],
  blushStyles: [
    { id: "none",        name: { tr: "Yok",              en: "None" } },
    { id: "soft",        name: { tr: "Hafif Pembe",      en: "Soft Pink" },       hex: "#F472B6" },
    { id: "igari",       name: { tr: "Igari (Göz Altı)", en: "Igari Under-Eye" }, hex: "#FB7185" },
    { id: "sunkissed",   name: { tr: "Güneş Öpücüğü",    en: "Sun-Kissed Nose" }, hex: "#F87171" },
    { id: "berry",       name: { tr: "Soğuk Kızıllık",   en: "Cold-Girl Berry" }, hex: "#BE185D" },
    { id: "highlighter", name: { tr: "Elmacık Işıltısı", en: "Dewy Glow" },       hex: "#FEF08A" },
    { id: "heart_stamp", name: { tr: "Yanak Kalbi ♥",    en: "Cheek Heart ♥" },   hex: "#F43F5E" }
  ],
  outfitStyles: [
    { id: "tshirt",          name: { tr: "Oversized Tişört", en: "Oversized Tee" } },
    { id: "hoodie",          name: { tr: "Streetwear Hoodie",en: "Street Hoodie" } },
    { id: "turtleneck",      name: { tr: "Boğazlı Kazak",    en: "Turtleneck" } },
    { id: "sweater_vest",    name: { tr: "Gömlek + Süveter", en: "Preppy Vest" } },
    { id: "jacket",          name: { tr: "Bomber Ceket",     en: "Bomber Jacket" } },
    { id: "collared_blouse", name: { tr: "Yakalı Fiyonk",    en: "Ribbon Blouse" } }
  ],
  headAccessories: [
    { id: "none",       name: { tr: "Yok",               en: "None" } },
    { id: "headphones", name: { tr: "Stüdyo Kulaklık",   en: "Headphones" } },
    { id: "beanie",     name: { tr: "Örgü Bere",         en: "Knit Beanie" } },
    { id: "beret",      name: { tr: "Ressam Beresi",     en: "Artist Beret" } },
    { id: "hairclips",  name: { tr: "Y2K Yıldız Toka",   en: "Y2K Star Clips" } },
    { id: "headband",   name: { tr: "Kadife Taç",        en: "Velvet Band" } },
    { id: "bucket_hat", name: { tr: "Bucket Şapka",      en: "Bucket Hat" } },
    { id: "cat_ears",   name: { tr: "Kedi Kulak Taç",    en: "Cat Ears Band" } }
  ],
  glassesStyles: [
    { id: "none",    name: { tr: "Gözlüksüz",      en: "No Glasses" } },
    { id: "round",   name: { tr: "Yuvarlak Optik", en: "Round Frames" } },
    { id: "square",  name: { tr: "Köşeli Bilim",   en: "Square Frames" } },
    { id: "cat_eye", name: { tr: "Kedi Gözü",      en: "Cat-Eye" } },
    { id: "aviator", name: { tr: "Pilot Çerçeve",  en: "Wire Aviator" } },
    { id: "tinted",  name: { tr: "Renkli Cam",     en: "Rose Tinted" } }
  ],
  neckAccessories: [
    { id: "none",    name: { tr: "Yok",            en: "None" } },
    { id: "chain",   name: { tr: "Gümüş Zincir",   en: "Silver Chain" } },
    { id: "pendant", name: { tr: "Atom Kolye",     en: "Atom Pendant" } },
    { id: "choker",  name: { tr: "Siyah Choker",   en: "Black Choker" } },
    { id: "tie",     name: { tr: "Lab Kravatı",    en: "Lab Tie" } },
    { id: "scarf",   name: { tr: "Atkı",           en: "Cozy Scarf" } }
  ],
  shirtColors: [
    { id: "sky",        name: { tr: "Gökyüzü",    en: "Sky Blue" },   hex: "#0284C7", shade: "#0369A1" },
    { id: "cobalt",     name: { tr: "Kobalt",     en: "Cobalt" },     hex: "#1D4ED8", shade: "#1E40AF" },
    { id: "white",      name: { tr: "Beyaz",      en: "White" },      hex: "#F8FAFC", shade: "#CBD5E1" },
    { id: "charcoal",   name: { tr: "Antrasit",   en: "Charcoal" },   hex: "#334155", shade: "#1E293B" },
    { id: "black",      name: { tr: "Siyah",      en: "Jet Black" },  hex: "#18181B", shade: "#09090B" },
    { id: "emerald",    name: { tr: "Zümrüt",     en: "Emerald" },    hex: "#059669", shade: "#047857" },
    { id: "sage",       name: { tr: "Adaçayı",    en: "Sage Green" }, hex: "#65A30D", shade: "#4D7C0F" },
    { id: "burgundy",   name: { tr: "Bordo",      en: "Burgundy" },   hex: "#9F1239", shade: "#881337" },
    { id: "terracotta", name: { tr: "Kiremit",    en: "Terracotta" }, hex: "#C2410C", shade: "#9A3412" },
    { id: "amber",      name: { tr: "Hardal",     en: "Mustard" },    hex: "#D97706", shade: "#B45309" },
    { id: "lavender",   name: { tr: "Lavanta",    en: "Lavender" },   hex: "#7C3AED", shade: "#6D28D9" },
    { id: "dusty_pink", name: { tr: "Gül Pembesi",en: "Dusty Pink" }, hex: "#DB2777", shade: "#BE185D" }
  ],
  pantsColors: [
    { id: "navy",     name: { tr: "Lacivert",   en: "Navy" },       hex: "#1E293B", shade: "#0F172A" },
    { id: "denim",    name: { tr: "Kot Mavi",   en: "Denim Blue" }, hex: "#2563EB", shade: "#1D4ED8" },
    { id: "slate",    name: { tr: "Koyu Gri",   en: "Slate" },      hex: "#334155", shade: "#1E293B" },
    { id: "black",    name: { tr: "Siyah",      en: "Black" },      hex: "#111827", shade: "#030712" },
    { id: "khaki",    name: { tr: "Haki",       en: "Khaki" },      hex: "#78716C", shade: "#57534E" },
    { id: "olive",    name: { tr: "Asker Yeşil",en: "Olive Cargo"}, hex: "#3F6212", shade: "#365314" },
    { id: "cream",    name: { tr: "Krem",       en: "Cream" },      hex: "#E7E5E4", shade: "#A8A29E" },
    { id: "burgundy", name: { tr: "Bordo",      en: "Burgundy" },   hex: "#881337", shade: "#4C0519" }
  ],
  shoeColors: [
    { id: "dark",    name: { tr: "Siyah Bot",  en: "Black" },        hex: "#111827", sole: "#475569" },
    { id: "white",   name: { tr: "Beyaz Spor", en: "White" },        hex: "#F8FAFC", sole: "#94A3B8" },
    { id: "blue",    name: { tr: "Lacivert",   en: "Navy" },         hex: "#1D4ED8", sole: "#E2E8F0" },
    { id: "brown",   name: { tr: "Kahve",      en: "Brown" },        hex: "#78350F", sole: "#D6D3D1" },
    { id: "crimson", name: { tr: "Kırmızı",    en: "Crimson" },      hex: "#DC2626", sole: "#F8FAFC" },
    { id: "forest",  name: { tr: "Yeşil",      en: "Forest Green" }, hex: "#15803D", sole: "#E2E8F0" },
    { id: "beige",   name: { tr: "Bej",        en: "Beige" },        hex: "#D6C7B2", sole: "#78716C" },
    { id: "lilac",   name: { tr: "Lila",       en: "Lilac" },        hex: "#8B5CF6", sole: "#F8FAFC" }
  ]
};

// 8. Shop Items (Layered on Enhanced Human 240x290 Avatar)
const SHOP_ITEMS = [
  {
    id: "basic_tshirt",
    name: { tr: "Temel Tişört", en: "Basic T-shirt" },
    price: 0,
    category: { tr: "Üst", en: "Shirt" },
    slot: "shirt",
    showInShop: false,
    description: { tr: "Hoş geldin hediyesi mavi tişört.", en: "Comfy sky-blue starter shirt." },
    layerSvg: `
      <g class="item-basic-tshirt">
        <path d="M77 154 L96 146 L144 146 L163 154 L176 184 L158 192 L152 174 L152 232 L88 232 L88 174 L82 192 L64 184 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M104 146 Q120 158 136 146" fill="none" stroke="#0369A1" stroke-width="2.8" stroke-linecap="round"/>
      </g>`
  },
  {
    id: "lab_coat",
    name: { tr: "Laboratuvar Önlüğü", en: "Lab coat" },
    price: 10,
    category: { tr: "Önlük", en: "Coat" },
    slot: "coat",
    showInShop: true,
    description: { tr: "Cep kalemli klasik beyaz kimyager önlüğü.", en: "Crisp white chemist coat with a pocket pen." },
    layerSvg: `
      <g class="item-lab-coat">
        <path d="M75 152 L96 145 L108 178 L108 248 L78 248 L78 182 L64 212 L49 205 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M165 152 L144 145 L132 178 L132 248 L162 248 L162 182 L176 212 L191 205 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="96,145 108,178 96,184 87,160" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
        <polygon points="144,145 132,178 144,184 153,160" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2"/>
        <rect x="140" y="194" width="16" height="18" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
        <line x1="145" y1="188" x2="145" y2="196" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
        <line x1="151" y1="189" x2="151" y2="196" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      </g>`
  },
  {
    id: "safety_goggles",
    name: { tr: "Koruyucu Gözlük", en: "Safety goggles" },
    price: 30,
    category: { tr: "Gözlük", en: "Eyewear" },
    slot: "eyewear",
    showInShop: true,
    description: { tr: "Kırmızı tehlike uyarılarında otomatik takılır!", en: "Auto-worn during red danger alerts!" },
    layerSvg: `
      <g class="item-safety-goggles">
        <rect x="78" y="88" width="84" height="7" rx="3" fill="#1E293B"/>
        <rect x="83" y="80" width="34" height="23" rx="8" fill="rgba(125, 211, 252, 0.42)" stroke="#0284C7" stroke-width="3"/>
        <rect x="123" y="80" width="34" height="23" rx="8" fill="rgba(125, 211, 252, 0.42)" stroke="#0284C7" stroke-width="3"/>
        <path d="M117 91 Q120 88 123 91" fill="none" stroke="#0284C7" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="89" y1="85" x2="96" y2="97" stroke="rgba(255,255,255,0.75)" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="129" y1="85" x2="136" y2="97" stroke="rgba(255,255,255,0.75)" stroke-width="2.4" stroke-linecap="round"/>
      </g>`
  },
  {
    id: "lab_gloves",
    name: { tr: "Laboratuvar Eldiveni", en: "Lab gloves" },
    price: 40,
    category: { tr: "Eldiven", en: "Gloves" },
    slot: "gloves",
    showInShop: true,
    description: { tr: "Güvenli çalışma için nitril mavi eldiven.", en: "Protective cyan nitrile lab gloves." },
    layerSvg: `
      <g class="item-lab-gloves">
        <path d="M47 200 L64 206 L61 216 L45 210 Z" fill="#06B6D4" stroke="#0E7490" stroke-width="2"/>
        <circle cx="53" cy="216" r="11" fill="#22D3EE" stroke="#0E7490" stroke-width="2.4"/>
        <path d="M193 200 L176 206 L179 216 L195 210 Z" fill="#06B6D4" stroke="#0E7490" stroke-width="2"/>
        <circle cx="187" cy="216" r="11" fill="#22D3EE" stroke="#0E7490" stroke-width="2.4"/>
      </g>`
  },
  {
    id: "test_tube",
    name: { tr: "Deney Tüpü ve Tutucu", en: "Test tube holder / test tube" },
    price: 60,
    category: { tr: "Ekipman", en: "Gear" },
    slot: "left_hand",
    showInShop: true,
    description: { tr: "Pembe indikatörlü cam deney tüpü.", en: "Clamp & glass test tube with pink indicator." },
    layerSvg: `
      <g class="item-test-tube" transform="translate(36, 174) rotate(-14 18 40)">
        <rect x="14" y="32" width="22" height="5" rx="2" fill="#B45309"/>
        <rect x="9" y="4" width="12" height="50" rx="6" fill="rgba(241,245,249,0.82)" stroke="#475569" stroke-width="2.2"/>
        <path d="M11 26 L19 26 L19 48 A4 4 0 0 1 11 48 Z" fill="#EC4899"/>
        <rect x="7" y="2" width="16" height="4" rx="2" fill="#64748B"/>
        <circle cx="15" cy="21" r="2" fill="#F472B6"/>
      </g>`
  },
  {
    id: "periodic_tshirt",
    name: { tr: "Periyodik Tablo Tişörtü", en: "Periodic table T-shirt" },
    price: 80,
    category: { tr: "Üst", en: "Shirt" },
    slot: "shirt",
    showInShop: true,
    description: { tr: "Renkli element kutucuklu lacivert tişört.", en: "Dark navy tee printed with element tiles." },
    layerSvg: `
      <g class="item-periodic-tshirt">
        <path d="M77 154 L96 146 L144 146 L163 154 L176 184 L158 192 L152 174 L152 232 L88 232 L88 174 L82 192 L64 184 Z" fill="#1E293B" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="103" y="168" width="15" height="15" rx="2.5" fill="#EF4444"/>
        <text x="110.5" y="179" font-size="9" font-weight="800" fill="#FFF" text-anchor="middle">H</text>
        <rect x="121" y="168" width="15" height="15" rx="2.5" fill="#22C55E"/>
        <text x="128.5" y="179" font-size="8.5" font-weight="800" fill="#FFF" text-anchor="middle">Li</text>
        <rect x="103" y="186" width="15" height="15" rx="2.5" fill="#F59E0B"/>
        <text x="110.5" y="197" font-size="8.5" font-weight="800" fill="#FFF" text-anchor="middle">Na</text>
        <rect x="121" y="186" width="15" height="15" rx="2.5" fill="#8B5CF6"/>
        <text x="128.5" y="197" font-size="8.5" font-weight="800" fill="#FFF" text-anchor="middle">K</text>
      </g>`
  },
  {
    id: "erlenmeyer_flask",
    name: { tr: "Erlenmayer (Elde)", en: "Erlenmeyer flask (held in hand)" },
    price: 100,
    category: { tr: "Ekipman", en: "Gear" },
    slot: "right_hand",
    showInShop: true,
    description: { tr: "Zümrüt yeşili pH 7 çözeltili cam erlenmayer.", en: "Conical glass flask with green pH 7 solution." },
    layerSvg: `
      <g class="item-flask" transform="translate(172, 174)">
        <path d="M16 6 L26 6 L26 20 L40 48 Q42 53 36 53 L6 53 Q0 53 2 48 L16 20 Z" fill="rgba(241,245,249,0.86)" stroke="#334155" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M10 34 L32 34 L38 47 Q39 50 35 50 L7 50 Q3 50 4 47 Z" fill="#22C55E"/>
        <rect x="14" y="3" width="14" height="4" rx="2" fill="#475569"/>
        <circle cx="21" cy="28" r="2.2" fill="#4ADE80"/>
      </g>`
  },
  {
    id: "scientist_hair",
    name: { tr: "Çılgın Bilim İnsanı Saçı (Einstein)", en: "Scientist hair (wild Einstein style)" },
    price: 120,
    category: { tr: "Saç", en: "Hair" },
    slot: "hair_special",
    showInShop: true,
    description: { tr: "Efsanevi kabarık beyaz dahi saçı!", en: "Iconic wild cloud of genius silver-white hair!" },
    layerSvg: `
      <g class="item-scientist-hair">
        <path d="M78 96 C50 98 44 72 60 58 C48 40 70 24 90 36 C102 20 138 20 150 36 C170 24 192 40 180 58 C196 72 190 98 162 96 C162 72 152 54 120 54 C88 54 78 72 78 96 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.5" stroke-linejoin="round"/>
      </g>`
  },
  {
    id: "bubbling_beaker",
    name: { tr: "Fokurdayan İksirli Beher", en: "Beaker with bubbling potion" },
    price: 150,
    category: { tr: "Ekipman", en: "Gear" },
    slot: "right_hand",
    showInShop: true,
    description: { tr: "Köpüren mor iksir dolu cam beher.", en: "Wide lab beaker fizzing with violet potion." },
    layerSvg: `
      <g class="item-beaker" transform="translate(172, 172)">
        <path d="M5 14 L37 14 L35 52 Q35 56 31 56 L11 56 Q7 56 7 52 Z" fill="rgba(248,250,252,0.88)" stroke="#334155" stroke-width="2.4"/>
        <path d="M8 29 Q15 26 21 29 T34 29 L33 51 Q33 53 30 53 L12 53 Q9 53 9 51 Z" fill="#9333EA"/>
        <circle cx="17" cy="19" r="3" fill="#C084FC"/>
        <circle cx="26" cy="10" r="3.8" fill="#A855F7"/>
        <circle cx="19" cy="4" r="2.4" fill="#E879F9"/>
      </g>`
  },
  {
    id: "microscope_backpack",
    name: { tr: "Mikroskop Sırt Çantası", en: "Microscope backpack" },
    price: 200,
    category: { tr: "Çanta", en: "Back" },
    slot: "back",
    showInShop: true,
    description: { tr: "Altın mikroskoplu saha araştırma çantası.", en: "Field-research pack with brass microscope." },
    layerSvg: `
      <g class="item-microscope-backpack">
        <rect x="64" y="132" width="112" height="84" rx="18" fill="#0F766E" stroke="#115E59" stroke-width="3"/>
        <g transform="translate(56, 98) rotate(-18 20 25)">
          <rect x="14" y="6" width="10" height="26" rx="3" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>
          <rect x="12" y="2" width="14" height="6" rx="2" fill="#1E293B"/>
          <path d="M22 18 Q34 24 28 38" fill="none" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
        </g>
        <rect x="85" y="148" width="9" height="48" rx="4" fill="#134E4A"/>
        <rect x="146" y="148" width="9" height="48" rx="4" fill="#134E4A"/>
      </g>`
  },
  {
    id: "golden_lab_coat",
    name: { tr: "Altın Laboratuvar Önlüğü", en: "Golden lab coat" },
    price: 500,
    category: { tr: "Önlük", en: "Coat" },
    slot: "coat",
    showInShop: true,
    description: { tr: "Usta Kimyagerler için parıldayan efsanevi altın önlük!", en: "Legendary shimmering gold coat for Master Chemists!" },
    layerSvg: `
      <g class="item-golden-coat">
        <defs>
          <linearGradient id="goldCoatGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="50%" stop-color="#FACC15"/>
            <stop offset="100%" stop-color="#CA8A04"/>
          </linearGradient>
        </defs>
        <path d="M75 152 L96 145 L108 178 L108 248 L78 248 L78 182 L64 212 L49 205 Z" fill="url(#goldCoatGrad)" stroke="#A16207" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M165 152 L144 145 L132 178 L132 248 L162 248 L162 182 L176 212 L191 205 Z" fill="url(#goldCoatGrad)" stroke="#A16207" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="96,145 108,178 96,184 87,160" fill="#FDE047" stroke="#A16207" stroke-width="2"/>
        <polygon points="144,145 132,178 144,184 153,160" fill="#FDE047" stroke="#A16207" stroke-width="2"/>
        <text x="148" y="204" font-size="14" text-anchor="middle">⭐</text>
      </g>`
  },
  // ---- Lab Pets (slot: "pet") ----
  {
    id: "pet_atom_buddy",
    name: { tr: "Atom Dostu (Evcil)", en: "Atom Buddy (Pet)" },
    price: 140,
    category: { tr: "Evcil Dost", en: "Lab Pet" },
    slot: "pet",
    showInShop: true,
    description: { tr: "Yanında süzülen gülümseyen yörüngeli atom arkadaş!", en: "Cute glowing orbital atom buddy hovering beside you!" },
    layerSvg: `
      <g class="item-pet-atom" transform="translate(174, 24)">
        <ellipse cx="28" cy="28" rx="24" ry="10" fill="none" stroke="#38BDF8" stroke-width="2.2" transform="rotate(35 28 28)"/>
        <ellipse cx="28" cy="28" rx="24" ry="10" fill="none" stroke="#A855F7" stroke-width="2.2" transform="rotate(-35 28 28)"/>
        <circle cx="28" cy="28" r="11" fill="#0EA5E9" stroke="#0369A1" stroke-width="2"/>
        <circle cx="24.5" cy="26" r="1.6" fill="#FFFFFF"/>
        <circle cx="31.5" cy="26" r="1.6" fill="#FFFFFF"/>
        <path d="M24 31 Q28 34 32 31" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="48" cy="18" r="3" fill="#FACC15"/>
        <circle cx="8" cy="36" r="2.8" fill="#34D399"/>
      </g>`
  },
  {
    id: "pet_lab_owl",
    name: { tr: "Lab Baykuşu (Evcil)", en: "Lab Owl (Pet)" },
    price: 180,
    category: { tr: "Evcil Dost", en: "Lab Pet" },
    slot: "pet",
    showInShop: true,
    description: { tr: "Koruyucu gözlüklü bilge laboratuvar baykuşu!", en: "Wise little lab owl wearing tiny safety goggles!" },
    layerSvg: `
      <g class="item-pet-owl" transform="translate(16, 212)">
        <ellipse cx="26" cy="34" rx="18" ry="21" fill="#92400E" stroke="#78350F" stroke-width="2"/>
        <ellipse cx="26" cy="39" rx="12" ry="13" fill="#FEF3C7"/>
        <polygon points="12,18 16,10 21,18" fill="#92400E"/>
        <polygon points="40,18 36,10 31,18" fill="#92400E"/>
        <circle cx="19" cy="25" r="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.2"/>
        <circle cx="33" cy="25" r="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.2"/>
        <line x1="25" y1="25" x2="27" y2="25" stroke="#0284C7" stroke-width="2.2"/>
        <circle cx="19" cy="25" r="2.5" fill="#0F172A"/>
        <circle cx="33" cy="25" r="2.5" fill="#0F172A"/>
        <polygon points="23,30 29,30 26,35" fill="#F59E0B"/>
        <path d="M18 54 L22 54 M30 54 L34 54" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      </g>`
  },
  // ---- Custom Lab Backgrounds (slot: "background") ----
  {
    id: "bg_school_lab",
    name: { tr: "Okul Laboratuvarı (Arka Plan)", en: "School Lab (Background)" },
    price: 90,
    category: { tr: "Arka Plan", en: "Background" },
    slot: "background",
    showInShop: true,
    description: { tr: "pH formüllü yeşil kara tahta ve deney tüplü raf!", en: "Classroom chalkboard with pH formula and lab shelf!" },
    layerSvg: `
      <g class="item-bg-school">
        <rect x="4" y="4" width="232" height="272" rx="22" fill="#E2E8F0"/>
        <rect x="16" y="16" width="208" height="122" rx="10" fill="#14532D" stroke="#92400E" stroke-width="5"/>
        <text x="28" y="42" font-size="11" font-weight="800" fill="#DCFCE7" opacity="0.85">pH = -log[H⁺]</text>
        <text x="162" y="42" font-size="10" font-weight="700" fill="#BBF7D0" opacity="0.75">H₂O · NaCl</text>
        <rect x="14" y="138" width="212" height="8" rx="3" fill="#B45309"/>
        <rect x="4" y="218" width="232" height="58" rx="14" fill="#CBD5E1"/>
        <rect x="20" y="196" width="22" height="24" rx="4" fill="#38BDF8" opacity="0.7"/>
        <rect x="196" y="192" width="24" height="28" rx="4" fill="#A855F7" opacity="0.7"/>
      </g>`
  },
  {
    id: "bg_space_station",
    name: { tr: "Uzay İstasyonu (Arka Plan)", en: "Space Station (Background)" },
    price: 220,
    category: { tr: "Arka Plan", en: "Background" },
    slot: "background",
    showInShop: true,
    description: { tr: "Yıldızlar ve Dünya manzaralı uzay araştırma üssü!", en: "Orbital research station overlooking stars & Earth!" },
    layerSvg: `
      <g class="item-bg-space">
        <rect x="4" y="4" width="232" height="272" rx="22" fill="#0F172A"/>
        <circle cx="120" cy="116" r="96" fill="#020617" stroke="#334155" stroke-width="8"/>
        <circle cx="52" cy="60" r="2" fill="#FFFFFF"/><circle cx="186" cy="52" r="2.2" fill="#FEF08A"/>
        <circle cx="72" cy="40" r="1.5" fill="#BAE6FD"/><circle cx="195" cy="96" r="1.8" fill="#FFFFFF"/>
        <circle cx="44" cy="110" r="1.5" fill="#FFFFFF"/><circle cx="164" cy="40" r="1.4" fill="#FFFFFF"/>
        <path d="M36 168 Q120 128 204 168 A92 92 0 0 1 36 168 Z" fill="#0284C7" opacity="0.75"/>
        <path d="M54 164 Q90 146 130 156 Q165 148 188 164" fill="none" stroke="#4ADE80" stroke-width="6" opacity="0.6" stroke-linecap="round"/>
        <rect x="4" y="226" width="232" height="50" rx="14" fill="#1E293B"/>
      </g>`
  },
  {
    id: "bg_alchemy_room",
    name: { tr: "Simya Odası (Arka Plan)", en: "Alchemy Chamber (Background)" },
    price: 260,
    category: { tr: "Arka Plan", en: "Background" },
    slot: "background",
    showInShop: true,
    description: { tr: "Parıldayan iksir raflı gizemli kimya ve simya odası!", en: "Mystical stone chamber with glowing potion shelves!" },
    layerSvg: `
      <g class="item-bg-alchemy">
        <rect x="4" y="4" width="232" height="272" rx="22" fill="#2E1065"/>
        <path d="M24 270 L24 102 A96 86 0 0 1 216 102 L216 270 Z" fill="#4C1D95" stroke="#A855F7" stroke-width="3"/>
        <rect x="28" y="162" width="184" height="6" rx="2" fill="#78350F"/>
        <circle cx="44" cy="152" r="9" fill="#EF4444" opacity="0.85"/>
        <circle cx="196" cy="152" r="9" fill="#22C55E" opacity="0.85"/>
        <text x="36" y="64" font-size="16" opacity="0.75">✨</text>
        <text x="188" y="64" font-size="16" opacity="0.75">🌙</text>
      </g>`
  }
];

// ============================================================================
// 8B. Daily Quests Pool (3 Rotate Every Calendar Day)
// ============================================================================
const DAILY_QUEST_POOL = [
  { id: "q_scan_neutral", metric: "neutralScans",  target: 1, reward: 40, icon: "⚖️", title: { tr: "1 Nötr madde tara (pH 6.5–7.5)", en: "Scan 1 Neutral sample (pH 6.5–7.5)" } },
  { id: "q_scan_acid",    metric: "acidScans",     target: 1, reward: 40, icon: "🍋", title: { tr: "1 Asidik madde tara",            en: "Scan 1 Acidic sample" } },
  { id: "q_scan_base",    metric: "baseScans",     target: 1, reward: 40, icon: "🧼", title: { tr: "1 Bazik madde tara",             en: "Scan 1 Basic sample" } },
  { id: "q_read_lesson",  metric: "lessonsRead",   target: 1, reward: 30, icon: "📚", title: { tr: "1 Kimya konusu oku",             en: "Read 1 Chemistry topic" } },
  { id: "q_solve_quiz",   metric: "quizzesSolved", target: 1, reward: 45, icon: "🧠", title: { tr: "1 Kimya quizi doğru çöz",        en: "Answer 1 Chemistry quiz correctly" } },
  { id: "q_view_element", metric: "elementsViewed", target: 2, reward: 30, icon: "⚛️", title: { tr: "Periyodik Tablo'da 2 element incele", en: "Inspect 2 elements in Periodic Table" } },
  { id: "q_two_scans",    metric: "totalScans",    target: 2, reward: 50, icon: "🔬", title: { tr: "Bugün 2 geçerli tarama yap",     en: "Complete 2 valid scans today" } }
];

// ============================================================================
// 8C. Built-in 9th-Grade Turkish Chemistry Mini Quiz
// ============================================================================
const CHEMISTRY_QUIZ = [
  {
    id: "qz1",
    question: { tr: "Mavi turnusol kağıdını kırmızıya çeviren ve sulu çözeltisine H⁺ iyonu veren madde hangisidir?", en: "Which substance turns blue litmus red and releases H⁺ ions in water?" },
    options: [
      { tr: "Asit", en: "Acid" },
      { tr: "Baz", en: "Base" },
      { tr: "Soygaz", en: "Noble Gas" }
    ],
    correctIndex: 0
  },
  {
    id: "qz2",
    question: { tr: "pH ölçeğinde 7 değeri neyi ifade eder?", en: "What does pH 7 represent on the pH scale?" },
    options: [
      { tr: "Kuvvetli asit", en: "Strong acid" },
      { tr: "Nötr ortam", en: "Neutral solution" },
      { tr: "Kuvvetli baz", en: "Strong base" }
    ],
    correctIndex: 1
  },
  {
    id: "qz3",
    question: { tr: "HCl + NaOH → NaCl + H₂O tepkimesine ne ad verilir?", en: "What is the reaction HCl + NaOH → NaCl + H₂O called?" },
    options: [
      { tr: "Yanma tepkimesi", en: "Combustion" },
      { tr: "Nötralleşme tepkimesi", en: "Neutralization" },
      { tr: "Süblimleşme", en: "Sublimation" }
    ],
    correctIndex: 1
  },
  {
    id: "qz4",
    question: { tr: "Atom numarası neye eşittir?", en: "What is the atomic number equal to?" },
    options: [
      { tr: "Nötron sayısına", en: "Number of neutrons" },
      { tr: "Proton sayısına", en: "Number of protons" },
      { tr: "Kütle numarasına", en: "Mass number" }
    ],
    correctIndex: 1
  },
  {
    id: "qz5",
    question: { tr: "Metal ile ametal arasında elektron alışverişiyle oluşan güçlü bağ hangisidir?", en: "Which strong bond forms by electron transfer between a metal and nonmetal?" },
    options: [
      { tr: "İyonik bağ", en: "Ionic bond" },
      { tr: "Apolar kovalent bağ", en: "Nonpolar covalent bond" },
      { tr: "Hidrojen bağı", en: "Hydrogen bond" }
    ],
    correctIndex: 0
  },
  {
    id: "qz6",
    question: { tr: "Bilinmeyen bir kimyasalın asit mi baz mı olduğunu anlamak için hangisi KESİNLİKLE yapılmamalıdır?", en: "What must you NEVER do to test an unknown chemical?" },
    options: [
      { tr: "pH kağıdı kullanmak", en: "Use pH indicator paper" },
      { tr: "Tadına bakmak veya koklamak", en: "Taste or smell it" },
      { tr: "Gözlük ve eldiven takmak", en: "Wear goggles and gloves" }
    ],
    correctIndex: 1
  },
  {
    id: "qz7",
    question: { tr: "Proton sayıları aynı, nötron sayıları farklı olan atomlara ne ad verilir?", en: "What are atoms with the same proton number but different neutron numbers called?" },
    options: [
      { tr: "İzotop", en: "Isotope" },
      { tr: "İzoton", en: "Isotone" },
      { tr: "İzobar", en: "Isobar" }
    ],
    correctIndex: 0
  },
  {
    id: "qz8",
    question: { tr: "H₂O, NH₃ ve HF moleküllerinin kaynama noktasını yükselten en güçlü zayıf etkileşim hangisidir?", en: "Which strongest intermolecular force raises the boiling point of H₂O, NH₃, and HF?" },
    options: [
      { tr: "London kuvvetleri", en: "London dispersion forces" },
      { tr: "Hidrojen bağı", en: "Hydrogen bond" },
      { tr: "Metalik bağ", en: "Metallic bond" }
    ],
    correctIndex: 1
  },
  {
    id: "qz9",
    question: { tr: "Aşağıdaki yaygın bileşik eşleştirmelerinden hangisi DOĞRUDUR?", en: "Which common compound name matches its formula?" },
    options: [
      { tr: "NaOH → Kezzap", en: "NaOH → Nitric acid" },
      { tr: "H₂SO₄ → Zaç yağı", en: "H₂SO₄ → Sulfuric acid (Zaç yağı)" },
      { tr: "CaCO₃ → Yemek tuzu", en: "CaCO₃ → Table salt" }
    ],
    correctIndex: 1
  },
  {
    id: "qz10",
    question: { tr: "Saf bir maddenin erime ve kaynama anında (hal değiştirirken) sıcaklığı nasıl değişir?", en: "What happens to a pure substance's temperature during melting or boiling?" },
    options: [
      { tr: "Sürekli artar", en: "Continuously increases" },
      { tr: "Sabit kalır", en: "Stays constant" },
      { tr: "Hızla düşer", en: "Drops rapidly" }
    ],
    correctIndex: 1
  },
  {
    id: "qz11",
    question: { tr: "Güneş, yıldızlar, şimşek ve aurora (kutup ışıkları) maddenin hangi haline örnektir?", en: "The Sun, stars, lightning, and auroras are examples of which state of matter?" },
    options: [
      { tr: "Sıvı", en: "Liquid" },
      { tr: "Gaz", en: "Gas" },
      { tr: "Plazma", en: "Plasma" }
    ],
    correctIndex: 2
  },
  {
    id: "qz12",
    question: { tr: "Periyodik tabloda 1A grubunda bulunmasına rağmen metal OLMAYAN element hangisidir?", en: "Which element is in Group 1A of the periodic table yet is NOT a metal?" },
    options: [
      { tr: "Hidrojen (H)", en: "Hydrogen (H)" },
      { tr: "Lityum (Li)", en: "Lithium (Li)" },
      { tr: "Sodyum (Na)", en: "Sodium (Na)" }
    ],
    correctIndex: 0
  }
];

// ============================================================================
// 8D. Unlockable Badges & Achievements Showcase
// ============================================================================
const ACHIEVEMENT_BADGES = [
  { id: "first_scan",      icon: "🔬", name: { tr: "İlk Tarama",            en: "First Scan" },         desc: { tr: "İlk geçerli pH taramanı tamamla",           en: "Complete your first valid pH scan" } },
  { id: "streak_7",        icon: "🔥", name: { tr: "7 Günlük Seri",         en: "7-Day Streak" },       desc: { tr: "Uygulamayı art arda 7 gün aç",              en: "Open the app 7 consecutive days" } },
  { id: "safety_champ",    icon: "🛡️", name: { tr: "Güvenlik Şampiyonu",    en: "Safety Champion" },    desc: { tr: "Güvenlik kurallarını oku veya rozet al",     en: "Read Safety Rules or claim Safety Badge" } },
  { id: "chem_master_9",   icon: "🎓", name: { tr: "9. Sınıf Kimya Ustası", en: "9th Grade Chem Master" }, desc: { tr: "En az 3 konu oku ve 1 quiz doğru çöz",    en: "Read 3 chemistry topics & pass 1 quiz" } },
  { id: "element_explorer",icon: "⚛️", name: { tr: "Element Kaşifi",        en: "Element Explorer" },   desc: { tr: "Periyodik Tablo'da 5 farklı element incele", en: "Inspect 5 elements in Periodic Table" } },
  { id: "quest_hero",      icon: "🎯", name: { tr: "Görev Kahramanı",       en: "Quest Hero" },         desc: { tr: "3 Günlük Görev tamamla",                    en: "Complete 3 Daily Quests" } }
];


// ============================================================================
// 9. Interactive Periodic Table (All 118 Elements)
// ============================================================================
const ELEMENT_TYPES = {
  "nonmetal": {
    "name": {
      "tr": "Ametal",
      "en": "Nonmetal"
    },
    "bg": "#DCFCE7",
    "border": "#16A34A",
    "text": "#14532D"
  },
  "noble": {
    "name": {
      "tr": "Soygaz",
      "en": "Noble Gas"
    },
    "bg": "#E0E7FF",
    "border": "#4F46E5",
    "text": "#1E1B4B"
  },
  "alkali": {
    "name": {
      "tr": "Alkali Metal",
      "en": "Alkali Metal"
    },
    "bg": "#FEE2E2",
    "border": "#DC2626",
    "text": "#7F1D1D"
  },
  "alkaline": {
    "name": {
      "tr": "Toprak Alkali Metal",
      "en": "Alkaline Earth"
    },
    "bg": "#FFEDD5",
    "border": "#EA580C",
    "text": "#7C2D12"
  },
  "metalloid": {
    "name": {
      "tr": "Yarı Metal",
      "en": "Metalloid"
    },
    "bg": "#CCFBF1",
    "border": "#0D9488",
    "text": "#134E4A"
  },
  "halogen": {
    "name": {
      "tr": "Halojen",
      "en": "Halogen"
    },
    "bg": "#FEF9C3",
    "border": "#CA8A04",
    "text": "#713F12"
  },
  "transition": {
    "name": {
      "tr": "Geçiş Metali",
      "en": "Transition Metal"
    },
    "bg": "#DBEAFE",
    "border": "#2563EB",
    "text": "#1E3A8A"
  },
  "post": {
    "name": {
      "tr": "Diğer Metal",
      "en": "Post-Transition"
    },
    "bg": "#E0F2FE",
    "border": "#0284C7",
    "text": "#0C4A6E"
  },
  "lanthanide": {
    "name": {
      "tr": "Lantanit",
      "en": "Lanthanide"
    },
    "bg": "#FCE7F3",
    "border": "#DB2777",
    "text": "#831843"
  },
  "actinide": {
    "name": {
      "tr": "Aktinit",
      "en": "Actinide"
    },
    "bg": "#F3E8FF",
    "border": "#9333EA",
    "text": "#581C87"
  }
};

const PERIODIC_ELEMENTS = [{"z": 1, "symbol": "H", "name": {"tr": "Hidrojen", "en": "Hydrogen"}, "type": "nonmetal", "row": 1, "col": 1, "colorName": {"tr": "Renksiz gaz", "en": "Colorless gas"}, "colorHex": "#E0F2FE", "caution": {"tr": "Çok yanıcı ve patlayıcı gazdır; kıvılcım ve ateşten kesinlikle uzak tutulmalıdır.", "en": "Extremely flammable and explosive gas; keep far away from sparks and open flames."}}, {"z": 2, "symbol": "He", "name": {"tr": "Helyum", "en": "Helium"}, "type": "noble", "row": 1, "col": 18, "colorName": {"tr": "Renksiz gaz", "en": "Colorless gas"}, "colorHex": "#E0E7FF", "caution": {"tr": "Tepkimeye girmeyen zararsız bir gazdır, ancak doğrudan solumak oksijensizliğe yol açabilir.", "en": "Inert and non-toxic, but inhaling directly from balloons or tanks can displace oxygen."}}, {"z": 3, "symbol": "Li", "name": {"tr": "Lityum", "en": "Lithium"}, "type": "alkali", "row": 2, "col": 1, "colorName": {"tr": "Gümüşi gri metal", "en": "Silvery-gray metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Su ve nemle şiddetli tepkimeye girip yanıcı hidrojen gazı çıkarır; yağ içinde saklanır.", "en": "Reacts vigorously with water to release flammable hydrogen gas; store under oil."}}, {"z": 4, "symbol": "Be", "name": {"tr": "Berilyum", "en": "Beryllium"}, "type": "alkaline", "row": 2, "col": 2, "colorName": {"tr": "Çelik grisi metal", "en": "Steel-gray metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Tozu ve bileşikleri zehirlidir; solunmamalı ve çıplak elle tutulmamalıdır.", "en": "Dust and compounds are toxic; never inhale or handle without protection."}}, {"z": 5, "symbol": "B", "name": {"tr": "Bor", "en": "Boron"}, "type": "metalloid", "row": 2, "col": 13, "colorName": {"tr": "Siyah-kahverengi katı", "en": "Black-brown solid"}, "colorHex": "#44403C", "caution": {"tr": "Saf hali düşük toksisitelidir ancak bor tozu göz ve solunum yollarını tahriş edebilir.", "en": "Low toxicity in bulk, but boron dust can irritate eyes and airways."}}, {"z": 6, "symbol": "C", "name": {"tr": "Karbon", "en": "Carbon"}, "type": "nonmetal", "row": 2, "col": 14, "colorName": {"tr": "Siyah (grafit) / Şeffaf (elmas)", "en": "Black (graphite) / Clear (diamond)"}, "colorHex": "#1E293B", "caution": {"tr": "Grafit ve elmas güvenlidir; ancak karbon tozu solunmamalı, kömür dumanı (CO) zehirlidir.", "en": "Graphite and diamond are safe, but avoid inhaling carbon dust or CO fumes."}}, {"z": 7, "symbol": "N", "name": {"tr": "Azot", "en": "Nitrogen"}, "type": "nonmetal", "row": 2, "col": 15, "colorName": {"tr": "Renksiz gaz", "en": "Colorless gas"}, "colorHex": "#F1F5F9", "caution": {"tr": "Havanın %78'idir. Sıvı azot (-196 °C) ciddi soğuk yanıklarına neden olur.", "en": "Makes up 78% of air. Liquid nitrogen (-196 °C) causes severe frostbite."}}, {"z": 8, "symbol": "O", "name": {"tr": "Oksijen", "en": "Oxygen"}, "type": "nonmetal", "row": 2, "col": 16, "colorName": {"tr": "Renksiz gaz (sıvısı açık mavi)", "en": "Colorless gas (pale blue liquid)"}, "colorHex": "#BAE6FD", "caution": {"tr": "Yakıcı bir gazdır; saf oksijen ortamında maddeler çok hızlı ve şiddetli yanar.", "en": "Strong oxidizer; materials burn rapidly and intensely in pure oxygen."}}, {"z": 9, "symbol": "F", "name": {"tr": "Flor", "en": "Fluorine"}, "type": "halogen", "row": 2, "col": 17, "colorName": {"tr": "Soluk sarı gaz", "en": "Pale yellow gas"}, "colorHex": "#FEF08A", "caution": {"tr": "Aşırı zehirli ve çok aşındırıcıdır; neredeyse her maddeyle şiddetle tepkimeye girer.", "en": "Extremely toxic and corrosive gas; reacts violently with almost all substances."}}, {"z": 10, "symbol": "Ne", "name": {"tr": "Neon", "en": "Neon"}, "type": "noble", "row": 2, "col": 18, "colorName": {"tr": "Renksiz gaz (elektrikte turuncu-kırmızı)", "en": "Colorless gas (orange-red glow)"}, "colorHex": "#FB923C", "caution": {"tr": "Kimyasal olarak tepkimeye girmez; yüksek basınçlı tüpler dikkatle taşınmalıdır.", "en": "Chemically inert; handle pressurized cylinders carefully."}}, {"z": 11, "symbol": "Na", "name": {"tr": "Sodyum", "en": "Sodium"}, "type": "alkali", "row": 3, "col": 1, "colorName": {"tr": "Gümüşi beyaz yumuşak metal", "en": "Silvery-white soft metal"}, "colorHex": "#E2E8F0", "caution": {"tr": "Suyla temas ettiğinde patlayıcı şekilde tepkimeye girer ve alev alır! Asla suyla söndürmeyin.", "en": "Reacts explosively with water and catches fire! Never touch with wet hands."}}, {"z": 12, "symbol": "Mg", "name": {"tr": "Magnezyum", "en": "Magnesium"}, "type": "alkaline", "row": 3, "col": 2, "colorName": {"tr": "Parlak gümüşi metal", "en": "Shiny silvery metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Tutuştuğunda göz kamaştırıcı beyaz alevle yanar; yanan magnezyuma su dökülmez.", "en": "Burns with a blinding white flame; never use water on a magnesium fire."}}, {"z": 13, "symbol": "Al", "name": {"tr": "Alüminyum", "en": "Aluminum"}, "type": "post", "row": 3, "col": 13, "colorName": {"tr": "Gümüşi gri hafif metal", "en": "Silvery-gray light metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Günlük kullanımda güvenlidir; ancak ince alüminyum tozu yanıcıdır ve kuvvetli asit/bazlarla H₂ çıkarır.", "en": "Safe in solid form, but fine powder is flammable and reacts with strong acids/bases."}}, {"z": 14, "symbol": "Si", "name": {"tr": "Silisyum", "en": "Silicon"}, "type": "metalloid", "row": 3, "col": 14, "colorName": {"tr": "Koyu gri parlak katı", "en": "Dark gray lustrous solid"}, "colorHex": "#64748B", "caution": {"tr": "Katı silisyum zararsızdır; ince silika tozu uzun süre solunmamalıdır.", "en": "Solid silicon is safe; avoid inhaling fine silica dust."}}, {"z": 15, "symbol": "P", "name": {"tr": "Fosfor", "en": "Phosphorus"}, "type": "nonmetal", "row": 3, "col": 15, "colorName": {"tr": "Beyaz, kırmızı veya siyah katı", "en": "White, red, or black solid"}, "colorHex": "#DC2626", "caution": {"tr": "Beyaz fosfor çok zehirlidir ve havada kendiliğinden alev alır! Sadece su altında saklanır.", "en": "White phosphorus is highly toxic and ignites spontaneously in air!"}}, {"z": 16, "symbol": "S", "name": {"tr": "Kükürt", "en": "Sulfur"}, "type": "nonmetal", "row": 3, "col": 16, "colorName": {"tr": "Parlak limon sarısı katı", "en": "Bright lemon-yellow solid"}, "colorHex": "#FACC15", "caution": {"tr": "Yandığında boğucu ve asidik kükürt dioksit (SO₂) gazı çıkarır; solumayın.", "en": "Burning sulfur produces choking toxic SO₂ gas; avoid inhaling fumes."}}, {"z": 17, "symbol": "Cl", "name": {"tr": "Klor", "en": "Chlorine"}, "type": "halogen", "row": 3, "col": 17, "colorName": {"tr": "Sarı-yeşil keskin kokulu gaz", "en": "Yellow-green pungent gas"}, "colorHex": "#BEF264", "caution": {"tr": "Çok zehirli ve yakıcı gazdır! Çamaşır suyunu asla tuz ruhu/asitlerle karıştırmayın.", "en": "Toxic corrosive gas! Never mix bleach with acids or ammonia."}}, {"z": 18, "symbol": "Ar", "name": {"tr": "Argon", "en": "Argon"}, "type": "noble", "row": 3, "col": 18, "colorName": {"tr": "Renksiz gaz", "en": "Colorless gas"}, "colorHex": "#E0E7FF", "caution": {"tr": "Tepkimeye girmeyen güvenli bir gazdır; kapalı alanda birikirse boğucu olabilir.", "en": "Inert gas; can cause asphyxiation in unventilated confined spaces."}}, {"z": 19, "symbol": "K", "name": {"tr": "Potasyum", "en": "Potassium"}, "type": "alkali", "row": 4, "col": 1, "colorName": {"tr": "Gümüşi yumuşak metal", "en": "Silvery soft metal"}, "colorHex": "#E2E8F0", "caution": {"tr": "Suyla temas ettiği anda mor alev çıkararak patlar! Kesinlikle nemden uzak tutulmalıdır.", "en": "Ignites with a lilac flame and explodes on contact with water!"}}, {"z": 20, "symbol": "Ca", "name": {"tr": "Kalsiyum", "en": "Calcium"}, "type": "alkaline", "row": 4, "col": 2, "colorName": {"tr": "Mat gümüşi gri metal", "en": "Dull silvery-gray metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Metalik kalsiyum suyla tepkimeye girip hidrojen gazı ve bazik Ca(OH)₂ oluşturur.", "en": "Metallic calcium reacts with water to produce hydrogen gas and caustic hydroxide."}}, {"z": 21, "symbol": "Sc", "name": {"tr": "Skandiyum", "en": "Scandium"}, "type": "transition", "row": 4, "col": 3, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "İnce tozları yanıcı olabilir; standart laboratuvar eldiveniyle çalışılmalıdır.", "en": "Fine powders may be flammable; handle with standard lab gloves."}}, {"z": 22, "symbol": "Ti", "name": {"tr": "Titanyum", "en": "Titanium"}, "type": "transition", "row": 4, "col": 4, "colorName": {"tr": "Gümüşi gri parlak metal", "en": "Silvery-gray lustrous metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Biyouyumlu ve korozyona dayanıklıdır; ancak ince talaşları yüksek ısıda yanabilir.", "en": "Biocompatible and corrosion-resistant; fine shavings can burn at high heat."}}, {"z": 23, "symbol": "V", "name": {"tr": "Vanadyum", "en": "Vanadium"}, "type": "transition", "row": 4, "col": 5, "colorName": {"tr": "Gümüşi gri sert metal", "en": "Silvery-gray hard metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Vanadyum bileşikleri ve tozları tahriş edici ve zehirlidir; solunmamalıdır.", "en": "Vanadium dust and compounds are toxic; avoid inhalation."}}, {"z": 24, "symbol": "Cr", "name": {"tr": "Krom", "en": "Chromium"}, "type": "transition", "row": 4, "col": 6, "colorName": {"tr": "Parlak gümüşi metal", "en": "Shiny silvery metal"}, "colorHex": "#E2E8F0", "caution": {"tr": "Metalik krom güvenlidir ancak Cr(VI) bileşikleri çok zehirli ve kanserojendir.", "en": "Metallic chromium is stable, but Cr(VI) compounds are highly toxic."}}, {"z": 25, "symbol": "Mn", "name": {"tr": "Mangan", "en": "Manganese"}, "type": "transition", "row": 4, "col": 7, "colorName": {"tr": "Gümüşi gri kırılgan metal", "en": "Silvery-gray brittle metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Düşük miktarda gereklidir; ancak mangan tozu ve permanganat çözeltileri tahriş edicidir.", "en": "Avoid inhaling manganese dust; permanganate solutions stain and oxidize."}}, {"z": 26, "symbol": "Fe", "name": {"tr": "Demir", "en": "Iron"}, "type": "transition", "row": 4, "col": 8, "colorName": {"tr": "Parlak gri metal", "en": "Lustrous gray metal"}, "colorHex": "#64748B", "caution": {"tr": "Güvenli bir metaldir; ancak ince demir tozu havada yanabilir ve nemde paslanır.", "en": "Generally safe; fine iron powder can ignite and rusts in moisture."}}, {"z": 27, "symbol": "Co", "name": {"tr": "Kobalt", "en": "Cobalt"}, "type": "transition", "row": 4, "col": 9, "colorName": {"tr": "Mavimsi gümüş metal", "en": "Bluish-silver metal"}, "colorHex": "#93C5FD", "caution": {"tr": "Kobalt tozları alerjiye ve solunum tahrişine yol açabilir; eldiven kullanılmalıdır.", "en": "Cobalt dust can cause skin allergies and respiratory irritation."}}, {"z": 28, "symbol": "Ni", "name": {"tr": "Nikel", "en": "Nickel"}, "type": "transition", "row": 4, "col": 10, "colorName": {"tr": "Parlak gümüşi altın tonlu metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Ciltle uzun temas alerji yapabilir; nikel bileşikleri ve tozları solunmamalıdır.", "en": "Can trigger skin contact allergies; avoid inhaling nickel dust."}}, {"z": 29, "symbol": "Cu", "name": {"tr": "Bakır", "en": "Copper"}, "type": "transition", "row": 4, "col": 11, "colorName": {"tr": "Kırmızımsı turuncu metal", "en": "Reddish-orange metal"}, "colorHex": "#D97706", "caution": {"tr": "Katı bakır güvenlidir; bakır tuzları (ör. CuSO₄) yutulursa zehirlidir.", "en": "Solid copper is safe, but soluble copper salts are toxic if ingested."}}, {"z": 30, "symbol": "Zn", "name": {"tr": "Çinko", "en": "Zinc"}, "type": "transition", "row": 4, "col": 12, "colorName": {"tr": "Mavimsi gümüş metal", "en": "Bluish-silver metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Asitlerle tepkimeye girip yanıcı hidrojen gazı çıkarır; kaynak dumanı solunmamalıdır.", "en": "Reacts with acids to release flammable H₂ gas; avoid zinc oxide fumes."}}, {"z": 31, "symbol": "Ga", "name": {"tr": "Galyum", "en": "Gallium"}, "type": "post", "row": 4, "col": 13, "colorName": {"tr": "Gümüşi mavi metal (30 °C'de erir)", "en": "Silvery-blue metal (melts at 30 °C)"}, "colorHex": "#CBD5E1", "caution": {"tr": "Elde eriyecek kadar düşük erime noktasına sahiptir; alüminyumu kırılgan hale getirir.", "en": "Melts near hand temperature; severely weakens aluminum on contact."}}, {"z": 32, "symbol": "Ge", "name": {"tr": "Germanyum", "en": "Germanium"}, "type": "metalloid", "row": 4, "col": 14, "colorName": {"tr": "Gümüşi gri yarı metal", "en": "Grayish-white metalloid"}, "colorHex": "#94A3B8", "caution": {"tr": "Yarı iletkendir; saf katısı düşük risklidir ancak hidrür gazı zehirlidir.", "en": "Semiconductor solid is low risk, but germane gas is toxic."}}, {"z": 33, "symbol": "As", "name": {"tr": "Arsenik", "en": "Arsenic"}, "type": "metalloid", "row": 4, "col": 15, "colorName": {"tr": "Metalik gri katı", "en": "Metallic gray solid"}, "colorHex": "#475569", "caution": {"tr": "SON DERECE ZEHİRLİDİR! Tarihin en tehlikeli zehirlerinden biridir; kesinlikle temas etmeyin.", "en": "HIGHLY TOXIC! Classic poison; avoid any skin contact or ingestion."}}, {"z": 34, "symbol": "Se", "name": {"tr": "Selenyum", "en": "Selenium"}, "type": "nonmetal", "row": 4, "col": 16, "colorName": {"tr": "Gri metalik veya kırmızı katı", "en": "Gray metallic or red solid"}, "colorHex": "#64748B", "caution": {"tr": "Çok azı vücut için gereklidir, fazlası ve dumanları ciddi şekilde zehirlidir.", "en": "Essential in trace amounts, but excess selenium and fumes are toxic."}}, {"z": 35, "symbol": "Br", "name": {"tr": "Brom", "en": "Bromine"}, "type": "halogen", "row": 4, "col": 17, "colorName": {"tr": "Kırmızımsı kahverengi sıvı", "en": "Reddish-brown liquid"}, "colorHex": "#991B1B", "caution": {"tr": "Oda sıcaklığında sıvı olan tek ametaldir; buharı çok zehirlidir ve cildi yakar!", "en": "Fuming toxic liquid that causes severe chemical burns on skin and eyes!"}}, {"z": 36, "symbol": "Kr", "name": {"tr": "Kripton", "en": "Krypton"}, "type": "noble", "row": 4, "col": 18, "colorName": {"tr": "Renksiz gaz", "en": "Colorless gas"}, "colorHex": "#E0E7FF", "caution": {"tr": "Tepkimeye girmeyen soygazdır; kapalı ortamda oksijeni azaltabilir.", "en": "Inert noble gas; avoid buildup in unventilated spaces."}}, {"z": 37, "symbol": "Rb", "name": {"tr": "Rubidyum", "en": "Rubidium"}, "type": "alkali", "row": 5, "col": 1, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#E2E8F0", "caution": {"tr": "Havada kendiliğinden tutuşabilir ve suyla şiddetle patlar!", "en": "Can ignite spontaneously in air and explodes violently in water!"}}, {"z": 38, "symbol": "Sr", "name": {"tr": "Stronsiyum", "en": "Strontium"}, "type": "alkaline", "row": 5, "col": 2, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Havai fişeklere kırmızı renk verir; saf metali su ve havayla hızlı tepkimeye girer.", "en": "Gives fireworks a crimson glow; pure metal reacts rapidly with water."}}, {"z": 39, "symbol": "Y", "name": {"tr": "İtriyum", "en": "Yttrium"}, "type": "transition", "row": 5, "col": 3, "colorName": {"tr": "Gümüşi metal", "en": "Silvery metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "İnce tozları yanıcıdır ve tuzları göz/cilt tahrişine neden olabilir.", "en": "Fine powders are flammable; compounds can irritate eyes and skin."}}, {"z": 40, "symbol": "Zr", "name": {"tr": "Zirkonyum", "en": "Zirconium"}, "type": "transition", "row": 5, "col": 4, "colorName": {"tr": "Gümüşi gri metal", "en": "Silvery-gray metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Katı halde çok dayanıklıdır; ince zirkonyum tozu patlayıcı şekilde yanabilir.", "en": "Corrosion-resistant solid; fine zirconium powder is pyrophoric."}}, {"z": 41, "symbol": "Nb", "name": {"tr": "Niyobyum", "en": "Niobium"}, "type": "transition", "row": 5, "col": 5, "colorName": {"tr": "Gri parlak metal", "en": "Gray lustrous metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Genel olarak düşük toksisitelidir; tozları solunmamalıdır.", "en": "Low toxicity overall, though fine metal dust should not be inhaled."}}, {"z": 42, "symbol": "Mo", "name": {"tr": "Molibden", "en": "Molybdenum"}, "type": "transition", "row": 5, "col": 6, "colorName": {"tr": "Gümüşi gri sert metal", "en": "Silvery-gray hard metal"}, "colorHex": "#64748B", "caution": {"tr": "Yüksek erime noktalıdır; tozları göz ve solunum yollarını tahriş edebilir.", "en": "High melting point metal; dust may irritate eyes and airways."}}, {"z": 43, "symbol": "Tc", "name": {"tr": "Teknesyum", "en": "Technetium"}, "type": "transition", "row": 5, "col": 7, "colorName": {"tr": "Gümüşi gri metal", "en": "Silvery-gray metal"}, "colorHex": "#94A3B8", "caution": {"tr": "RADYOAKTİFTİR! Doğada kararlı izotopu yoktur; sadece özel nükleer laboratuvarlarda kullanılır.", "en": "RADIOACTIVE! No stable isotopes exist; handled only in shielded facilities."}}, {"z": 44, "symbol": "Ru", "name": {"tr": "Rutenyum", "en": "Ruthenium"}, "type": "transition", "row": 5, "col": 8, "colorName": {"tr": "Gümüşi beyaz sert metal", "en": "Silvery-white hard metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Rutenyum tetroksit (RuO₄) çok uçucu, keskin ve zehirlidir.", "en": "Ruthenium tetroxide is highly volatile, oxidizing, and toxic."}}, {"z": 45, "symbol": "Rh", "name": {"tr": "Rodyum", "en": "Rhodium"}, "type": "transition", "row": 5, "col": 9, "colorName": {"tr": "Parlak gümüşi beyaz metal", "en": "Bright silvery-white metal"}, "colorHex": "#E2E8F0", "caution": {"tr": "Çok değerli ve inert bir metaldir; ancak bileşikleri ciltte tahriş yapabilir.", "en": "Precious inert metal, though soluble rhodium salts can irritate skin."}}, {"z": 46, "symbol": "Pd", "name": {"tr": "Paladyum", "en": "Palladium"}, "type": "transition", "row": 5, "col": 10, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Katalizör olarak kullanılır; hidrojenle doyurulmuş paladyum ısınabilir.", "en": "Used in catalysts; avoid inhaling fine powder or salts."}}, {"z": 47, "symbol": "Ag", "name": {"tr": "Gümüş", "en": "Silver"}, "type": "transition", "row": 5, "col": 11, "colorName": {"tr": "Parlak beyaz metal", "en": "Shiny white metal"}, "colorHex": "#F1F5F9", "caution": {"tr": "Metalik gümüş güvenlidir; ancak gümüş nitrat (AgNO₃) cildi siyaha boyar ve yakıcıdır.", "en": "Metallic silver is safe, but silver nitrate (AgNO₃) stains skin and is caustic."}}, {"z": 48, "symbol": "Cd", "name": {"tr": "Kadmiyum", "en": "Cadmium"}, "type": "transition", "row": 5, "col": 12, "colorName": {"tr": "Mavimsi gümüş metal", "en": "Bluish-silver metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Ağır metaldir ve ÇOK ZEHİRLİDİR! Eski pillerde bulunur; dumanı solunmamalıdır.", "en": "TOXIC heavy metal! Found in Ni-Cd batteries; fumes are dangerous."}}, {"z": 49, "symbol": "In", "name": {"tr": "İndiyum", "en": "Indium"}, "type": "post", "row": 5, "col": 13, "colorName": {"tr": "Gümüşi parlak yumuşak metal", "en": "Silvery lustrous soft metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Katısı düşük risklidir; indiyum bileşikleri ve tozları solunmamalıdır.", "en": "Solid metal is low risk; avoid inhaling indium compound dusts."}}, {"z": 50, "symbol": "Sn", "name": {"tr": "Kalay", "en": "Tin"}, "type": "post", "row": 5, "col": 14, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Saf kalay güvenlidir; ancak organik kalay bileşikleri zehirlidir.", "en": "Pure tin is safe (used in solder), while organotin compounds are toxic."}}, {"z": 51, "symbol": "Sb", "name": {"tr": "Antimon", "en": "Antimony"}, "type": "metalloid", "row": 5, "col": 15, "colorName": {"tr": "Gümüşi gri parlak katı", "en": "Silvery-gray lustrous solid"}, "colorHex": "#64748B", "caution": {"tr": "Antimon bileşikleri ve tozları zehirlidir; yutulmamalı ve solunmamalıdır.", "en": "Antimony compounds and dust are toxic; avoid ingestion or inhalation."}}, {"z": 52, "symbol": "Te", "name": {"tr": "Tellür", "en": "Tellurium"}, "type": "metalloid", "row": 5, "col": 16, "colorName": {"tr": "Gümüşi beyaz katı", "en": "Silvery-white solid"}, "colorHex": "#94A3B8", "caution": {"tr": "Zehirlidir ve vücuda alındığında nefeste keskin sarımsak kokusuna yol açar.", "en": "Toxic metalloid; exposure causes a strong garlic odor on breath."}}, {"z": 53, "symbol": "I", "name": {"tr": "İyot", "en": "Iodine"}, "type": "halogen", "row": 5, "col": 17, "colorName": {"tr": "Mor-siyah parlak katı", "en": "Violet-black lustrous solid"}, "colorHex": "#581C87", "caution": {"tr": "Isıtıldığında mor zehirli buhar çıkarır; cildi ve kıyafetleri kahverengiye boyar.", "en": "Sublimes into irritating violet vapor; stains skin and fabric brown."}}, {"z": 54, "symbol": "Xe", "name": {"tr": "Ksenon", "en": "Xenon"}, "type": "noble", "row": 5, "col": 18, "colorName": {"tr": "Renksiz gaz", "en": "Colorless gas"}, "colorHex": "#E0E7FF", "caution": {"tr": "Ağır bir soygazdır; kapalı alanda solunursa oksijen eksikliğine yol açabilir.", "en": "Dense noble gas; can displace oxygen in unventilated spaces."}}, {"z": 55, "symbol": "Cs", "name": {"tr": "Sezyum", "en": "Cesium"}, "type": "alkali", "row": 6, "col": 1, "colorName": {"tr": "Soluk altın rengi sıvı/metal", "en": "Pale gold soft metal"}, "colorHex": "#FDE047", "caution": {"tr": "En aktif metallerden biridir! Soğuk suda bile anında şiddetle patlar.", "en": "One of the most reactive metals! Explodes violently even in ice water."}}, {"z": 56, "symbol": "Ba", "name": {"tr": "Baryum", "en": "Barium"}, "type": "alkaline", "row": 6, "col": 2, "colorName": {"tr": "Gümüşi gri yumuşak metal", "en": "Silvery-gray soft metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Suda çözünen baryum bileşikleri çok zehirlidir; saf metali havayla tepkimeye girer.", "en": "Soluble barium compounds are highly toxic; pure metal oxidizes rapidly."}}, {"z": 57, "symbol": "La", "name": {"tr": "Lantan", "en": "Lanthanum"}, "type": "lanthanide", "row": 9, "col": 4, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Havada hızla oksitlenir; ince tozları tutuşabilir.", "en": "Oxidizes rapidly in air; fine filings can ignite."}}, {"z": 58, "symbol": "Ce", "name": {"tr": "Seryum", "en": "Cerium"}, "type": "lanthanide", "row": 9, "col": 5, "colorName": {"tr": "Demir grisi metal", "en": "Iron-gray metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Çakmak taşında kullanılır; sürtünmeyle kolayca kıvılcım çıkarır (piroforik).", "en": "Used in lighter flints; sparks easily when struck (pyrophoric)."}}, {"z": 59, "symbol": "Pr", "name": {"tr": "Praseodim", "en": "Praseodymium"}, "type": "lanthanide", "row": 9, "col": 6, "colorName": {"tr": "Gümüşi sarımtırak metal", "en": "Silvery-yellowish metal"}, "colorHex": "#E2E8F0", "caution": {"tr": "Havada yavaşça yeşil oksit tabakası oluşturur; tozları yanıcıdır.", "en": "Forms a green oxide in air; fine powder is flammable."}}, {"z": 60, "symbol": "Nd", "name": {"tr": "Neodim", "en": "Neodymium"}, "type": "lanthanide", "row": 9, "col": 7, "colorName": {"tr": "Parlak gümüşi metal", "en": "Bright silvery metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Çok güçlü mıknatıslarda kullanılır; büyük neodim mıknatıslar parmakları sıkıştırabilir!", "en": "Used in super-strong magnets; large magnets pose a serious pinch hazard!"}}, {"z": 61, "symbol": "Pm", "name": {"tr": "Prometyum", "en": "Promethium"}, "type": "lanthanide", "row": 9, "col": 8, "colorName": {"tr": "Metalik gümüş (radyoaktif)", "en": "Metallic silver (radioactive)"}, "colorHex": "#94A3B8", "caution": {"tr": "RADYOAKTİFTİR! Doğada kararlı izotopu yoktur; beta radyasyonu yayar.", "en": "RADIOACTIVE! Emits beta radiation; handled only in shielded labs."}}, {"z": 62, "symbol": "Sm", "name": {"tr": "Samaryum", "en": "Samarium"}, "type": "lanthanide", "row": 9, "col": 9, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Güçlü mıknatıslarda kullanılır; tozları yanıcı ve hafif tahriş edicidir.", "en": "Used in magnets; dust is flammable and mildly irritating."}}, {"z": 63, "symbol": "Eu", "name": {"tr": "Evropiyum", "en": "Europium"}, "type": "lanthanide", "row": 9, "col": 10, "colorName": {"tr": "Gümüşi beyaz yumuşak metal", "en": "Silvery-white soft metal"}, "colorHex": "#E2E8F0", "caution": {"tr": "Lantanitlerin en reaktifidir; suyla tepkimeye girer ve havada kolayca tutuşabilir.", "en": "Most reactive lanthanide; reacts with water and ignites easily in air."}}, {"z": 64, "symbol": "Gd", "name": {"tr": "Gadolinyum", "en": "Gadolinium"}, "type": "lanthanide", "row": 9, "col": 11, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "MR görüntülemede kullanılır; serbest gadolinyum iyonları zehirlidir.", "en": "Used in MRI contrast agents; free gadolinium ions are toxic."}}, {"z": 65, "symbol": "Tb", "name": {"tr": "Terbiyum", "en": "Terbium"}, "type": "lanthanide", "row": 9, "col": 12, "colorName": {"tr": "Gümüşi gri yumuşak metal", "en": "Silvery-gray soft metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Tozları yanıcıdır ve göz/cilt tahrişine yol açabilir.", "en": "Fine powder is flammable and can irritate eyes and skin."}}, {"z": 66, "symbol": "Dy", "name": {"tr": "Disprozyum", "en": "Dysprosium"}, "type": "lanthanide", "row": 9, "col": 13, "colorName": {"tr": "Parlak gümüşi metal", "en": "Bright silvery metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Asitlerle tepkimeye girip hidrojen gazı çıkarır; tozu yanıcıdır.", "en": "Reacts with acids to release hydrogen; dust is flammable."}}, {"z": 67, "symbol": "Ho", "name": {"tr": "Holmiyum", "en": "Holmium"}, "type": "lanthanide", "row": 9, "col": 14, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Bilinen en güçlü manyetik özellikli elementtir; tozu yanıcıdır.", "en": "Has the strongest magnetic properties of any element; dust is flammable."}}, {"z": 68, "symbol": "Er", "name": {"tr": "Erbiyum", "en": "Erbium"}, "type": "lanthanide", "row": 9, "col": 15, "colorName": {"tr": "Gümüşi metal", "en": "Silvery metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Fiber optik kablolarda kullanılır; tozları tutuşabilir.", "en": "Used in fiber optics; fine metal dust can ignite."}}, {"z": 69, "symbol": "Tm", "name": {"tr": "Tulyum", "en": "Thulium"}, "type": "lanthanide", "row": 9, "col": 16, "colorName": {"tr": "Gümüşi gri metal", "en": "Silvery-gray metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Nadir toprak elementidir; tozları yanıcıdır ve tahriş edicidir.", "en": "Rare-earth metal; dust is flammable and irritating."}}, {"z": 70, "symbol": "Yb", "name": {"tr": "İterbiyum", "en": "Ytterbium"}, "type": "lanthanide", "row": 9, "col": 17, "colorName": {"tr": "Parlak gümüşi metal", "en": "Bright silvery metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Tozları havada ve nemde kendiliğinden yanabilir; göz/cilt tahrişi yapar.", "en": "Fine powder may ignite in air or moisture; eye/skin irritant."}}, {"z": 71, "symbol": "Lu", "name": {"tr": "Lutesyum", "en": "Lutetium"}, "type": "lanthanide", "row": 9, "col": 18, "colorName": {"tr": "Gümüşi beyaz sert metal", "en": "Silvery-white hard metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "En ağır lantanittir; tozları yanıcıdır.", "en": "Densest lanthanide; fine dust is flammable."}}, {"z": 72, "symbol": "Hf", "name": {"tr": "Hafniyum", "en": "Hafnium"}, "type": "transition", "row": 6, "col": 4, "colorName": {"tr": "Gümüşi gri metal", "en": "Silvery-gray metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Nükleer reaktörlerde kullanılır; ince hafniyum tozu kendiliğinden tutuşabilir.", "en": "Used in nuclear control rods; fine hafnium powder is pyrophoric."}}, {"z": 73, "symbol": "Ta", "name": {"tr": "Tantal", "en": "Tantalum"}, "type": "transition", "row": 6, "col": 5, "colorName": {"tr": "Mavi-gri çok sert metal", "en": "Blue-gray hard metal"}, "colorHex": "#64748B", "caution": {"tr": "Asitlere karşı olağanüstü dayanıklıdır ve biyouyumludur; tozu yanıcıdır.", "en": "Extremely corrosion-resistant and biocompatible; fine dust is flammable."}}, {"z": 74, "symbol": "W", "name": {"tr": "Tungsten (Volfram)", "en": "Tungsten"}, "type": "transition", "row": 6, "col": 6, "colorName": {"tr": "Gri-beyaz en yüksek erime noktalı metal", "en": "Grayish-white metal"}, "colorHex": "#475569", "caution": {"tr": "Erime noktası 3422 °C ile en yüksek metaldir; katısı güvenlidir, tozu tahriş edebilir.", "en": "Highest melting point of all metals (3422 °C); solid is safe."}}, {"z": 75, "symbol": "Re", "name": {"tr": "Renyum", "en": "Rhenium"}, "type": "transition", "row": 6, "col": 7, "colorName": {"tr": "Gümüşi gri yoğun metal", "en": "Silvery-gray dense metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Çok nadir ve dayanıklıdır; ince tozları yanıcı olabilir.", "en": "Very rare high-temp metal; fine powder may be flammable."}}, {"z": 76, "symbol": "Os", "name": {"tr": "Osmiyum", "en": "Osmium"}, "type": "transition", "row": 6, "col": 8, "colorName": {"tr": "Mavimsi beyaz en yoğun metal", "en": "Bluish-white densest metal"}, "colorHex": "#60A5FA", "caution": {"tr": "Dünyadaki en yoğun elementtir! Osmiyum tetroksit (OsO₄) buharı aşırı zehirlidir ve körlüğe yol açabilir.", "en": "Densest natural element! Osmium tetroxide vapor is extremely toxic to eyes and lungs."}}, {"z": 77, "symbol": "Ir", "name": {"tr": "İridyum", "en": "Iridium"}, "type": "transition", "row": 6, "col": 9, "colorName": {"tr": "Parlak gümüşi beyaz metal", "en": "Shiny silvery-white metal"}, "colorHex": "#E2E8F0", "caution": {"tr": "Asitlere en dayanıklı metallerdendir; ince tozları yanıcıdır.", "en": "Most corrosion-resistant metal; fine powder can be flammable."}}, {"z": 78, "symbol": "Pt", "name": {"tr": "Platin", "en": "Platinum"}, "type": "transition", "row": 6, "col": 10, "colorName": {"tr": "Gümüşi beyaz değerli metal", "en": "Silvery-white precious metal"}, "colorHex": "#F1F5F9", "caution": {"tr": "Saf platin çok güvenlidir; ancak bazı platin tuzları ciddi alerji yapabilir.", "en": "Pure platinum is inert and safe; some platinum salts can cause allergies."}}, {"z": 79, "symbol": "Au", "name": {"tr": "Altın", "en": "Gold"}, "type": "transition", "row": 6, "col": 11, "colorName": {"tr": "Parlak sarı metal", "en": "Bright yellow metal"}, "colorHex": "#FACC15", "caution": {"tr": "Kimyasal olarak çok kararlı ve zehirsizdir; yalnızca kral suyu (HCl + HNO₃) içinde çözünür.", "en": "Chemically inert and non-toxic; dissolves only in aqua regia."}}, {"z": 80, "symbol": "Hg", "name": {"tr": "Cıva", "en": "Mercury"}, "type": "transition", "row": 6, "col": 12, "colorName": {"tr": "Parlak gümüşi SIVI metal", "en": "Shiny silvery LIQUID metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "ÇOK ZEHİRLİDİR! Oda sıcaklığında sıvı olan tek metaldir; buharı sinir sistemine zarar verir, dokunmayın!", "en": "HIGHLY TOXIC! Only liquid metal at room temp; vapor damages the nervous system!"}}, {"z": 81, "symbol": "Tl", "name": {"tr": "Talyum", "en": "Thallium"}, "type": "post", "row": 6, "col": 13, "colorName": {"tr": "Gümüşi gri yumuşak metal", "en": "Silvery-gray soft metal"}, "colorHex": "#94A3B8", "caution": {"tr": "AŞIRI ZEHİRLİDİR! Deriden bile emilebilir; kesinlikle temas edilmemelidir.", "en": "EXTREMELY TOXIC! Can be absorbed through skin; never touch!"}}, {"z": 82, "symbol": "Pb", "name": {"tr": "Kurşun", "en": "Lead"}, "type": "post", "row": 6, "col": 14, "colorName": {"tr": "Mavimsi koyu gri yumuşak metal", "en": "Bluish-dark gray soft metal"}, "colorHex": "#475569", "caution": {"tr": "Zehirli ağır metaldir; vücutta birikir. Dokunduktan sonra eller mutlaka yıkanmalıdır.", "en": "Toxic heavy metal that accumulates in the body; wash hands after contact."}}, {"z": 83, "symbol": "Bi", "name": {"tr": "Bizmut", "en": "Bismuth"}, "type": "post", "row": 6, "col": 15, "colorName": {"tr": "Gümüşi pembe yanardöner metal", "en": "Silvery-pink iridescent metal"}, "colorHex": "#F472B6", "caution": {"tr": "Ağır metaller arasında en az zehirli olanıdır; güzel gökkuşağı kristalleri oluşturur.", "en": "Least toxic heavy metal; forms colorful iridescent hopper crystals."}}, {"z": 84, "symbol": "Po", "name": {"tr": "Polonyum", "en": "Polonium"}, "type": "metalloid", "row": 6, "col": 16, "colorName": {"tr": "Gümüşi metalik katı", "en": "Silvery metallic solid"}, "colorHex": "#94A3B8", "caution": {"tr": "AŞIRI RADYOAKTİF VE ÖLÜMCÜLDÜR! Çok güçlü alfa radyasyonu yayar.", "en": "EXTREMELY RADIOACTIVE AND LETHAL! Emits intense alpha radiation."}}, {"z": 85, "symbol": "At", "name": {"tr": "Astatin", "en": "Astatine"}, "type": "halogen", "row": 6, "col": 17, "colorName": {"tr": "Koyu metalik görünüm (tahmini)", "en": "Dark metallic (predicted)"}, "colorHex": "#334155", "caution": {"tr": "Dünyadaki en nadir doğal elementtir ve çok yoğun RADYOAKTİFTİR.", "en": "Rarest natural element on Earth and intensely RADIOACTIVE."}}, {"z": 86, "symbol": "Rn", "name": {"tr": "Radon", "en": "Radon"}, "type": "noble", "row": 6, "col": 18, "colorName": {"tr": "Renksiz radyoaktif gaz", "en": "Colorless radioactive gas"}, "colorHex": "#C7D2FE", "caution": {"tr": "RADYOAKTİF GAZDIR! Bodrum katlarda birikebilir; uzun süre solunması akciğer kanseri riskidir.", "en": "RADIOACTIVE GAS! Can accumulate in basements; major lung hazard."}}, {"z": 87, "symbol": "Fr", "name": {"tr": "Fransiyum", "en": "Francium"}, "type": "alkali", "row": 7, "col": 1, "colorName": {"tr": "Gümüşi metal (tahmini)", "en": "Silvery metal (predicted)"}, "colorHex": "#CBD5E1", "caution": {"tr": "Hem aşırı RADYOAKTİF hem de suyla şiddetli patlayan en kararsız alkali metaldir.", "en": "Intensely RADIOACTIVE and violently reactive alkali metal."}}, {"z": 88, "symbol": "Ra", "name": {"tr": "Radyum", "en": "Radium"}, "type": "alkaline", "row": 7, "col": 2, "colorName": {"tr": "Parlak gümüşi beyaz (karanlıkta mavi parlar)", "en": "Silvery-white (glows blue)"}, "colorHex": "#93C5FD", "caution": {"tr": "GÜÇLÜ RADYOAKTİFTİR! Kemiklerde birikir ve yüksek radyasyon tehlikesi taşır.", "en": "HIGHLY RADIOACTIVE! Accumulates in bones; severe radiation hazard."}}, {"z": 89, "symbol": "Ac", "name": {"tr": "Aktinyum", "en": "Actinium"}, "type": "actinide", "row": 10, "col": 4, "colorName": {"tr": "Gümüşi beyaz (karanlıkta mavi parlar)", "en": "Silvery-white (glows pale blue)"}, "colorHex": "#BFDBFE", "caution": {"tr": "Yüksek derecede RADYOAKTİFTİR; sadece özel radyasyon zırhlı ortamlarda bulunur.", "en": "Strongly RADIOACTIVE; handled strictly in shielded facilities."}}, {"z": 90, "symbol": "Th", "name": {"tr": "Toryum", "en": "Thorium"}, "type": "actinide", "row": 10, "col": 5, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "RADYOAKTİFTİR; ince tozları havada kendiliğinden yanabilir ve solunmamalıdır.", "en": "RADIOACTIVE; fine powder is pyrophoric and should never be inhaled."}}, {"z": 91, "symbol": "Pa", "name": {"tr": "Protaktinyum", "en": "Protactinium"}, "type": "actinide", "row": 10, "col": 6, "colorName": {"tr": "Parlak gümüşi metal", "en": "Bright silvery metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Çok nadir, zehirli ve yüksek derecede RADYOAKTİFTİR.", "en": "Very rare, toxic, and highly RADIOACTIVE."}}, {"z": 92, "symbol": "U", "name": {"tr": "Uranyum", "en": "Uranium"}, "type": "actinide", "row": 10, "col": 7, "colorName": {"tr": "Gümüşi gri çok yoğun metal", "en": "Silvery-gray dense metal"}, "colorHex": "#64748B", "caution": {"tr": "RADYOAKTİF VE AĞIR METAL ZEHİRİDİR! Nükleer yakıt olarak kullanılır; tozları yanıcıdır.", "en": "RADIOACTIVE and chemically toxic heavy metal used in nuclear fuel!"}}, {"z": 93, "symbol": "Np", "name": {"tr": "Neptünyum", "en": "Neptunium"}, "type": "actinide", "row": 10, "col": 8, "colorName": {"tr": "Gümüşi metal", "en": "Silvery metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİF bir aktinittir; sadece nükleer laboratuvarlarda üretilir.", "en": "Synthetic RADIOACTIVE actinide handled only in nuclear labs."}}, {"z": 94, "symbol": "Pu", "name": {"tr": "Plütonyum", "en": "Plutonium"}, "type": "actinide", "row": 10, "col": 9, "colorName": {"tr": "Gümüşi gri (havada matlaşır)", "en": "Silvery-gray (tarnishes in air)"}, "colorHex": "#64748B", "caution": {"tr": "AŞIRI RADYOAKTİF VE ZEHİRLİDİR! Çok küçük miktarı bile ciddi radyasyon tehlikesidir.", "en": "EXTREMELY RADIOACTIVE AND TOXIC! Severe radiological hazard."}}, {"z": 95, "symbol": "Am", "name": {"tr": "Amerikyum", "en": "Americium"}, "type": "actinide", "row": 10, "col": 10, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "RADYOAKTİFTİR! Duman dedektörlerinde çok küçük miktarda bulunur; kapsülü asla açmayın.", "en": "RADIOACTIVE! Used in tiny amounts in smoke detectors; never open sealed sources."}}, {"z": 96, "symbol": "Cm", "name": {"tr": "Küriyum", "en": "Curium"}, "type": "actinide", "row": 10, "col": 11, "colorName": {"tr": "Gümüşi sert metal", "en": "Silvery hard metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Yüksek derecede RADYOAKTİFTİR ve kendi ısısıyla parlar.", "en": "Intensely RADIOACTIVE; glows from its own decay heat."}}, {"z": 97, "symbol": "Bk", "name": {"tr": "Berkelyum", "en": "Berkelium"}, "type": "actinide", "row": 10, "col": 12, "colorName": {"tr": "Gümüşi metal", "en": "Silvery metal"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve yüksek RADYOAKTİF elementtir.", "en": "Synthetic and highly RADIOACTIVE element."}}, {"z": 98, "symbol": "Cf", "name": {"tr": "Kaliforniyum", "en": "Californium"}, "type": "actinide", "row": 10, "col": 13, "colorName": {"tr": "Gümüşi beyaz metal", "en": "Silvery-white metal"}, "colorHex": "#CBD5E1", "caution": {"tr": "Çok güçlü nötron ve alfa radyasyonu yayar; AŞIRI RADYOAKTİFTİR.", "en": "Emits intense neutron radiation; EXTREMELY RADIOACTIVE."}}, {"z": 99, "symbol": "Es", "name": {"tr": "Aynştaynyum", "en": "Einsteinium"}, "type": "actinide", "row": 10, "col": 14, "colorName": {"tr": "Gümüşi metal (mavi parlar)", "en": "Silvery metal (glows blue)"}, "colorHex": "#93C5FD", "caution": {"tr": "Kısa ömürlü ve aşırı RADYOAKTİFTİR; sadece araştırma reaktörlerinde üretilir.", "en": "Short-lived and intensely RADIOACTIVE synthetic element."}}, {"z": 100, "symbol": "Fm", "name": {"tr": "Fermiyum", "en": "Fermium"}, "type": "actinide", "row": 10, "col": 15, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve aşırı RADYOAKTİFTİR.", "en": "Synthetic and intensely RADIOACTIVE."}}, {"z": 101, "symbol": "Md", "name": {"tr": "Mendelevyum", "en": "Mendelevium"}, "type": "actinide", "row": 10, "col": 16, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR; milisaniyeler-dakikalar içinde bozunur.", "en": "Synthetic and RADIOACTIVE; decays rapidly."}}, {"z": 102, "symbol": "No", "name": {"tr": "Nobelyum", "en": "Nobelium"}, "type": "actinide", "row": 10, "col": 17, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR; sadece birkaç atom üretilebilir.", "en": "Synthetic and RADIOACTIVE; produced only a few atoms at a time."}}, {"z": 103, "symbol": "Lr", "name": {"tr": "Lavrensiyum", "en": "Lawrencium"}, "type": "actinide", "row": 10, "col": 18, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR; yarı ömrü çok kısadır.", "en": "Synthetic and RADIOACTIVE; very short half-life."}}, {"z": 104, "symbol": "Rf", "name": {"tr": "Rutherfordiyum", "en": "Rutherfordium"}, "type": "transition", "row": 7, "col": 4, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve süper ağır RADYOAKTİF elementtir.", "en": "Synthetic superheavy RADIOACTIVE element."}}, {"z": 105, "symbol": "Db", "name": {"tr": "Dubniyum", "en": "Dubnium"}, "type": "transition", "row": 7, "col": 5, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR; saniyeler içinde bozunur.", "en": "Synthetic and RADIOACTIVE; decays within seconds."}}, {"z": 106, "symbol": "Sg", "name": {"tr": "Seaborgiyum", "en": "Seaborgium"}, "type": "transition", "row": 7, "col": 6, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR.", "en": "Synthetic and RADIOACTIVE."}}, {"z": 107, "symbol": "Bh", "name": {"tr": "Bohriyum", "en": "Bohrium"}, "type": "transition", "row": 7, "col": 7, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR; çok kısa ömürlüdür.", "en": "Synthetic and RADIOACTIVE; extremely short-lived."}}, {"z": 108, "symbol": "Hs", "name": {"tr": "Hassiyum", "en": "Hassium"}, "type": "transition", "row": 7, "col": 8, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR; sadece parçacık hızlandırıcılarda görülür.", "en": "Synthetic and RADIOACTIVE; exists only in particle accelerators."}}, {"z": 109, "symbol": "Mt", "name": {"tr": "Meitneriyum", "en": "Meitnerium"}, "type": "transition", "row": 7, "col": 9, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR.", "en": "Synthetic and RADIOACTIVE."}}, {"z": 110, "symbol": "Ds", "name": {"tr": "Darmstadtiyum", "en": "Darmstadtium"}, "type": "transition", "row": 7, "col": 10, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR; milisaniyeler içinde bozunur.", "en": "Synthetic and RADIOACTIVE; decays in milliseconds."}}, {"z": 111, "symbol": "Rg", "name": {"tr": "Röntgenyum", "en": "Roentgenium"}, "type": "transition", "row": 7, "col": 11, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR.", "en": "Synthetic and RADIOACTIVE."}}, {"z": 112, "symbol": "Cn", "name": {"tr": "Kopernikyum", "en": "Copernicium"}, "type": "transition", "row": 7, "col": 12, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR.", "en": "Synthetic and RADIOACTIVE."}}, {"z": 113, "symbol": "Nh", "name": {"tr": "Nihonyum", "en": "Nihonium"}, "type": "post", "row": 7, "col": 13, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR; saniyeler içinde bozunur.", "en": "Synthetic and RADIOACTIVE."}}, {"z": 114, "symbol": "Fl", "name": {"tr": "Flerovyum", "en": "Flerovium"}, "type": "post", "row": 7, "col": 14, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR.", "en": "Synthetic and RADIOACTIVE."}}, {"z": 115, "symbol": "Mc", "name": {"tr": "Moskovyum", "en": "Moscovium"}, "type": "post", "row": 7, "col": 15, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR.", "en": "Synthetic and RADIOACTIVE."}}, {"z": 116, "symbol": "Lv", "name": {"tr": "Livermoryum", "en": "Livermorium"}, "type": "post", "row": 7, "col": 16, "colorName": {"tr": "Bilinmiyor (tahmini gümüşi)", "en": "Unknown (predicted silvery)"}, "colorHex": "#94A3B8", "caution": {"tr": "Yapay ve RADYOAKTİFTİR.", "en": "Synthetic and RADIOACTIVE."}}, {"z": 117, "symbol": "Ts", "name": {"tr": "Tennesin", "en": "Tennessine"}, "type": "halogen", "row": 7, "col": 17, "colorName": {"tr": "Bilinmiyor (tahmini koyu)", "en": "Unknown (predicted dark)"}, "colorHex": "#475569", "caution": {"tr": "Yapay ve RADYOAKTİF süper ağır elementtir.", "en": "Synthetic superheavy RADIOACTIVE element."}}, {"z": 118, "symbol": "Og", "name": {"tr": "Oganesson", "en": "Oganesson"}, "type": "noble", "row": 7, "col": 18, "colorName": {"tr": "Bilinmiyor (tahmini katı/gaz)", "en": "Unknown (predicted)"}, "colorHex": "#C7D2FE", "caution": {"tr": "Bilinen en ağır yapay ve RADYOAKTİF elementtir (Atom numarası 118).", "en": "Heaviest known synthetic RADIOACTIVE element (Atomic number 118)."}}];

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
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
  };
}
