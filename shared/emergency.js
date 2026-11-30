export const SUPPORTED_LANGUAGES = [
  'English',
  'Hindi',
  'Telugu',
  'Tamil',
  'Kannada',
  'Malayalam',
];

const EMERGENCY_TERMS = [
  // English acute warning terms
  'chest pain',
  'chest pressure',
  'chest tightness',
  'crushing chest pain',
  'heart attack',
  'cardiac arrest',
  'difficulty breathing',
  'trouble breathing',
  'hard to breathe',
  'shortness of breath',
  "can't breathe",
  'cant breathe',
  'cannot breathe',
  'unable to breathe',
  'not able to breathe',
  'not breathing',
  'stopped breathing',
  'breathless',
  'choking',
  'unconscious',
  'loss of consciousness',
  'fainted',
  'passed out',
  'not waking up',
  'severe bleeding',
  'heavy bleeding',
  'bleeding heavily',
  'coughing up blood',
  'vomiting blood',
  'stroke',
  'face drooping',
  'arm weakness',
  'slurred speech',
  'severe allergic',
  'anaphylaxis',
  'throat swelling',
  'tongue swelling',
  'seizure',
  'seizures',
  'suicidal',
  'self-harm',
  'self harm',
  'suicide',
  'overdose',

  // Telugu
  'హృదయాఘాతం',
  'చాతి నొప్పి',
  'ఛాతి నొప్పి',
  'గుండె నొప్పి',
  'ఛాతిలో ఒత్తిడి',
  'శ్వాస తీసుకోవడం కష్టం',
  'శ్వాస తీసుకోవడంలో ఇబ్బంది',
  'శ్వాస అందడం లేదు',
  'శ్వాస అందడం',
  'ఊపిరి ఆడడం లేదు',
  'శ్వాస ఆడటం లేదు',
  'స్పృహ లేదు',
  'తీవ్రమైన అలెర్జీ',
  'తీవ్ర అలెర్జీ',
  'గొంతు వాపు',
  'నాలుక వాపు',
  'స్పృహ తప్పి',
  'అపస్మారక',
  'తీవ్రమైన రక్తస్రావం',
  'ఎక్కువ రక్తస్రావం',
  'రక్తం వాంతులు',
  'పక్షవాతం',
  'ముఖం వాలిపోవడం',
  'మాట్లాడలేకపోవడం',
  'మూర్ఛ',
  'ఆత్మహత్య',
  'స్వీయహాని',

  // Hindi
  'सीने में दर्द',
  'छाती में दर्द',
  'छाती में दबाव',
  'सीने में दबाव',
  'दिल का दौरा',
  'सांस लेने में कठिनाई',
  'सांस लेने में दिक्कत',
  'सांस फूलना',
  'सांस नहीं आ रही',
  'सांस नहीं ले पा रहा',
  'सांस नहीं ले पा रही',
  'सांस रुक',
  'बेहोश',
  'होश नहीं',
  'अधिक रक्तस्राव',
  'भारी रक्तस्राव',
  'खून की उल्टी',
  'लकवा',
  'चेहरा टेढ़ा',
  'बोलने में कठिनाई',
  'दौरा',
  'दौरे',
  'गंभीर एलर्जी',
  'गले में सूजन',
  'जीभ में सूजन',
  'आत्महत्या',
  'खुद को नुकसान',

  // Tamil
  'மாரடைப்பு',
  'மார்பு வலி',
  'நெஞ்சு வலி',
  'மார்பில் அழுத்தம்',
  'மூச்சு விட முடியவில்லை',
  'மூச்சு விடுவதில் சிரமம்',
  'மூச்சு திணறல்',
  'மூச்சுத் திணறல்',
  'சுவாசிக்க முடியவில்லை',
  'மயக்கம்',
  'நினைவிழப்பு',
  'கடுமையான இரத்தப்போக்கு',
  'அதிக இரத்தப்போக்கு',
  'இரத்த வாந்தி',
  'கடுமையான ஒவ்வாமை',
  'தொண்டை வீக்கம்',
  'நாக்கு வீக்கம்',
  'பக்கவாதம்',
  'வலிப்பு',
  'தற்கொலை',

  // Kannada
  'ಎದೆ ನೋವು',
  'ಎದೆ ಒತ್ತಡ',
  'ಹೃದಯಾಘಾತ',
  'ಉಸಿರಾಟದ ತೊಂದರೆ',
  'ಉಸಿರಾಡಲು ಕಷ್ಟ',
  'ಉಸಿರಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ',
  'ಉಸಿರುಗಟ್ಟುವಿಕೆ',
  'ಪ್ರಜ್ಞೆ ತಪ್ಪಿ',
  'ಪ್ರಜ್ಞೆ ತಪ್ಪಿದೆ',
  'ಅಚೇತನ',
  'ತೀವ್ರ ರಕ್ತಸ್ರಾವ',
  'ಹೆಚ್ಚಿನ ರಕ್ತಸ್ರಾವ',
  'ರಕ್ತ ವಾಂತಿ',
  'ಪಾರ್ಶ್ವವಾಯು',
  'ಮಾತನಾಡಲು ಕಷ್ಟ',
  'ಸೆಳವು',
  'ತೀವ್ರ ಅಲರ್ಜಿ',
  'ಗಂಟಲು ಊತ',
  'ಆತ್ಮಹತ್ಯೆ',

  // Malayalam
  'ഹൃദയാഘാതം',
  'നെഞ്ചുവേദന',
  'നെഞ്ചിൽ സമ്മർദ്ദം',
  'ശ്വാസംമുട്ടൽ',
  'ശ്വാസം മുട്ടുന്നു',
  'ശ്വസിക്കാൻ ബുദ്ധിമുട്ട്',
  'ശ്വാസം എടുക്കാൻ കഴിയുന്നില്ല',
  'ബോധരഹിത',
  'ബോധം നഷ്ടപ്പെട്ടു',
  'ബോധം കെട്ടു',
  'കഠിനമായ രക്തസ്രാവം',
  'അമിത രക്തസ്രാവം',
  'രക്തം ഛർദ്ദിക്കുന്നു',
  'പക്ഷാഘാതം',
  'സംസാരിക്കാൻ ബുദ്ധിമുട്ട്',
  'അപസ്മാരം',
  'ഗുരുതര അലർജി',
  'തൊണ്ട വീക്കം',
  'ആത്മഹത്യ',
];

