import { Language } from './types';

// Simple dictionary implementation.
// In a real app, this would be loaded from a robust i18n library.

type TranslationKey = 
  | 'welcome' 
  | 'dailyTip' 
  | 'income' 
  | 'expense' 
  | 'balance' 
  | 'goals' 
  | 'score' 
  | 'learn' 
  | 'home' 
  | 'addIncome' 
  | 'addExpense' 
  | 'save'
  | 'cancel'
  | 'category'
  | 'amount'
  | 'date'
  | 'source'
  | 'nudgeExpense'
  | 'nudgeGoal'
  | 'nudgeTrack'
  | 'sanchayScoreTitle'
  | 'doingWell'
  | 'needsImprovement'
  | 'weeklyAction'
  | 'studentCreditCard'
  | 'chhathFund'
  | 'remittanceTip'
  | 'profile'
  | 'editProfile'
  | 'microSip'
  | 'startSip'
  | 'sipDesc'
  | 'builtBy'
  | 'designedBy';

export const translations: Record<Language, Record<TranslationKey, string>> = {
  [Language.ENGLISH]: {
    welcome: "Namaste",
    dailyTip: "Small savings today, big dreams tomorrow.",
    income: "Income",
    expense: "Expense",
    balance: "Balance",
    goals: "Goals",
    score: "Score",
    learn: "Learn",
    home: "Home",
    addIncome: "Add Income",
    addExpense: "Add Expense",
    save: "Save",
    cancel: "Cancel",
    category: "Category",
    amount: "Amount (₹)",
    date: "Date",
    source: "Source",
    nudgeExpense: "Expenses are high this month. Should we set a small savings goal?",
    nudgeGoal: "Target is close! Save extra this week to reach it.",
    nudgeTrack: "Forgot to note income/expenses today?",
    sanchayScoreTitle: "Sanchay Score",
    doingWell: "What you are doing well",
    needsImprovement: "What can improve",
    weeklyAction: "Action for this week",
    studentCreditCard: "Bihar Student Credit Card Planning",
    chhathFund: "Chhath Puja Fund",
    remittanceTip: "Divide remittance into 3 parts: Needs, Savings, Emergency.",
    profile: "Profile",
    editProfile: "Edit Details",
    microSip: "Chotu Savings (Micro SIP)",
    startSip: "Start Daily Savings",
    sipDesc: "Save small amounts daily automatically.",
    builtBy: "Built by Harsh Sawarn",
    designedBy: "Designed by Baishnavi Kumari"
  },
  [Language.HINDI]: {
    welcome: "नमस्ते",
    dailyTip: "आज की छोटी बचत, कल के बड़े सपने।",
    income: "आमदनी",
    expense: "खर्चा",
    balance: "बचत/शेष",
    goals: "लक्ष्य",
    score: "स्कोर",
    learn: "सीखें",
    home: "होम",
    addIncome: "आमदनी जोड़ें",
    addExpense: "खर्चा जोड़ें",
    save: "सेव करें",
    cancel: "रद्द करें",
    category: "किस चीज़ का खर्चा?",
    amount: "राशि (₹)",
    date: "तारीख",
    source: "साधन",
    nudgeExpense: "इस महीने खर्चा ज्यादा है, एक छोटा सेविंग लक्ष्य सेट करें?",
    nudgeGoal: "टारगेट पास आ रहा है! इस हफ्ते थोड़ा ज्यादा बचाएं।",
    nudgeTrack: "आज का हिसाब लिखना भूल गए क्या?",
    sanchayScoreTitle: "संचय स्कोर",
    doingWell: "आप क्या अच्छा कर रहे हैं",
    needsImprovement: "क्या सुधार सकता है",
    weeklyAction: "इस हफ्ते का एक काम",
    studentCreditCard: "बिहार स्टूडेंट क्रेडिट कार्ड योजना",
    chhathFund: "छठ पूजा फंड",
    remittanceTip: "बाहर से आए पैसे को 3 हिस्सों में बांटें: जरूरत, बचत, और इमरजेंसी।",
    profile: "प्रोफाइल",
    editProfile: "विवरण बदलें",
    microSip: "छोटू बचत (SIP)",
    startSip: "रोज़ाना बचत शुरू करें",
    sipDesc: "हर दिन थोड़ी राशि अपने आप जमा करें।",
    builtBy: "निर्माता: हर्ष सवर्ण",
    designedBy: "डिज़ाइन: वैष्णवी कुमारी"
  },
  [Language.MAITHILI]: {
    welcome: "प्रणाम",
    dailyTip: "आइ क तनी बचत, काल्ह क बड़का सपना।",
    income: "आमदनी",
    expense: "खर्चा",
    balance: "शेष",
    goals: "लक्ष्य",
    score: "स्कोर",
    learn: "सीखू",
    home: "घर",
    addIncome: "आमदनी जोड़ू",
    addExpense: "खर्चा जोड़ू",
    save: "जमा करू",
    cancel: "रद्द करू",
    category: "कथी में खर्चा?",
    amount: "राशि (₹)",
    date: "दिनांक",
    source: "साधन",
    nudgeExpense: "ई महीना खर्चा बेसी भेल, तनी बचत करब?",
    nudgeGoal: "समय बीतल जा रहल अछि, तनी और बचाउ।",
    nudgeTrack: "आइ क हिसाब-किताब नै लिखलौं?",
    sanchayScoreTitle: "संचय स्कोर",
    doingWell: "की निक भ रहल अछि",
    needsImprovement: "की सुधारल जा सकैत अछि",
    weeklyAction: "ई सप्ताह क एक काज",
    studentCreditCard: "बिहार स्टूडेंट क्रेडिट कार्ड योजना",
    chhathFund: "छठ पूजा फंड",
    remittanceTip: "पैसा के ३ भाग में बांटू।",
    profile: "प्रोफाइल",
    editProfile: "विवरण बदलू",
    microSip: "छोटका बचत (SIP)",
    startSip: "रोज बचत शुरू करू",
    sipDesc: "हर दिन तनी-मनी जमा करू।",
    builtBy: "हर्ष सवर्ण द्वारा निर्मित",
    designedBy: "वैष्णवी कुमारी द्वारा डिज़ाइन कयल गेल"
  },
  [Language.BHOJPURI]: {
    welcome: "गोर लगनी",
    dailyTip: "आज के तनी सा बचत, काल के बड़का सपना।",
    income: "कमाई",
    expense: "खर्चा",
    balance: "बचत",
    goals: "सपना",
    score: "स्कोर",
    learn: "सीखीं",
    home: "घर",
    addIncome: "कमाई जोड़ीं",
    addExpense: "खर्चा जोड़ीं",
    save: "जमा करीं",
    cancel: "हटा दीं",
    category: "का चीज में खर्चा?",
    amount: "पइसा (₹)",
    date: "तारीख",
    source: "काहां से आइल?",
    nudgeExpense: "ई महीना खर्चा जादे बा, तनी बचत करब?",
    nudgeGoal: "समय आ गइल बा, तनी अउर बचाईं।",
    nudgeTrack: "आज के हिसाब ना लिखनी का?",
    sanchayScoreTitle: "संचय स्कोर",
    doingWell: "रउआ का नीमन करत बानी",
    needsImprovement: "का सुधार हो सकेला",
    weeklyAction: "ई हफ्ता के काम",
    studentCreditCard: "क्रेडिट कार्ड योजना",
    chhathFund: "छठ पूजा फंड",
    remittanceTip: "पइसा के 3 हिस्सा करीं।",
    profile: "प्रोफाइल",
    editProfile: "विवरण बदलीं",
    microSip: "छोटका बचत (SIP)",
    startSip: "रोज बचत शुरू करीं",
    sipDesc: "रोज तनी-तनी जमा करीं।",
    builtBy: "हर्ष सवर्ण बनावले बाड़न",
    designedBy: "वैष्णवी कुमारी डिजाइन कइले बाड़ी"
  },
  [Language.MAGAHI]: {
    welcome: "प्रणाम",
    dailyTip: "आज के तनी बचत, काल के सपना।",
    income: "आमदनी",
    expense: "खर्चा",
    balance: "बचत",
    goals: "लक्ष्य",
    score: "स्कोर",
    learn: "सीखी",
    home: "होम",
    addIncome: "जोड़अ",
    addExpense: "खर्चा जोड़अ",
    save: "सेव करअ",
    cancel: "हटा द",
    category: "कथी में खर्चा?",
    amount: "पइसा (₹)",
    date: "तारीख",
    source: "साधन",
    nudgeExpense: "खर्चा ज्यादा है, तनी बचत करअ।",
    nudgeGoal: "लक्ष्य नजदीक है।",
    nudgeTrack: "हिसाब न लिखलअ?",
    sanchayScoreTitle: "संचय स्कोर",
    doingWell: "का ठीक है",
    needsImprovement: "का सुधार सकअ ह",
    weeklyAction: "ई हफ्ता के काम",
    studentCreditCard: "स्टूडेंट क्रेडिट कार्ड",
    chhathFund: "छठ पूजा फंड",
    remittanceTip: "पैसा के 3 हिस्सा करअ।",
    profile: "प्रोफाइल",
    editProfile: "बदलअ",
    microSip: "छोटू बचत",
    startSip: "रोज बचत",
    sipDesc: "रोज जमा करअ।",
    builtBy: "हर्ष सवर्ण द्वारा",
    designedBy: "वैष्णवी कुमारी द्वारा"
  }
};

export const getTranslation = (lang: Language, key: TranslationKey): string => {
  return translations[lang][key] || translations[Language.ENGLISH][key];
};