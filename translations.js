/**
 * The Wrong-Address Dabba — Multilingual Dictionary (English, Hindi, Kannada)
 *
 * Translation Review Note:
 * Hindi (hi) and Kannada (kn) translations are crafted to read naturally rather
 * than as literal transliterations. Please have a fluent speaker review idioms
 * and regional tone prior to public launch.
 */

(function (global) {
  "use strict";

  const TRANSLATIONS = {
    en: {
      docTitle: "404: This dabba went to the wrong address — Dabba Delivery",
      brandName: "The Dabba Delivery Co.",
      brandSub: "Mumbai-style route care • Est. off-by-one",
      statusLost: "Route check: 404",
      statusOffline: "Offline mode: cached 404",
      offlineBanner:
        "You appear to be offline. Bhaiya pulled this 404 tiffin from his backup carrier.",
      kicker: "HTTP 404 • Address Not Found",
      heading: "404: This dabba went to the wrong address.",
      subtitle:
        "The page you asked for is not here. Our delivery bhaiya seems to have read the address off by one. Sorry!",
      homeBtn: "Take me home",
      backBtn: "Go back",
      soundOff: "Sound: Off",
      soundOn: "Sound: On",
      soundAriaOff: "Sound effects are off. Activate to turn sound on.",
      soundAriaOn: "Sound effects are on. Activate to mute sound.",
      soundPromptOff: "Want cute steel tiffin clinks & bicycle bells?",
      soundPromptOn: "Tiffin clinks & bicycle bells are active!",
      soundPromptBtnOff: "Enable Sound",
      soundPromptBtnOn: "Mute Sound",
      unpackHint: "Unpack the 3 tiers from bottom to top ↑",
      tagCaption: "Delivery Tag • Requested Address",
      progressLabel: "Tiers unpacked:",
      resetBtn: "Pack it again",
      bhaiyaAlt:
        "Friendly delivery bhaiya in a courier cap holding an n-1 route slip with an apologetic smile",
      mouseAriaLabel:
        "Tiny spice mouse hiding behind the tiffin cloth bag. Activate to discover secret.",
      mouseTag: "Peek!",

      // Tier buttons
      tier1Name: "Tier 1: The Apology",
      tier2Name: "Tier 2: The Redelivery",
      tier3Name: "Tier 3: Delivery Complete",
      stateReady: "Tap to open",
      stateLocked: "Locked — open lower tier first",
      stateOpened: "Opened",

      // Tier 1 content
      tier1Title: "Tier 1 — Bhaiya's Apology Note",
      tier1Chip: "Bottom Dabba",
      tier1Placeholder: "Open the bottom tier to read bhaiya's note.",
      tier1Note:
        "\"Oops! Address off by one. I counted from 1 while the street started at 0. I am terribly sorry!\"",
      tier1Extra:
        "Packed inside: one warm masala chai biscuit and a hastily scribbled apology slip.",

      // Tier 2 content
      tier2Title: "Tier 2 — Smart Redelivery Desk",
      tier2Chip: "Middle Dabba",
      tier2Placeholder: "Open the middle tier after Tier 1 to check corrected routes.",
      matchFound: "Found your destination! Shall I redeliver you?",
      matchConfidence: "Closest valid route matched from your address tag:",
      noMatch:
        "Hmm, bhaiya could not read a matching house number on that slip. Here are our real stops instead:",
      fallbackHomeNote: "You can always return to the main kitchen:",
      routeLabels: {
        "/": "Home",
        "/about": "About",
        "/projects": "Projects",
        "/contact": "Contact"
      },

      // Tier 3 content
      tier3Title: "Tier 3 — Delivery Confirmation",
      tier3Chip: "Top Dabba",
      tier3Placeholder: "Open the top tier last to stamp your final delivery.",
      tier3Stamp: "REDELIVERY READY • STAMPED",
      tier3Message: "Delivered successfully! Bhaiya says have a lovely day!",
      tier3Sub:
        "Fresh marigold petals and warm wishes packed on top. Use the navigation buttons above or your redelivery link to head onward.",

      // Easter Eggs
      mouseTitle: "Secret Stamp Found: The Chutney Thief!",
      mouseMessage:
        "Squeak! Little Mirchi the mouse hitched a ride behind the potli bag looking for mint chutney.",
      konamiTitle: "Golden Bhaiya VIP Pass Unlocked!",
      konamiMessage:
        "Secret sequence accepted! Bhaiya salutes your keyboard skills with extra marigold petals.",

      // ARIA live announcements
      announceTier1: "Tier 1 opened. Bhaiya says: Oops, address off by one. Tier 2 is now unlocked.",
      announceTier2Match: "Tier 2 opened. Found a matching destination route. Tier 3 is now unlocked.",
      announceTier2NoMatch: "Tier 2 opened. No exact match found; valid destinations listed. Tier 3 is now unlocked.",
      announceTier3: "Tier 3 opened. Delivered successfully! Focus moved to Take me home.",
      announceLocked2: "Tier 2 is locked. Please open Tier 1 at the bottom first.",
      announceLocked3: "Tier 3 is locked. Please open the lower tiers in order first.",
      announceAlreadyOpen: "This tier is already unpacked.",
      announceReset: "Dabba packed again. All three tiers are closed; Tier 1 is ready.",
      announceLang: "Language switched to English.",
      announceSoundOn: "Sound effects turned on.",
      announceSoundOff: "Sound effects muted.",
      announceMouse: "Secret discovered: Mirchi the tiny spice mouse behind the cloth bag.",
      announceKonami: "Secret keyboard sequence unlocked: Golden Bhaiya VIP Pass!"
    },

    hi: {
      docTitle: "404: यह डब्बा गलत पते पर आ गया — डब्बा डिलीवरी",
      brandName: "डब्बा डिलीवरी कंपनी",
      brandSub: "सही रास्ते की खोज • ऑफ-बाय-वन सेवा",
      statusLost: "पता जांच: 404",
      statusOffline: "ऑफ़लाइन मोड: कैश्ड 404",
      offlineBanner:
        "आप अभी ऑफ़लाइन हैं। भैया ने अपने बैकअप कैरियर से यह 404 डब्बा निकाला है।",
      kicker: "HTTP 404 • यह पता नहीं मिला",
      heading: "404: यह डब्बा गलत पते पर पहुँच गया है।",
      subtitle:
        "आप जो पेज ढूँढ रहे हैं वह यहाँ नहीं है। लगता है हमारे डिलीवरी भैया ने पता एक कदम आगे-पीछे पढ़ लिया। माफ़ कीजिए!",
      homeBtn: "होम पेज पर जाएँ",
      backBtn: "पिछले पेज पर जाएँ",
      soundOff: "आवाज़: बंद",
      soundOn: "आवाज़: चालू",
      soundAriaOff: "आवाज़ बंद है। चालू करने के लिए दबाएँ।",
      soundAriaOn: "आवाज़ चालू है। बंद करने के लिए दबाएँ।",
      soundPromptOff: "प्यारे स्टील डब्बे और साइकिल की घंटी सुनना चाहते हैं?",
      soundPromptOn: "डब्बे की खनक और साइकिल की घंटी चालू है!",
      soundPromptBtnOff: "आवाज़ चालू करें",
      soundPromptBtnOn: "आवाज़ बंद करें",
      unpackHint: "नीचे से ऊपर की ओर तीनों डब्बे खोलें ↑",
      tagCaption: "डिलीवरी टैग • माँगा गया पता",
      progressLabel: "खुले हुए डब्बे:",
      resetBtn: "फिर से पैक करें",
      bhaiyaAlt:
        "मुस्कुराते हुए डिलीवरी भैया, डिलीवरी टोपी पहने और हाथ में n-1 पता पर्ची लिए हुए",
      mouseAriaLabel:
        "कपड़े की पोटली के पीछे छिपा नन्हा मसाला चूहा। रहस्य देखने के लिए दबाएँ।",
      mouseTag: "झाँको!",

      tier1Name: "डब्बा 1: माफ़ीनामा",
      tier2Name: "डब्बा 2: सही रास्ता",
      tier3Name: "डब्बा 3: डिलीवरी पूरी",
      stateReady: "खोलने के लिए दबाएँ",
      stateLocked: "बंद है — पहले नीचे वाला खोलें",
      stateOpened: "खुल गया",

      tier1Title: "डब्बा 1 — भैया की माफ़ी की पर्ची",
      tier1Chip: "निचला डब्बा",
      tier1Placeholder: "भैया का संदेश पढ़ने के लिए सबसे नीचे वाला डब्बा खोलें।",
      tier1Note:
        "\"अरे! पता एक नंबर चूक गया। गली 0 से शुरू थी और मैंने 1 से गिनती कर ली। दिल से माफ़ी!\"",
      tier1Extra:
        "अंदर रखा है: एक गर्मा-गरम चाय बिस्कुट और हाथ से लिखी छोटी सी पर्ची।",

      tier2Title: "डब्बा 2 — स्मार्ट री-डिलीवरी डेस्क",
      tier2Chip: "बीच वाला डब्बा",
      tier2Placeholder: "सही रास्तों की जाँच के लिए पहले डब्बे के बाद इसे खोलें।",
      matchFound: "सही मंज़िल मिल गई! क्या भैया आपको वहाँ पहुँचा दें?",
      matchConfidence: "आपके पते से मिलता-जुलता सबसे सही रास्ता:",
      noMatch:
        "माफ़ कीजिए, इस पर्ची पर कोई मिलता-जुलता घर नंबर नहीं मिला। ये हमारे असली पते हैं:",
      fallbackHomeNote: "आप हमेशा मुख्य पेज पर लौट सकते हैं:",
      routeLabels: {
        "/": "होम",
        "/about": "हमारे बारे में",
        "/projects": "प्रोजेक्ट्स",
        "/contact": "संपर्क"
      },

      tier3Title: "डब्बा 3 — डिलीवरी की मुहर",
      tier3Chip: "ऊपरी डब्बा",
      tier3Placeholder: "आख़िरी मुहर लगाने के लिए सबसे ऊपर वाला डब्बा खोलें।",
      tier3Stamp: "पुनः डिलीवरी तैयार • मुहर लगी",
      tier3Message: "डिलीवरी पूरी हुई! भैया की तरफ़ से आपका दिन शुभ हो!",
      tier3Sub:
        "ऊपर ताज़ा गेंदे की पंखुड़ियाँ और शुभकामनाएँ रखी हैं। आगे जाने के लिए ऊपर दिए बटन या सुझाए गए लिंक चुनें।",

      mouseTitle: "गुप्त मुहर मिली: चटनी चोर चूहा!",
      mouseMessage:
        "चूँ-चूँ! नन्हा मिर्ची चूहा पुदीने की चटनी की खुशबू सूँघकर पोटली के पीछे बैठ गया था।",
      konamiTitle: "सुनहरा भैया वीआईपी पास अनलॉक!",
      konamiMessage:
        "गज़ब! आपकी गुप्त कुंजी क्रम कमाल की है — भैया की ओर से गेंदे के फूलों की सलामी।",

      announceTier1: "डब्बा 1 खुल गया। भैया ने माफ़ी माँगी है। अब डब्बा 2 खुल सकता है।",
      announceTier2Match: "डब्बा 2 खुल गया। एक सही मिलता-जुलता पता मिला है। अब डब्बा 3 खुल सकता है।",
      announceTier2NoMatch: "डब्बा 2 खुल गया। कोई सटीक मिलान नहीं मिला, असली पते दिखाए गए हैं। अब डब्बा 3 खुल सकता है।",
      announceTier3: "डब्बा 3 खुल गया। डिलीवरी पूरी हुई! फ़ोकस होम बटन पर आ गया है।",
      announceLocked2: "डब्बा 2 अभी बंद है। कृपया पहले नीचे डब्बा 1 खोलें।",
      announceLocked3: "डब्बा 3 अभी बंद है। कृपया पहले नीचे के डब्बे क्रम से खोलें।",
      announceAlreadyOpen: "यह डब्बा पहले ही खुल चुका है।",
      announceReset: "डब्बा फिर से पैक हो गया है। तीनों डब्बे बंद हैं और डब्बा 1 तैयार है।",
      announceLang: "भाषा हिन्दी में बदल दी गई है।",
      announceSoundOn: "ध्वनि प्रभाव चालू कर दिए गए हैं।",
      announceSoundOff: "ध्वनि प्रभाव बंद कर दिए गए हैं।",
      announceMouse: "गुप्त खोज: कपड़े की पोटली के पीछे नन्हा मसाला चूहा मिला।",
      announceKonami: "गुप्त कीबोर्ड पास अनलॉक हो गया!"
    },

    kn: {
      docTitle: "404: ಈ ಡಬ್ಬಾ ತಪ್ಪು ವಿಳಾಸಕ್ಕೆ ಬಂದಿದೆ — ಡಬ್ಬಾ ಡೆಲಿವರಿ",
      brandName: "ಡಬ್ಬಾ ಡೆಲಿವರಿ ಸಂಸ್ಥೆ",
      brandSub: "ಸರಿಯಾದ ದಾರಿಯ ಹುಡುಕಾಟ • ಆಫ್-ಬೈ-ಒನ್ ಸೇವೆ",
      statusLost: "ವಿಳಾಸ ಪರಿಶೀಲನೆ: 404",
      statusOffline: "ಆಫ್‌ಲೈನ್ ಮೋಡ್: ಕ್ಯಾಶ್ಡ್ 404",
      offlineBanner:
        "ನೀವು ಈಗ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿರುವಿರಿ. ಭೈಯಾ ತಮ್ಮ ಬ್ಯಾಕಪ್ ಕ್ಯಾರಿಯರ್‌ನಿಂದ ಈ 404 ಡಬ್ಬಾವನ್ನು ತಂದಿದ್ದಾರೆ.",
      kicker: "HTTP 404 • ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ",
      heading: "404: ಈ ಡಬ್ಬಾ ತಪ್ಪು ವಿಳಾಸಕ್ಕೆ ತಲುಪಿದೆ.",
      subtitle:
        "ನೀವು ಕೇಳಿದ ಪುಟ ಇಲ್ಲಿಲ್ಲ. ನಮ್ಮ ಡೆಲಿವರಿ ಭೈಯಾ ವಿಳಾಸವನ್ನು ಒಂದು ಅಂಕಿ ತಪ್ಪಾಗಿ ಓದಿದ್ದಾರೆ ಎನಿಸುತ್ತದೆ. ಕ್ಷಮಿಸಿ!",
      homeBtn: "ಮುಖಪುಟಕ್ಕೆ ಕರೆದೊಯ್ಯಿರಿ",
      backBtn: "ಹಿಂದಕ್ಕೆ ಹೋಗಿ",
      soundOff: "ಶಬ್ದ: ಆಫ್",
      soundOn: "ಶಬ್ದ: ಆನ್",
      soundAriaOff: "ಶಬ್ದ ಪರಿಣಾಮಗಳು ಆಫ್ ಆಗಿವೆ. ಆನ್ ಮಾಡಲು ಒತ್ತಿರಿ.",
      soundAriaOn: "ಶಬ್ದ ಪರಿಣಾಮಗಳು ಆನ್ ಆಗಿವೆ. ಮ್ಯೂಟ್ ಮಾಡಲು ಒತ್ತಿರಿ.",
      soundPromptOff: "ಮುದ್ದಾದ ಸ್ಟೀಲ್ ಡಬ್ಬಾ ಮತ್ತು ಸೈಕಲ್ ಗಂಟೆ ಶಬ್ದ ಬೇಕೇ?",
      soundPromptOn: "ಡಬ್ಬಾ ಶಬ್ದ ಮತ್ತು ಸೈಕಲ್ ಗಂಟೆ ಆನ್ ಆಗಿದೆ!",
      soundPromptBtnOff: "ಶಬ್ದ ಆನ್ ಮಾಡಿ",
      soundPromptBtnOn: "ಶಬ್ದ ನಿಲ್ಲಿಸಿ",
      unpackHint: "ಕೆಳಗಿನಿಂದ ಮೇಲಕ್ಕೆ 3 ಹಂತಗಳನ್ನು ಒಂದೊಂದಾಗಿ ತೆರೆಯಿರಿ ↑",
      tagCaption: "ಡೆಲಿವರಿ ಟ್ಯಾಗ್ • ಕೇಳಿದ ವಿಳಾಸ",
      progressLabel: "ತೆರೆದ ಹಂತಗಳು:",
      resetBtn: "ಮತ್ತೆ ಪ್ಯಾಕ್ ಮಾಡಿ",
      bhaiyaAlt:
        "ಡೆಲಿವರಿ ಟೋಪಿ ಧರಿಸಿ ಕೈಯಲ್ಲಿ n-1 ಚೀಟಿ ಹಿಡಿದು ನಗುತ್ತಿರುವ ಸ್ನೇಹಪರ ಡೆಲಿವರಿ ಭೈಯಾ",
      mouseAriaLabel:
        "ಟಿಫಿನ್ ಬಟ್ಟೆ ಚೀಲದ ಹಿಂದೆ ಅಡಗಿರುವ ಪುಟ್ಟ ಮಸಾಲೆ ಇಲಿ. ರಹಸ್ಯ ನೋಡಲು ಒತ್ತಿರಿ.",
      mouseTag: "ಇಣುಕು!",

      tier1Name: "ಹಂತ 1: ಕ್ಷಮಾಪಣೆ ಚೀಟಿ",
      tier2Name: "ಹಂತ 2: ಸರಿಯಾದ ದಾರಿ",
      tier3Name: "ಹಂತ 3: ಡೆಲಿವರಿ ಪೂರ್ಣ",
      stateReady: "ತೆರೆಯಲು ಒತ್ತಿರಿ",
      stateLocked: "ಲಾಕ್ ಆಗಿದೆ — ಮೊದಲು ಕೆಳಗಿನದನ್ನು ತೆರೆಯಿರಿ",
      stateOpened: "ತೆರೆಯಲಾಗಿದೆ",

      tier1Title: "ಹಂತ 1 — ಭೈಯಾರ ಕ್ಷಮಾಪಣೆ ಪತ್ರ",
      tier1Chip: "ಕೆಳಗಿನ ಡಬ್ಬಾ",
      tier1Placeholder: "ಭೈಯಾರ ಸಂದೇಶವನ್ನು ಓದಲು ಕೆಳಗಿನ ಹಂತವನ್ನು ತೆರೆಯಿರಿ.",
      tier1Note:
        "\"ಅಯ್ಯೋ! ವಿಳಾಸ ಒಂದು ಅಂಕಿ ತಪ್ಪಾಯಿತು. ಬೀದಿ 0 ದಿಂದ ಶುರುವಾಗಿತ್ತು, ನಾನು 1 ರಿಂದ ಎಣಿಸಿದೆ. ದಯವಿಟ್ಟು ಕ್ಷಮಿಸಿ!\"",
      tier1Extra:
        "ಒಳಗೆ ಇರುವುದು: ಒಂದು ಬಿಸಿ ಮಸಾಲೆ ಚಹಾ ಬಿಸ್ಕತ್ ಮತ್ತು ಕೈಬರಹದ ಕ್ಷಮಾಪಣೆ ಚೀಟಿ.",

      tier2Title: "ಹಂತ 2 — ಸ್ಮಾರ್ಟ್ ಮರು-ಡೆಲಿವರಿ",
      tier2Chip: "ಮಧ್ಯದ ಡಬ್ಬಾ",
      tier2Placeholder: "ಸರಿಯಾದ ದಾರಿಯನ್ನು ನೋಡಲು ಹಂತ 1 ರ ನಂತರ ಇದನ್ನು ತೆರೆಯಿರಿ.",
      matchFound: "ನಿಮ್ಮ ಗಮ್ಯಸ್ಥಾನ ಸಿಕ್ಕಿದೆ! ಅಲ್ಲಿಗೆ ತಲುಪಿಸಲೇ?",
      matchConfidence: "ನಿಮ್ಮ ವಿಳಾಸಕ್ಕೆ ಹತ್ತಿರವಿರುವ ಸರಿಯಾದ ಪುಟ:",
      noMatch:
        "ಕ್ಷಮಿಸಿ, ಆ ಚೀಟಿಯಲ್ಲಿ ಹೊಂದುವ ಮನೆ ಸಂಖ್ಯೆ ಸಿಗಲಿಲ್ಲ. ಬದಲಾಗಿ ನಮ್ಮ ನಿಜವಾದ ತಾಣಗಳು ಇಲ್ಲಿವೆ:",
      fallbackHomeNote: "ನೀವು ಯಾವಾಗಲೂ ಮುಖಪುಟಕ್ಕೆ ಮರಳಬಹುದು:",
      routeLabels: {
        "/": "ಮುಖಪುಟ",
        "/about": "ನಮ್ಮ ಬಗ್ಗೆ",
        "/projects": "ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು",
        "/contact": "ಸಂಪರ್ಕ"
      },

      tier3Title: "ಹಂತ 3 — ಡೆಲಿವರಿ ದೃಢೀಕರಣ",
      tier3Chip: "ಮೇಲಿನ ಡಬ್ಬಾ",
      tier3Placeholder: "ಅಂತಿಮ ಮುದ್ರೆ ಹಾಕಲು ಮೇಲಿನ ಹಂತವನ್ನು ಕೊನೆಯಲ್ಲಿ ತೆರೆಯಿರಿ.",
      tier3Stamp: "ಮರು-ಡೆಲಿವರಿ ಸಿದ್ಧ • ಮುದ್ರೆ ಒತ್ತಲಾಗಿದೆ",
      tier3Message: "ಯಶಸ್ವಿಯಾಗಿ ತಲುಪಿಸಲಾಗಿದೆ! ನಿಮ್ಮ ದಿನ ಶುಭವಾಗಿರಲಿ ಎಂದು ಭೈಯಾ ಹಾರೈಸುತ್ತಾರೆ!",
      tier3Sub:
        "ತಾಜಾ ಚೆಂಡು ಹೂವಿನ ದಳಗಳು ಮತ್ತು ಶುಭಾಶಯಗಳು ಮೇಲಿವೆ. ಮುಂದುವರಿಯಲು ಮೇಲಿನ ಬಟನ್‌ಗಳು ಅಥವಾ ಲಿಂಕ್ ಬಳಸಿ.",

      mouseTitle: "ರಹಸ್ಯ ಮುದ್ರೆ ಸಿಕ್ಕಿತು: ಚಟ್ನಿ ಕಳ್ಳ ಇಲಿ!",
      mouseMessage:
        "ಕೀಚ್! ಪುಟ್ಟ ಮಿರ್ಚಿ ಇಲಿ ಪುದೀನ ಚಟ್ನಿ ಹುಡುಕಿಕೊಂಡು ಬಟ್ಟೆ ಚೀಲದ ಹಿಂದೆ ಅಡಗಿತ್ತು.",
      konamiTitle: "ಗೋಲ್ಡನ್ ಭೈಯಾ ವಿಐಪಿ ಪಾಸ್ ಅನ್‌ಲಾಕ್!",
      konamiMessage:
        "ರಹಸ್ಯ ಕೀಲಿ ಕ್ರಮ ಯಶಸ್ವಿಯಾಗಿದೆ! ನಿಮ್ಮ ಕೀಬೋರ್ಡ್ ಚತುರತೆಗೆ ಭೈಯಾರ ಸಲಾಂ ಮತ್ತು ಹೂಮಳೆ.",

      announceTier1: "ಹಂತ 1 ತೆರೆಯಲಾಗಿದೆ. ಭೈಯಾ ಕ್ಷಮೆ ಕೇಳಿದ್ದಾರೆ. ಹಂತ 2 ಈಗ ಲಭ್ಯವಿದೆ.",
      announceTier2Match: "ಹಂತ 2 ತೆರೆಯಲಾಗಿದೆ. ಹೊಂದುವ ವಿಳಾಸ ಸಿಕ್ಕಿದೆ. ಹಂತ 3 ಈಗ ಲಭ್ಯವಿದೆ.",
      announceTier2NoMatch: "ಹಂತ 2 ತೆರೆಯಲಾಗಿದೆ. ನಿಖರ ಹೊಂದಾಣಿಕೆ ಸಿಗಲಿಲ್ಲ; ಲಭ್ಯವಿರುವ ಪುಟಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ. ಹಂತ 3 ಈಗ ಲಭ್ಯವಿದೆ.",
      announceTier3: "ಹಂತ 3 ತೆರೆಯಲಾಗಿದೆ. ಡೆಲಿವರಿ ಪೂರ್ಣಗೊಂಡಿದೆ! ಫೋಕಸ್ ಮುಖಪುಟ ಬಟನ್‌ಗೆ ಬದಲಾಗಿದೆ.",
      announceLocked2: "ಹಂತ 2 ಲಾಕ್ ಆಗಿದೆ. ದಯವಿಟ್ಟು ಮೊದಲು ಕೆಳಗಿನ ಹಂತ 1 ಅನ್ನು ತೆರೆಯಿರಿ.",
      announceLocked3: "ಹಂತ 3 ಲಾಕ್ ಆಗಿದೆ. ದಯವಿಟ್ಟು ಮೊದಲು ಕೆಳಗಿನ ಹಂತಗಳನ್ನು ಕ್ರಮವಾಗಿ ತೆರೆಯಿರಿ.",
      announceAlreadyOpen: "ಈ ಹಂತವನ್ನು ಈಗಾಗಲೇ ತೆರೆಯಲಾಗಿದೆ.",
      announceReset: "ಡಬ್ಬಾವನ್ನು ಮತ್ತೆ ಪ್ಯಾಕ್ ಮಾಡಲಾಗಿದೆ. ಎಲ್ಲಾ ಮೂರು ಹಂತಗಳು ಮುಚ್ಚಿವೆ; ಹಂತ 1 ಸಿದ್ಧವಾಗಿದೆ.",
      announceLang: "ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ.",
      announceSoundOn: "ಶಬ್ದ ಪರಿಣಾಮಗಳನ್ನು ಆನ್ ಮಾಡಲಾಗಿದೆ.",
      announceSoundOff: "ಶಬ್ದ ಪರಿಣಾಮಗಳನ್ನು ಮ್ಯೂಟ್ ಮಾಡಲಾಗಿದೆ.",
      announceMouse: "ರಹಸ್ಯ ಪತ್ತೆಯಾಗಿದೆ: ಬಟ್ಟೆ ಚೀಲದ ಹಿಂದೆ ಪುಟ್ಟ ಮಸಾಲೆ ಇಲಿ ಕಂಡಿದೆ.",
      announceKonami: "ರಹಸ್ಯ ಕೀಬೋರ್ಡ್ ಪಾಸ್ ಅನ್‌ಲಾಕ್ ಆಗಿದೆ!"
    }
  };

  global.DABBA_TRANSLATIONS = TRANSLATIONS;
})(window);