const EMERGENCY_NOTICES = {
  English:
    'Possible emergency warning signs detected. Call 112 in India or local emergency services immediately, or go to the nearest emergency room. Do not wait for AI guidance. Keyword matching is a safety helper, not a verified clinical triage system.',
  Hindi:
    'संभावित आपातकालीन संकेत मिले हैं। भारत में तुरंत 112 या स्थानीय आपातकालीन सेवा पर कॉल करें, या नजदीकी आपातकालीन विभाग जाएँ। AI उत्तर की प्रतीक्षा न करें। कीवर्ड जांच केवल सुरक्षा सहायता है, सत्यापित चिकित्सकीय ट्रायज प्रणाली नहीं।',
  Telugu:
    'అత్యవసర సంకేతాలు ఉండవచ్చు. భారతదేశంలో వెంటనే 112కు లేదా స్థానిక అత్యవసర సేవలకు కాల్ చేయండి, లేదా సమీప అత్యవసర విభాగానికి వెళ్లండి. AI సమాధానం కోసం వేచి ఉండవద్దు. కీవర్డ్ గుర్తింపు వైద్యపరంగా ధృవీకరించిన ట్రయేజ్ వ్యవస్థ కాదు.',
  Tamil:
    'அவசர அறிகுறிகள் இருக்கலாம். இந்தியாவில் உடனடியாக 112 அல்லது உள்ளூர் அவசர சேவையை அழைக்கவும், அல்லது அருகிலுள்ள அவசர சிகிச்சைப் பிரிவுக்குச் செல்லவும். AI பதிலுக்காகக் காத்திருக்க வேண்டாம். குறிச்சொல் பொருத்தம் மருத்துவ ரீதியாகச் சரிபார்க்கப்பட்ட அவசர மதிப்பீட்டு முறை அல்ல.',
  Kannada:
    'ತುರ್ತು ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳು ಇರಬಹುದು. ಭಾರತದಲ್ಲಿ ತಕ್ಷಣ 112 ಅಥವಾ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ, ಅಥವಾ ಹತ್ತಿರದ ತುರ್ತು ಚಿಕಿತ್ಸಾ ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ. AI ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ. ಕೀವರ್ಡ್ ಗುರುತಿಸುವಿಕೆ ಪರಿಶೀಲಿತ ವೈದ್ಯಕೀಯ ಟ್ರಯೇಜ್ ವ್ಯವಸ್ಥೆಯಲ್ಲ.',
  Malayalam:
    'അടിയന്തര മുന്നറിയിപ്പ് ലക്ഷണങ്ങൾ ഉണ്ടാകാം. ഇന്ത്യയിൽ ഉടൻ 112-ലോ പ്രാദേശിക അടിയന്തര സേവനത്തിലോ വിളിക്കുക, അല്ലെങ്കിൽ അടുത്തുള്ള അത്യാഹിത വിഭാഗത്തിലേക്ക് പോകുക. AI മറുപടിക്കായി കാത്തിരിക്കരുത്. കീവേഡ് പരിശോധന അംഗീകൃത ക്ലിനിക്കൽ ട്രയേജ് സംവിധാനമല്ല.',
};

const CLAUSE_SPLIT_REGEX =
  /[.,;!?\n]+|\b(?:but|however|although|yet|except|while)\b|(?:\s+(?:కానీ|लेकिन|परंतु|ஆனால்|ಆದರೆ|പക്ഷേ)\s+)/i;

const EN_LEADING_NEGATION_REGEX =
  /\b(?:no|not|without|never|denies|denied|deny|negative\s+for|ruled?\s+out|none\s+of|haven't\s+had|have\s+not\s+had|don't\s+have|do\s+not\s+have|neither|nor|family\s+history\s+of)(?:\s+(?:any|a|an|the|signs?\s+of|history\s+of|symptoms?\s+of|or))*\s*$/i;

const INDIC_TRAILING_NEGATION_REGEX =
  /^\s*(?:లేదు|కాదు|नहीं|नहीं है|இல்லை|ಇಲ್ಲ|ഇല്ല)(?:[\s.,;!?]|$)/;

const ASCII_TERM_REGEX = /^[a-z0-9\s'-]+$/;

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

const COMPILED_TERMS = EMERGENCY_TERMS.map((rawTerm) => {
  const term = normalizeText(rawTerm);
  const isAscii = ASCII_TERM_REGEX.test(term);
  const pattern = isAscii
    ? new RegExp(`(^|[^a-z0-9])${escapeRegex(term)}(?=$|[^a-z0-9])`, 'i')
    : null;
  return { term, isAscii, pattern };
});

function findMatchInClause(clause, compiled) {
  if (compiled.isAscii) {
    const match = compiled.pattern.exec(clause);
    if (!match) return null;
    const prefixLen = match[1] ? match[1].length : 0;
    const start = match.index + prefixLen;
    const end = start + compiled.term.length;
    return { start, end };
  }
  const idx = clause.indexOf(compiled.term);
  if (idx === -1) return null;
  return { start: idx, end: idx + compiled.term.length };
}

function isNegatedInClause(clause, match, isAscii) {
  const before = clause.slice(0, match.start);
  const after = clause.slice(match.end);

  if (isAscii) {
    // Allow brief connectors between negation and target term (e.g. "no chest pain or shortness of breath")
    const recentWindow = before.slice(-48);
    if (EN_LEADING_NEGATION_REGEX.test(recentWindow)) {
      return true;
    }
    if (/\b(?:no|without|neither|nor)\b[^.;!?]{0,36}\bor\s*$/i.test(before)) {
      return true;
    }
    return false;
  }

  return INDIC_TRAILING_NEGATION_REGEX.test(after);
}

export function detectEmergency(text) {
  if (typeof text !== 'string' || !text.trim()) return false;
  const normalized = normalizeText(text);
  const clauses = normalized
    .split(CLAUSE_SPLIT_REGEX)
    .map((c) => c.trim())
    .filter(Boolean);

  for (const clause of clauses) {
    for (const compiled of COMPILED_TERMS) {
      const match = findMatchInClause(clause, compiled);
      if (match && !isNegatedInClause(clause, match, compiled.isAscii)) {
        return true;
      }
    }
  }
  return false;
}

export function getEmergencyNotice(language) {
  return EMERGENCY_NOTICES[language] || EMERGENCY_NOTICES.English;
}
