import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { detectEmergency, getEmergencyNotice } from '../shared/emergency.js';
import './style.css';

const LANGS = {
  en: 'English',
  te: 'తెలుగు',
  hi: 'हिन्दी',
  ta: 'தமிழ்',
  kn: 'ಕನ್ನಡ',
  ml: 'മലയാളം',
};

const API_LANGUAGES = {
  en: 'English',
  te: 'Telugu',
  hi: 'Hindi',
  ta: 'Tamil',
  kn: 'Kannada',
  ml: 'Malayalam',
};

const SPEECH_LANGUAGES = {
  en: 'en-IN',
  te: 'te-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
};

const MAX_SYMPTOMS_CHARS = 2000;
const MAX_DURATION_CHARS = 120;
const MAX_CONTEXT_CHARS = 500;

const COPY = {
  en: {
    welcome: 'Your voice. Your care.',
    intro: 'A simple, multilingual way to capture symptoms and prepare for a conversation with a healthcare professional.',
    start: 'Start consultation',
    language: 'Choose your language',
    safety: 'Sanjeevani is an information assistant, not a doctor. It cannot diagnose or prescribe.',
    heroBadge: 'Cursor-ready for Wispr Flow & browser speech',
    prompt: 'Tell us what you are experiencing',
    type: 'Click here and dictate with Wispr Flow, use the browser mic, or type symptoms…',
    send: 'Continue',
    listen: 'Browser microphone',
    stop: 'Stop listening',
    listeningStatus: 'Listening via browser…',
    tapToStart: 'Built-in browser voice input',
    sample: 'Try demo example',
    questions: 'A few follow-up questions',
    duration: 'How long have you had these symptoms?',
    durationPlaceholder: 'e.g. since yesterday / 2 days',
    severity: 'How severe do they feel?',
    additional: 'Any other symptoms or details to add?',
    additionalPlaceholder: 'Optional: triggers, fever reading, sleep or appetite changes',
    medicalHistory: 'Medical history',
    medicalHistoryPlaceholder: 'Optional: existing conditions (e.g. diabetes, high BP, asthma)',
    medicines: 'Current medicines',
    medicinesPlaceholder: 'Optional: medicines or supplements you currently take',
    allergies: 'Allergies',
    allergiesPlaceholder: 'Optional: medicine, food, or environmental allergies',
    optionalTag: 'Optional',
    mild: 'Mild',
    moderate: 'Moderate',
    severe: 'Severe',
    generate: 'Generate consultation summary',
    summary: 'Patient consultation summary',
    patientSummary: 'Patient symptom summary',
    guidance: 'AI-generated health information',
    copy: 'Copy summary',
    copying: 'Copying…',
    copySuccess: 'Summary copied successfully!',
    copyFailure: 'Unable to copy summary. Please try again.',
    print: 'Print / Save as PDF',
    restart: 'Start new consultation',
    warning: 'Emergency warning',
    emergencyBody:
      'Possible emergency symptoms need immediate medical attention. Call 112 in India or your local emergency number now. Do not wait for AI guidance.',
    demo: 'DEMO MODE',
    consent:
      'Your answers may be sent to the configured AI service for general health information. Do not enter sensitive personal identifiers.',
    back: 'Back',
    next: 'Next',
    noSpeech:
      'Speech recognition may not be available in this browser. Please type instead, or use desktop dictation such as Wispr Flow directly inside this field.',
    dictation: 'External dictation works at your cursor. Browser voice input is also available above.',
    aiUnavailable: 'The AI service could not be reached. The patient summary is still available.',
    aiTimeout: 'The AI request timed out. Your patient summary is still available.',
    loading: 'Gemini is preparing clear, general health information…',
    readGuidance: 'Read guidance aloud',
    stopGuidance: 'Stop reading',
    speechUnavailable: 'Text-to-speech is not available in this browser.',
    notProvided: 'Not provided',
    pageTitle: 'Sanjeevani | Voice-first healthcare intake',
    brandSubtitle: 'Voice-first healthcare intake',
    serviceGeminiWorking: 'GEMINI WORKING',
    serviceGeminiActive: 'GEMINI ACTIVE',
    serviceGeminiReady: 'GEMINI READY',
    serviceDemoReady: 'DEMO MODE READY',
    serviceUnavailable: 'AI UNAVAILABLE',
    serviceIntake: 'HEALTH INTAKE',
    eyebrow: 'VOICE-FIRST HEALTHCARE INTAKE',
    artTitle: 'Speak naturally.',
    artDescription: "Use Wispr Flow or your browser mic—we'll organize what you share.",
    patientIntake: 'Patient intake',
    stepOne: 'STEP 1 · SYMPTOM CAPTURE',
    stepTwo: 'STEP 2 · PATIENT CONTEXT',
    stepThree: 'STEP 3 · CONSULTATION SUMMARY',
    followUp: 'Follow-up details',
    doctorHandoff: 'Doctor handoff',
    speakOrType: 'Use Wispr Flow desktop dictation, browser speech input, or type in your selected language.',
    followUpNote: 'All follow-up fields are optional and patient-reported—never a clinical assessment.',
    summaryReview:
      'Review patient-reported details and AI-generated general information separately before sharing with a healthcare professional.',
    summaryLanguage: 'Selected language',
    summarySymptoms: 'Patient-reported symptoms',
    summaryDuration: 'Duration',
    summarySeverity: 'Severity',
    summaryAdditional: 'Additional details',
    guidanceDescription: 'General health information only—not a medical diagnosis. Review with a qualified healthcare professional.',
    medicalDisclaimer:
      'Medical disclaimer: This is not a diagnosis, prescription, or clinical triage. AI-generated information is not medically verified and must be reviewed by a qualified healthcare professional.',
    doctorSummaryTitle: 'Doctor consultation summary',
    copyPrintDescription:
      'Copy, print, or save as PDF with patient details clearly separated from AI health information.',
    footerIntro: 'Prototype for inclusive multilingual healthcare communication.',
    footerDisclaimer: 'Not medical advice · No diagnosis · Keyword triage is not clinical verification',
    apiEmptyResponse: 'The API returned an empty response. Check the backend service and proxy.',
    apiNonJsonResponse: 'The API returned an unexpected response. Check the backend service and proxy.',
    apiMalformedResponse: 'The API returned an invalid response. Please try again.',
    apiRequestFailed: 'The request could not be completed. Please try again.',
    invalidLanguage: 'The selected language is not supported. Please choose a listed language.',
    unsupportedLanguage: 'The selected language is not supported. Please choose a listed language.',
    invalidSymptoms: 'Enter symptoms between 1 and 2,000 characters.',
    requestTooLarge: 'The request is too large. Please shorten the information and try again.',
    rateLimited: 'Too many requests right now. Please wait a few seconds and try again.',
    patientReported: 'PATIENT-REPORTED DETAILS',
    healthInformation: 'GENERAL HEALTH INFORMATION',
    consultationActions: 'Doctor consultation summary actions',
    responseLanguageMismatch: 'The response did not match the selected language. Please try again.',
    summaryAiTitle: 'GENERAL HEALTH INFORMATION (NOT A DIAGNOSIS)',
    wisprTitle: 'Powered by Wispr Flow',
    wisprSubtitle: 'Speak naturally. Let your voice become clear, structured text.',
    wisprBadge: 'CURSOR-BASED VOICE WORKFLOW',
    wisprStep1Title: '1. Select the field',
    wisprStep1Desc: 'Click inside the symptom input field below to place your cursor.',
    wisprStep2Title: '2. Activate Wispr Flow',
    wisprStep2Desc: 'Press your configured Wispr Flow keyboard shortcut or Flow interface.',
    wisprStep3Title: '3. Speak & review',
    wisprStep3Desc: 'Speak naturally; Wispr Flow inserts text right at your cursor for review.',
    wisprFocusReady: 'Ready for Wispr Flow dictation',
    wisprFocusIdle: 'Click inside the symptom box to focus for Wispr Flow or typing',
    wisprFocusBtn: 'Focus symptom field',
    wisprLangNote:
      "Wispr Flow manages its own transcription-language settings. Sanjeevani's language selector controls the app interface and AI response language.",
    wisprGuideToggle: 'How to use Wispr Flow',
    wisprGuideSteps: [
      'Click the symptoms input field so your cursor is active inside it.',
      'Start Wispr Flow using your configured desktop shortcut or Flow bar.',
      'Speak naturally in your preferred language.',
      'Stop dictation, review or edit the transcribed text, and continue.',
    ],
    wisprWebsiteLink: 'Visit Wispr Flow',
    wisprDocsLink: 'Setup guide',
    wisprExternalLabel: 'Wispr Flow (External desktop voice-to-text)',
    browserMicLabel: 'Browser microphone (Built-in fallback)',
    charactersLabel: 'characters',
    generatedOn: 'Prepared',
    sourceGemini: 'Source: Gemini AI',
    sourceDemo: 'Source: Demo Mode',
  },
  te: {
    welcome: 'మీ మాట. మీ ఆరోగ్యం.',
    intro: 'వైద్యుడితో మాట్లాడటానికి మీ లక్షణాలను మరియు ఆరోగ్య వివరాలను సులభంగా సిద్ధం చేసుకోండి.',
    start: 'సంప్రదింపులు ప్రారంభించండి',
    language: 'మీ భాషను ఎంచుకోండి',
    safety: 'సంజీవని ఆరోగ్య సమాచార సహాయకం మాత్రమే; వైద్యుడు కాదు. ఇది నిర్ధారణ లేదా మందుల సూచనలు ఇవ్వదు.',
    heroBadge: 'Wispr Flow & బ్రౌజర్ వాయిస్ ఇన్‌పుట్‌కు అనుకూలం',
    prompt: 'మీకు ఏమి ఇబ్బందిగా ఉంది?',
    type: 'ఇక్కడ క్లిక్ చేసి Wispr Flow ద్వారా మాట్లాడండి, బ్రౌజర్ మైక్ వాడండి లేదా టైప్ చేయండి…',
    send: 'కొనసాగించండి',
    listen: 'బ్రౌజర్ మైక్రోఫోన్',
    stop: 'వినడం ఆపండి',
    listeningStatus: 'బ్రౌజర్ ద్వారా వింటోంది…',
    tapToStart: 'బ్రౌజర్ అంతర్నిర్మిత వాయిస్ ఇన్‌పుట్',
    sample: 'డెమో ఉదాహరణ ప్రయత్నించండి',
    questions: 'కొన్ని తదుపరి ప్రశ్నలు',
    duration: 'ఈ లక్షణాలు ఎంతకాలంగా ఉన్నాయి?',
    durationPlaceholder: 'ఉదా. నిన్నటి నుండి / 2 రోజులు',
    severity: 'ఇవి ఎంత తీవ్రంగా ఉన్నాయి?',
    additional: 'ఇతర లక్షణాలు లేదా వివరాలు ఉన్నాయా?',
    additionalPlaceholder: 'ఐచ్ఛికం: జ్వరం రీడింగ్, నిద్ర లేదా ఆకలి మార్పులు',
    medicalHistory: 'వైద్య చరిత్ర',
    medicalHistoryPlaceholder: 'ఐచ్ఛికం: ముందుగా ఉన్న సమస్యలు (ఉదా. మధుమేహం, బీపీ, ఆస్తమా)',
    medicines: 'ప్రస్తుతం వాడుతున్న మందులు',
    medicinesPlaceholder: 'ఐచ్ఛికం: మీరు ప్రస్తుతం తీసుకుంటున్న మందులు లేదా సప్లిమెంట్లు',
    allergies: 'అలెర్జీలు',
    allergiesPlaceholder: 'ఐచ్ఛికం: మందులు, ఆహారం లేదా ఇతర అలెర్జీలు',
    optionalTag: 'ఐచ్ఛికం',
    mild: 'తక్కువ',
    moderate: 'మధ్యస్థం',
    severe: 'తీవ్రం',
    generate: 'సంప్రదింపు సారాంశం రూపొందించండి',
    summary: 'వైద్య సంప్రదింపు సారాంశం',
    patientSummary: 'రోగి తెలిపిన లక్షణాలు',
    guidance: 'AI ఆరోగ్య సమాచారం',
    copy: 'సారాంశం కాపీ చేయండి',
    copying: 'కాపీ అవుతోంది…',
    copySuccess: 'సారాంశం విజయవంతంగా కాపీ చేయబడింది!',
    copyFailure: 'సారాంశం కాపీ చేయడం సాధ్యం కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.',
    print: 'ప్రింట్ / PDF గా సేవ్',
    restart: 'కొత్త సంప్రదింపు ప్రారంభించండి',
    warning: 'అత్యవసర హెచ్చరిక',
    emergencyBody:
      'అత్యవసర లక్షణాలు ఉంటే వెంటనే వైద్య సహాయం పొందండి. భారతదేశంలో 112కు లేదా స్థానిక అత్యవసర నంబర్‌కు కాల్ చేయండి. AI సమాధానం కోసం వేచి ఉండవద్దు.',
    demo: 'డెమో మోడ్',
    consent:
      'సాధారణ ఆరోగ్య సమాచారం కోసం మీ సమాధానాలు AI సేవకు పంపబడతాయి. సున్నితమైన వ్యక్తిగత గుర్తింపు వివరాలను నమోదు చేయవద్దు.',
    back: 'వెనక్కి',
    next: 'తదుపరి',
    noSpeech:
      'ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో ఉండకపోవచ్చు. దయచేసి టైప్ చేయండి లేదా Wispr Flow ద్వారా ఈ ఫీల్డ్‌లో డిక్టేట్ చేయండి.',
    dictation: 'బాహ్య డిక్టేషన్ మీ కర్సర్ వద్ద టెక్స్ట్ నమోదు చేస్తుంది. పైనున్న బ్రౌజర్ మైక్ కూడా అందుబాటులో ఉంది.',
    aiUnavailable: 'AI సేవ అందుబాటులో లేదు. రోగి సారాంశం ఇప్పటికీ అందుబాటులో ఉంది.',
    aiTimeout: 'AI అభ్యర్థన సమయం ముగిసింది. మీ రోగి సారాంశం ఇప్పటికీ అందుబాటులో ఉంది.',
    loading: 'Gemini స్పష్టమైన సాధారణ ఆరోగ్య సమాచారాన్ని సిద్ధం చేస్తోంది…',
    readGuidance: 'సమాచారాన్ని వినండి',
    stopGuidance: 'వినడం ఆపండి',
    speechUnavailable: 'ఈ బ్రౌజర్‌లో వచనాన్ని చదివే సదుపాయం అందుబాటులో లేదు.',
    notProvided: 'అందించబడలేదు',
    pageTitle: 'సంజీవని | వాయిస్ ఆధారిత ఆరోగ్య సమాచారం',
    brandSubtitle: 'వాయిస్ ఆధారిత ఆరోగ్య సమాచారం',
    serviceGeminiWorking: 'జెమిని పని చేస్తోంది',
    serviceGeminiActive: 'జెమిని అందుబాటులో ఉంది',
    serviceGeminiReady: 'జెమిని సిద్ధంగా ఉంది',
    serviceDemoReady: 'డెమో మోడ్ సిద్ధం',
    serviceUnavailable: 'AI సేవ అందుబాటులో లేదు',
    serviceIntake: 'ఆరోగ్య సమాచారం',
    eyebrow: 'వాయిస్-ఫస్ట్ ఆరోగ్య సహాయం',
    artTitle: 'సహజంగా మాట్లాడండి.',
    artDescription: 'Wispr Flow లేదా బ్రౌజర్ మైక్ వాడండి—మీ వివరాలను మేము క్రమబద్ధీకరిస్తాము.',
    patientIntake: 'రోగి సమాచారం',
    stepOne: 'దశ 1 · లక్షణాల నమోదు',
    stepTwo: 'దశ 2 · రోగి వివరాలు',
    stepThree: 'దశ 3 · సంప్రదింపు సారాంశం',
    followUp: 'తదుపరి వివరాలు',
    doctorHandoff: 'వైద్యుడికి అందించే సారాంశం',
    speakOrType: 'మీరు ఎంచుకున్న భాషలో Wispr Flow డిక్టేషన్, బ్రౌజర్ మైక్ లేదా టైపింగ్ ఉపయోగించండి.',
    followUpNote: 'ఈ వివరాలన్నీ ఐచ్ఛికం మరియు రోగి తెలిపినవి మాత్రమే; వైద్య పరీక్ష కాదు.',
    summaryReview:
      'వైద్య నిపుణుడితో పంచుకునే ముందు రోగి తెలిపిన వివరాలను, AI సమాచారాన్ని విడివిడిగా పరిశీలించండి.',
    summaryLanguage: 'ఎంచుకున్న భాష',
    summarySymptoms: 'రోగి తెలిపిన లక్షణాలు',
    summaryDuration: 'కాలవ్యవధి',
    summarySeverity: 'తీవ్రత',
    summaryAdditional: 'అదనపు వివరాలు',
    guidanceDescription: 'ఇది సాధారణ సమాచారం మాత్రమే—వైద్య నిర్ధారణ కాదు. అర్హత కలిగిన వైద్య నిపుణుడితో చర్చించండి.',
    medicalDisclaimer:
      'వైద్య గమనిక: ఇది నిర్ధారణ, మందుల సూచన లేదా క్లినికల్ ట్రయేజ్ కాదు. AI సమాచారం వైద్యపరంగా ధృవీకరించబడలేదు; అర్హత కలిగిన వైద్య నిపుణుడితో పరిశీలించండి.',
    doctorSummaryTitle: 'వైద్యుడి సంప్రదింపు సారాంశం',
    copyPrintDescription: 'రోగి వివరాలను AI ఆరోగ్య సమాచారం నుండి వేరుగా చూపిస్తూ కాపీ చేయండి లేదా ప్రింట్/PDF సేవ్ చేయండి.',
    footerIntro: 'అందరికీ బహుభాషా ఆరోగ్య సమాచారాన్ని సులభతరం చేసే నమూనా.',
    footerDisclaimer: 'వైద్య సలహా కాదు · నిర్ధారణ కాదు · కీవర్డ్ తనిఖీ క్లినికల్ ట్రయేజ్ కాదు',
    apiEmptyResponse: 'API నుంచి ఖాళీ సమాధానం వచ్చింది. సర్వర్ మరియు ప్రాక్సీని తనిఖీ చేయండి.',
    apiNonJsonResponse: 'API నుంచి ఊహించని సమాధానం వచ్చింది. సర్వర్ మరియు ప్రాక్సీని తనిఖీ చేయండి.',
    apiMalformedResponse: 'API నుంచి సరైన సమాధానం రాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.',
    apiRequestFailed: 'అభ్యర్థనను పూర్తి చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.',
    invalidLanguage: 'ఎంచుకున్న భాషకు మద్దతు లేదు. జాబితాలోని భాషను ఎంచుకోండి.',
    unsupportedLanguage: 'ఎంచుకున్న భాషకు మద్దతు లేదు. జాబితాలోని భాషను ఎంచుకోండి.',
    invalidSymptoms: 'లక్షణాలను 1 నుంచి 2,000 అక్షరాల మధ్య నమోదు చేయండి.',
    requestTooLarge: 'అభ్యర్థన చాలా పెద్దది. వివరాలను తగ్గించి మళ్లీ ప్రయత్నించండి.',
    rateLimited: 'ప్రస్తుతం చాలా అభ్యర్థనలు వచ్చాయి. దయచేసి కొద్దిసేపు ఆగి మళ్లీ ప్రయత్నించండి.',
    patientReported: 'రోగి తెలిపిన వివరాలు',
    healthInformation: 'సాధారణ ఆరోగ్య సమాచారం',
    consultationActions: 'వైద్య సంప్రదింపు సారాంశం చర్యలు',
    responseLanguageMismatch: 'సమాధానం మీరు ఎంచుకున్న భాషలో లేదు. దయచేసి మళ్లీ ప్రయత్నించండి.',
    summaryAiTitle: 'సాధారణ ఆరోగ్య సమాచారం (వైద్య నిర్ధారణ కాదు)',
    wisprTitle: 'Powered by Wispr Flow',
    wisprSubtitle: 'సహజంగా మాట్లాడండి. మీ మాటలు స్పష్టమైన, క్రమబద్ధమైన వచనంగా మారతాయి.',
    wisprBadge: 'కర్సర్ ఆధారిత వాయిస్ వర్క్‌ఫ్లో',
    wisprStep1Title: '1. ఫీల్డ్‌ను ఎంచుకోండి',
    wisprStep1Desc: 'కర్సర్ ఉంచడానికి కింద ఉన్న లక్షణాల ఇన్‌పుట్ ఫీల్డ్‌పై క్లిక్ చేయండి.',
    wisprStep2Title: '2. Wispr Flow ప్రారంభించండి',
    wisprStep2Desc: 'మీరు సెట్ చేసిన Wispr Flow కీబోర్డ్ షార్ట్‌కట్ లేదా Flow ఇంటర్‌ఫేస్‌ను ఉపయోగించండి.',
    wisprStep3Title: '3. మాట్లాడి పరిశీలించండి',
    wisprStep3Desc: 'సహజంగా మాట్లాడండి; Wispr Flow వచనాన్ని నేరుగా మీ కర్సర్ వద్ద నమోదు చేస్తుంది.',
    wisprFocusReady: 'Wispr Flow డిక్టేషన్ కోసం సిద్ధంగా ఉంది',
    wisprFocusIdle: 'Wispr Flow లేదా టైపింగ్ కోసం లక్షణాల బాక్స్‌లో క్లిక్ చేయండి',
    wisprFocusBtn: 'లక్షణాల ఫీల్డ్ ఎంచుకోండి',
    wisprLangNote:
      'Wispr Flow తన స్వంత ట్రాన్స్‌క్రిప్షన్ భాష సెట్టింగ్‌లను నిర్వహిస్తుంది. సంజీవని భాష ఎంపిక యాప్ ఇంటర్‌ఫేస్ మరియు AI సమాధాన భాషను మాత్రమే నిర్ణయిస్తుంది.',
    wisprGuideToggle: 'Wispr Flow ఎలా ఉపయోగించాలి',
    wisprGuideSteps: [
      'కర్సర్ యాక్టివ్ అయ్యేలా కింద ఉన్న లక్షణాల ఫీల్డ్‌పై క్లిక్ చేయండి.',
      'మీరు సెట్ చేసిన డెస్క్‌టాప్ షార్ట్‌కట్ లేదా Flow బార్ ద్వారా Wispr Flow ప్రారంభించండి.',
      'మీకు నచ్చిన భాషలో సహజంగా మాట్లాడండి.',
      'డిక్టేషన్ ఆపి, వచ్చిన వచనాన్ని సరిచూసుకొని కొనసాగండి.',
    ],
    wisprWebsiteLink: 'Wispr Flow వెబ్‌సైట్',
    wisprDocsLink: 'సెటప్ గైడ్',
    wisprExternalLabel: 'Wispr Flow (బాహ్య డెస్క్‌టాప్ వాయిస్-టు-టెక్స్ట్)',
    browserMicLabel: 'బ్రౌజర్ మైక్రోఫోన్ (అంతర్నిర్మిత ప్రత్యామ్నాయం)',
    charactersLabel: 'అక్షరాలు',
    generatedOn: 'సిద్ధమైన సమయం',
    sourceGemini: 'మూలం: Gemini AI',
    sourceDemo: 'మూలం: డెమో మోడ్',
  },
  hi: {
    welcome: 'आपकी आवाज़. आपकी देखभाल.',
    intro: 'स्वास्थ्य विशेषज्ञ से बातचीत के लिए लक्षण और आवश्यक विवरण आसानी से तैयार करें।',
    start: 'परामर्श शुरू करें',
    language: 'अपनी भाषा चुनें',
    safety: 'संजीवनी स्वास्थ्य जानकारी देने वाला सहायक है, डॉक्टर नहीं। यह निदान या दवा नहीं बताता।',
    heroBadge: 'Wispr Flow और ब्राउज़र वॉइस इनपुट के लिए तैयार',
    prompt: 'आप क्या महसूस कर रहे हैं?',
    type: 'यहाँ क्लिक करके Wispr Flow से बोलें, ब्राउज़र माइक उपयोग करें या लक्षण लिखें…',
    send: 'आगे बढ़ें',
    listen: 'ब्राउज़र माइक्रोफ़ोन',
    stop: 'सुनना बंद करें',
    listeningStatus: 'ब्राउज़र के माध्यम से सुन रहा है…',
    tapToStart: 'ब्राउज़र का अंतर्निहित वॉइस इनपुट',
    sample: 'डेमो उदाहरण देखें',
    questions: 'कुछ अतिरिक्त प्रश्न',
    duration: 'ये लक्षण कितने समय से हैं?',
    durationPlaceholder: 'जैसे: कल से / 2 दिन से',
    severity: 'लक्षण कितने गंभीर हैं?',
    additional: 'कोई अन्य लक्षण या जानकारी?',
    additionalPlaceholder: 'वैकल्पिक: तापमान, ट्रिगर, नींद या भूख में बदलाव',
    medicalHistory: 'चिकित्सा इतिहास',
    medicalHistoryPlaceholder: 'वैकल्पिक: पहले से मौजूद स्थितियाँ (जैसे मधुमेह, उच्च रक्तचाप, अस्थमा)',
    medicines: 'वर्तमान दवाएँ',
    medicinesPlaceholder: 'वैकल्पिक: वर्तमान में ली जा रही दवाएँ या सप्लीमेंट्स',
    allergies: 'एलर्जी',
    allergiesPlaceholder: 'वैकल्पिक: दवा, भोजन या अन्य एलर्जी',
    optionalTag: 'वैकल्पिक',
    mild: 'हल्के',
    moderate: 'मध्यम',
    severe: 'गंभीर',
    generate: 'परामर्श सारांश तैयार करें',
    summary: 'डॉक्टर परामर्श सारांश',
    patientSummary: 'मरीज द्वारा बताए गए लक्षण',
    guidance: 'AI स्वास्थ्य जानकारी',
    copy: 'सारांश कॉपी करें',
    copying: 'कॉपी हो रहा है…',
    copySuccess: 'सारांश सफलतापूर्वक कॉपी हो गया!',
    copyFailure: 'सारांश कॉपी नहीं हो सका। कृपया पुनः प्रयास करें।',
    print: 'प्रिंट / PDF सेव करें',
    restart: 'नया परामर्श शुरू करें',
    warning: 'आपातकालीन चेतावनी',
    emergencyBody:
      'आपातकालीन लक्षणों में तुरंत चिकित्सा सहायता लें। भारत में 112 या अपने स्थानीय आपातकालीन नंबर पर कॉल करें। AI उत्तर की प्रतीक्षा न करें।',
    demo: 'डेमो मोड',
    consent:
      'सामान्य स्वास्थ्य जानकारी के लिए आपके उत्तर कॉन्फ़िगर की गई AI सेवा को भेजे जा सकते हैं। संवेदनशील व्यक्तिगत पहचान दर्ज न करें।',
    back: 'वापस',
    next: 'आगे',
    noSpeech:
      'इस ब्राउज़र में वाक् पहचान उपलब्ध नहीं हो सकती। कृपया टाइप करें या इस फ़ील्ड में Wispr Flow जैसे डेस्कटॉप डिक्टेशन का उपयोग करें।',
    dictation: 'बाहरी डिक्टेशन आपके कर्सर पर टेक्स्ट लिखता है। ब्राउज़र वॉइस इनपुट भी ऊपर उपलब्ध है।',
    aiUnavailable: 'AI सेवा उपलब्ध नहीं है। मरीज का सारांश अभी भी उपलब्ध है।',
    aiTimeout: 'AI अनुरोध का समय समाप्त हो गया। आपका सारांश अभी भी उपलब्ध है।',
    loading: 'Gemini स्पष्ट, सामान्य स्वास्थ्य जानकारी तैयार कर रहा है…',
    readGuidance: 'जानकारी सुनें',
    stopGuidance: 'सुनना बंद करें',
    speechUnavailable: 'इस ब्राउज़र में टेक्स्ट-टू-स्पीच उपलब्ध नहीं है।',
    notProvided: 'उपलब्ध नहीं',
    pageTitle: 'संजीवनी | आवाज़ आधारित स्वास्थ्य जानकारी',
    brandSubtitle: 'आवाज़ आधारित स्वास्थ्य जानकारी',
    serviceGeminiWorking: 'जेमिनी काम कर रहा है',
    serviceGeminiActive: 'जेमिनी सक्रिय',
    serviceGeminiReady: 'जेमिनी तैयार है',
    serviceDemoReady: 'डेमो मोड तैयार',
    serviceUnavailable: 'AI सेवा उपलब्ध नहीं',
    serviceIntake: 'स्वास्थ्य जानकारी',
    eyebrow: 'आवाज़-प्रथम स्वास्थ्य इनटेक',
    artTitle: 'स्वाभाविक रूप से बोलें।',
    artDescription: 'Wispr Flow या ब्राउज़र माइक का उपयोग करें—हम आपकी जानकारी व्यवस्थित करेंगे।',
    patientIntake: 'मरीज की जानकारी',
    stepOne: 'चरण 1 · लक्षण दर्ज करें',
    stepTwo: 'चरण 2 · मरीज का विवरण',
    stepThree: 'चरण 3 · परामर्श सारांश',
    followUp: 'अतिरिक्त विवरण',
    doctorHandoff: 'डॉक्टर के लिए सारांश',
    speakOrType: 'अपनी चुनी हुई भाषा में Wispr Flow डिक्टेशन, ब्राउज़र माइक या टाइपिंग का उपयोग करें।',
    followUpNote: 'ये सभी विवरण वैकल्पिक हैं और मरीज द्वारा बताए गए हैं—चिकित्सकीय आकलन नहीं।',
    summaryReview:
      'स्वास्थ्य विशेषज्ञ से साझा करने से पहले मरीज की जानकारी और AI से मिली जानकारी अलग-अलग देखें।',
    summaryLanguage: 'चुनी गई भाषा',
    summarySymptoms: 'मरीज द्वारा बताए गए लक्षण',
    summaryDuration: 'अवधि',
    summarySeverity: 'गंभीरता',
    summaryAdditional: 'अतिरिक्त जानकारी',
    guidanceDescription: 'यह केवल सामान्य स्वास्थ्य जानकारी है—निदान नहीं। योग्य स्वास्थ्य विशेषज्ञ से सलाह लें।',
    medicalDisclaimer:
      'चिकित्सकीय अस्वीकरण: यह निदान, दवा की पर्ची या क्लिनिकल ट्रायज नहीं है। AI जानकारी चिकित्सकीय रूप से सत्यापित नहीं है; योग्य स्वास्थ्य विशेषज्ञ से इसकी समीक्षा कराएँ।',
    doctorSummaryTitle: 'डॉक्टर परामर्श सारांश',
    copyPrintDescription: 'मरीज की जानकारी और AI स्वास्थ्य जानकारी को स्पष्ट रूप से अलग रखते हुए कॉपी या प्रिंट/PDF करें।',
    footerIntro: 'सभी के लिए बहुभाषी स्वास्थ्य संवाद को आसान बनाने का एक प्रोटोटाइप।',
    footerDisclaimer: 'चिकित्सकीय सलाह नहीं · निदान नहीं · कीवर्ड जांच क्लिनिकल ट्रायज नहीं है',
    apiEmptyResponse: 'API से खाली जवाब मिला। सर्वर और प्रॉक्सी जाँचें।',
    apiNonJsonResponse: 'API से अनपेक्षित जवाब मिला। सर्वर और प्रॉक्सी जाँचें।',
    apiMalformedResponse: 'API से सही जवाब नहीं मिला। कृपया फिर प्रयास करें।',
    apiRequestFailed: 'अनुरोध पूरा नहीं हो सका। कृपया फिर प्रयास करें।',
    invalidLanguage: 'चुनी हुई भाषा समर्थित नहीं है। सूची में से भाषा चुनें।',
    unsupportedLanguage: 'चुनी हुई भाषा समर्थित नहीं है। सूची में से भाषा चुनें।',
    invalidSymptoms: 'लक्षण 1 से 2,000 अक्षरों के बीच दर्ज करें।',
    requestTooLarge: 'अनुरोध बहुत बड़ा है। जानकारी कम करके फिर प्रयास करें।',
    rateLimited: 'अभी बहुत अधिक अनुरोध किए गए हैं। कृपया कुछ सेकंड प्रतीक्षा करके पुनः प्रयास करें।',
    patientReported: 'मरीज द्वारा बताई गई जानकारी',
    healthInformation: 'सामान्य स्वास्थ्य जानकारी',
    consultationActions: 'डॉक्टर परामर्श सारांश के विकल्प',
    responseLanguageMismatch: 'जवाब चुनी हुई भाषा में नहीं है। कृपया फिर प्रयास करें।',
    summaryAiTitle: 'सामान्य स्वास्थ्य जानकारी (निदान नहीं)',
    wisprTitle: 'Powered by Wispr Flow',
    wisprSubtitle: 'स्वाभाविक रूप से बोलें। आपकी आवाज़ स्पष्ट, व्यवस्थित पाठ बन जाती है।',
    wisprBadge: 'कर्सर-आधारित वॉइस वर्कफ़्लो',
    wisprStep1Title: '1. फ़ील्ड चुनें',
    wisprStep1Desc: 'कर्सर रखने के लिए नीचे लक्षण इनपुट फ़ील्ड के अंदर क्लिक करें।',
    wisprStep2Title: '2. Wispr Flow सक्रिय करें',
    wisprStep2Desc: 'अपना निर्धारित Wispr Flow कीबोर्ड शॉर्टकट या Flow इंटरफ़ेस शुरू करें।',
    wisprStep3Title: '3. बोलें और समीक्षा करें',
    wisprStep3Desc: 'स्वाभाविक रूप से बोलें; Wispr Flow सीधे आपके कर्सर पर टेक्स्ट लिखता है।',
    wisprFocusReady: 'Wispr Flow डिक्टेशन के लिए तैयार',
    wisprFocusIdle: 'Wispr Flow या टाइपिंग के लिए लक्षण बॉक्स पर क्लिक करें',
    wisprFocusBtn: 'लक्षण फ़ील्ड पर फ़ोकस करें',
    wisprLangNote:
      'Wispr Flow अपनी स्वयं की ट्रांसक्रिप्शन भाषा सेटिंग प्रबंधित करता है। संजीवनी का भाषा चयनकर्ता केवल ऐप इंटरफ़ेस और AI उत्तर की भाषा तय करता है।',
    wisprGuideToggle: 'Wispr Flow का उपयोग कैसे करें',
    wisprGuideSteps: [
      'नीचे लक्षण फ़ील्ड पर क्लिक करें ताकि आपका कर्सर उसमें सक्रिय हो जाए।',
      'अपने निर्धारित डेस्कटॉप शॉर्टकट या Flow बार से Wispr Flow शुरू करें।',
      'अपनी पसंदीदा भाषा में स्वाभाविक रूप से बोलें।',
      'डिक्टेशन रोकें, लिखे गए पाठ की समीक्षा या संपादन करें और आगे बढ़ें।',
    ],
    wisprWebsiteLink: 'Wispr Flow वेबसाइट',
    wisprDocsLink: 'सेटअप गाइड',
    wisprExternalLabel: 'Wispr Flow (बाहरी डेस्कटॉप वॉइस-टू-टेक्स्ट)',
    browserMicLabel: 'ब्राउज़र माइक्रोफ़ोन (अंतर्निहित विकल्प)',
    charactersLabel: 'अक्षर',
    generatedOn: 'तैयार किया गया',
    sourceGemini: 'स्रोत: Gemini AI',
    sourceDemo: 'स्रोत: डेमो मोड',
  },
  ta: {
    welcome: 'உங்கள் குரல். உங்கள் நலம்.',
    intro: 'சுகாதார நிபுணருடன் பேசுவதற்கான அறிகுறிகளையும் விவரங்களையும் எளிதாகத் தயார் செய்யுங்கள்.',
    start: 'ஆலோசனையைத் தொடங்குங்கள்',
    language: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    safety: 'சஞ்சீவனி சுகாதாரத் தகவல் உதவியாளர்; மருத்துவர் அல்ல. நோயறிதலோ மருந்துப் பரிந்துரையோ வழங்காது.',
    heroBadge: 'Wispr Flow மற்றும் உலாவி குரல் உள்ளீட்டுக்குத் தயார்',
    prompt: 'நீங்கள் என்ன அனுபவிக்கிறீர்கள்?',
    type: 'இங்கே கிளிக் செய்து Wispr Flow மூலம் பேசவும், உலாவி மைக் பயன்படுத்தவும் அல்லது தட்டச்சு செய்யவும்…',
    send: 'தொடரவும்',
    listen: 'உலாவி மைக்ரோஃபோன்',
    stop: 'கேட்பதை நிறுத்து',
    listeningStatus: 'உலாவி மூலம் கேட்கிறது…',
    tapToStart: 'உலாவியின் உள்ளமைந்த குரல் உள்ளீடு',
    sample: 'டெமோ எடுத்துக்காட்டைப் பார்க்கவும்',
    questions: 'சில தொடர்க் கேள்விகள்',
    duration: 'இந்த அறிகுறிகள் எவ்வளவு காலமாக உள்ளன?',
    durationPlaceholder: 'எ.கா. நேற்று முதல் / 2 நாட்களாக',
    severity: 'அறிகுறிகள் எவ்வளவு கடுமையாக உள்ளன?',
    additional: 'வேறு அறிகுறிகள் அல்லது தகவல்கள் உள்ளனவா?',
    additionalPlaceholder: 'விருப்பம்: தூண்டுதல்கள், காய்ச்சல் அளவு, தூக்கம் அல்லது பசி மாற்றம்',
    medicalHistory: 'மருத்துவ வரலாறு',
    medicalHistoryPlaceholder: 'விருப்பம்: முந்தைய நோய்கள் (எ.கா. நீரிழிவு, உயர் இரத்த அழுத்தம், ஆஸ்துமா)',
    medicines: 'தற்போது எடுத்துக்கொள்ளும் மருந்துகள்',
    medicinesPlaceholder: 'விருப்பம்: தற்போது எடுக்கும் மருந்துகள் அல்லது சப்ளிமெண்ட்கள்',
    allergies: 'ஒவ்வாமைகள்',
    allergiesPlaceholder: 'விருப்பம்: மருந்து, உணவு அல்லது பிற ஒவ்வாமைகள்',
    optionalTag: 'விருப்பம்',
    mild: 'லேசானது',
    moderate: 'மிதமானது',
    severe: 'கடுமையானது',
    generate: 'ஆலோசனைச் சுருக்கத்தை உருவாக்கவும்',
    summary: 'மருத்துவர் ஆலோசனைச் சுருக்கம்',
    patientSummary: 'நோயாளர் தெரிவித்த அறிகுறிகள்',
    guidance: 'AI சுகாதாரத் தகவல்',
    copy: 'சுருக்கத்தை நகலெடுக்கவும்',
    copying: 'நகலெடுக்கிறது…',
    copySuccess: 'சுருக்கம் வெற்றிகரமாக நகலெடுக்கப்பட்டது!',
    copyFailure: 'சுருக்கத்தை நகலெடுக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
    print: 'அச்சிடு / PDF ஆகச் சேமி',
    restart: 'புதிய ஆலோசனையைத் தொடங்கு',
    warning: 'அவசர எச்சரிக்கை',
    emergencyBody:
      'அவசர அறிகுறிகள் இருந்தால் உடனடியாக மருத்துவ உதவியைப் பெறுங்கள். இந்தியாவில் 112 அல்லது உங்கள் உள்ளூர் அவசர எண்ணை அழைக்கவும். AI பதிலுக்காகக் காத்திருக்க வேண்டாம்.',
    demo: 'டெமோ முறை',
    consent:
      'பொதுவான சுகாதாரத் தகவலுக்காக உங்கள் பதில்கள் AI சேவைக்கு அனுப்பப்படலாம். முக்கியமான தனிப்பட்ட அடையாள விவரங்களை உள்ளிட வேண்டாம்.',
    back: 'பின்னால்',
    next: 'அடுத்து',
    noSpeech:
      'இந்த உலாவியில் குரல் அறிதல் கிடைக்காமல் இருக்கலாம். தட்டச்சு செய்யவும் அல்லது இந்தப் புலத்தில் Wispr Flow போன்ற டெஸ்க்டாப் குரல் உள்ளீட்டைப் பயன்படுத்தவும்.',
    dictation: 'வெளிப்புற குரல் உள்ளீடு உங்கள் கர்சரில் உரையைச் சேர்க்கும். மேலே உள்ள உலாவி மைக்கும் கிடைக்கிறது.',
    aiUnavailable: 'AI சேவையை அணுக முடியவில்லை. நோயாளர் சுருக்கம் இன்னும் கிடைக்கும்.',
    aiTimeout: 'AI கோரிக்கைக்கான நேரம் முடிந்தது. நோயாளர் சுருக்கம் இன்னும் கிடைக்கும்.',
    loading: 'Gemini தெளிவான, பொதுவான சுகாதாரத் தகவலைத் தயாரிக்கிறது…',
    readGuidance: 'வழிகாட்டலைக் கேளுங்கள்',
    stopGuidance: 'வாசிப்பதை நிறுத்து',
    speechUnavailable: 'இந்த உலாவியில் உரையிலிருந்து குரல் வசதி கிடைக்கவில்லை.',
    notProvided: 'வழங்கப்படவில்லை',
    pageTitle: 'சஞ்சீவனி | குரல் வழி சுகாதாரத் தகவல்',
    brandSubtitle: 'குரல் வழி சுகாதாரத் தகவல்',
    serviceGeminiWorking: 'ஜெமினி செயல்படுகிறது',
    serviceGeminiActive: 'ஜெமினி செயல்பாட்டில் உள்ளது',
    serviceGeminiReady: 'ஜெமினி தயார்',
    serviceDemoReady: 'டெமோ முறை தயார்',
    serviceUnavailable: 'AI சேவை கிடைக்கவில்லை',
    serviceIntake: 'சுகாதாரத் தகவல்',
    eyebrow: 'குரல்-முதல் சுகாதாரத் தகவல் சேகரிப்பு',
    artTitle: 'இயல்பாகப் பேசுங்கள்.',
    artDescription: 'Wispr Flow அல்லது உலாவி மைக்கைப் பயன்படுத்துங்கள்—நீங்கள் பகிர்வதை ஒழுங்குபடுத்துவோம்.',
    patientIntake: 'நோயாளர் தகவல்',
    stepOne: 'படி 1 · அறிகுறிப் பதிவு',
    stepTwo: 'படி 2 · நோயாளர் விவரங்கள்',
    stepThree: 'படி 3 · ஆலோசனைச் சுருக்கம்',
    followUp: 'தொடர் விவரங்கள்',
    doctorHandoff: 'மருத்துவருக்கான சுருக்கம்',
    speakOrType: 'நீங்கள் தேர்ந்தெடுத்த மொழியில் Wispr Flow, உலாவி மைக் அல்லது தட்டச்சு மூலம் உள்ளிடவும்.',
    followUpNote: 'இவை அனைத்தும் விருப்பமான, நோயாளர் தெரிவித்த விவரங்கள்; மருத்துவ மதிப்பீடு அல்ல.',
    summaryReview:
      'சுகாதார நிபுணருடன் பகிர்வதற்கு முன் நோயாளர் தெரிவித்த விவரங்களையும் AI தகவலையும் தனித்தனியாகப் பார்க்கவும்.',
    summaryLanguage: 'தேர்ந்தெடுத்த மொழி',
    summarySymptoms: 'நோயாளர் தெரிவித்த அறிகுறிகள்',
    summaryDuration: 'கால அளவு',
    summarySeverity: 'தீவிரம்',
    summaryAdditional: 'கூடுதல் விவரங்கள்',
    guidanceDescription: 'இது பொதுவான தகவல் மட்டுமே—மருத்துவ நோயறிதல் அல்ல. தகுதியான சுகாதார நிபுணரிடம் ஆலோசிக்கவும்.',
    medicalDisclaimer:
      'மருத்துவப் பொறுப்புத் துறப்பு: இது நோயறிதல், மருந்துப் பரிந்துரை அல்லது மருத்துவ அவசர மதிப்பீடு அல்ல. AI தகவல் மருத்துவ ரீதியாகச் சரிபார்க்கப்படவில்லை; தகுதியான சுகாதார நிபுணரிடம் பரிசீலிக்கவும்.',
    doctorSummaryTitle: 'மருத்துவர் ஆலோசனைச் சுருக்கம்',
    copyPrintDescription: 'நோயாளர் விவரங்களையும் AI சுகாதாரத் தகவலையும் தனித்தனியாக நகலெடுக்கவும் அல்லது அச்சு/PDF செய்யவும்.',
    footerIntro: 'அனைவருக்கும் பன்மொழி சுகாதாரத் தொடர்பை எளிதாக்கும் முன்மாதிரி.',
    footerDisclaimer: 'மருத்துவ ஆலோசனை அல்ல · நோயறிதல் அல்ல · குறிச்சொல் சோதனை மருத்துவ மதிப்பீடு அல்ல',
    apiEmptyResponse: 'API பதில் காலியாக உள்ளது. சேவையகத்தையும் ப்ராக்ஸியையும் சரிபார்க்கவும்.',
    apiNonJsonResponse: 'API எதிர்பாராத பதிலை வழங்கியது. சேவையகத்தையும் ப்ராக்ஸியையும் சரிபார்க்கவும்.',
    apiMalformedResponse: 'API சரியான பதிலை வழங்கவில்லை. மீண்டும் முயற்சிக்கவும்.',
    apiRequestFailed: 'கோரிக்கையை நிறைவேற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
    invalidLanguage: 'தேர்ந்தெடுத்த மொழி ஆதரிக்கப்படவில்லை. பட்டியலில் உள்ள மொழியைத் தேர்ந்தெடுக்கவும்.',
    unsupportedLanguage: 'தேர்ந்தெடுத்த மொழி ஆதரிக்கப்படவில்லை. பட்டியலில் உள்ள மொழியைத் தேர்ந்தெடுக்கவும்.',
    invalidSymptoms: 'அறிகுறிகளை 1 முதல் 2,000 எழுத்துகளுக்குள் உள்ளிடவும்.',
    requestTooLarge: 'கோரிக்கை மிகப் பெரியது. தகவலைச் சுருக்கி மீண்டும் முயற்சிக்கவும்.',
    rateLimited: 'தற்போது அதிக கோரிக்கைகள் வந்துள்ளன. சில வினாடிகள் கழித்து மீண்டும் முயற்சிக்கவும்.',
    patientReported: 'நோயாளர் தெரிவித்த விவரங்கள்',
    healthInformation: 'பொதுவான சுகாதாரத் தகவல்',
    consultationActions: 'மருத்துவர் ஆலோசனைச் சுருக்கச் செயல்கள்',
    responseLanguageMismatch: 'பதில் தேர்ந்தெடுத்த மொழியில் இல்லை. மீண்டும் முயற்சிக்கவும்.',
    summaryAiTitle: 'பொதுவான சுகாதாரத் தகவல் (நோயறிதல் அல்ல)',
    wisprTitle: 'Powered by Wispr Flow',
    wisprSubtitle: 'இயல்பாகப் பேசுங்கள். உங்கள் குரல் தெளிவான, கட்டமைக்கப்பட்ட உரையாக மாறட்டும்.',
    wisprBadge: 'கர்சர் அடிப்படையிலான குரல் செயல்முறை',
    wisprStep1Title: '1. புலத்தைத் தேர்ந்தெடுக்கவும்',
    wisprStep1Desc: 'உங்கள் கர்சரை வைக்க கீழே உள்ள அறிகுறிப் புலத்தில் கிளிக் செய்யவும்.',
    wisprStep2Title: '2. Wispr Flow ஐ இயக்கவும்',
    wisprStep2Desc: 'உங்கள் அமைத்த Wispr Flow குறுக்குவழி விசை அல்லது Flow இடைமுகத்தைப் பயன்படுத்தவும்.',
    wisprStep3Title: '3. பேசி சரிபார்க்கவும்',
    wisprStep3Desc: 'இயல்பாகப் பேசுங்கள்; Wispr Flow உங்கள் கர்சரில் உரையை நேரடியாகச் சேர்க்கும்.',
    wisprFocusReady: 'Wispr Flow குரல் உள்ளீட்டுக்குத் தயார்',
    wisprFocusIdle: 'Wispr Flow அல்லது தட்டச்சுக்கு அறிகுறிப் பெட்டியில் கிளிக் செய்யவும்',
    wisprFocusBtn: 'அறிகுறிப் புலத்தைத் தேர்ந்தெடு',
    wisprLangNote:
      'Wispr Flow தனது சொந்த குரல்-எழுத்து மொழி அமைப்புகளை நிர்வகிக்கிறது. சஞ்சீவனியின் மொழித் தேர்வு செயலி மற்றும் AI பதிலின் மொழியை மட்டுமே தீர்மானிக்கிறது.',
    wisprGuideToggle: 'Wispr Flow எப்படிப் பயன்படுத்துவது',
    wisprGuideSteps: [
      'கர்சர் செயலில் இருக்க கீழே உள்ள அறிகுறிப் புலத்தில் கிளிக் செய்யவும்.',
      'உங்கள் டெஸ்க்டாப் குறுக்குவழி அல்லது Flow பட்டை மூலம் Wispr Flow ஐத் தொடங்கவும்.',
      'நீங்கள் விரும்பும் மொழியில் இயல்பாகப் பேசுங்கள்.',
      'குரல் உள்ளீட்டை நிறுத்தி, உரையைச் சரிபார்த்து அல்லது திருத்தித் தொடரவும்.',
    ],
    wisprWebsiteLink: 'Wispr Flow இணையதளம்',
    wisprDocsLink: 'அமைவு வழிகாட்டி',
    wisprExternalLabel: 'Wispr Flow (வெளிப்புற டெஸ்க்டாப் குரல்-உரை)',
    browserMicLabel: 'உலாவி மைக்ரோஃபோன் (உள்ளமைந்த மாற்று)',
    charactersLabel: 'எழுத்துக்கள்',
    generatedOn: 'தயாரிக்கப்பட்டது',
    sourceGemini: 'மூலம்: Gemini AI',
    sourceDemo: 'மூலம்: டெமோ முறை',
  },
  kn: {
    welcome: 'ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಆರೈಕೆ.',
    intro: 'ಆರೋಗ್ಯ ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಲು ಬೇಕಾದ ಲಕ್ಷಣಗಳು ಮತ್ತು ವಿವರಗಳನ್ನು ಸುಲಭವಾಗಿ ಸಿದ್ಧಪಡಿಸಿ.',
    start: 'ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ',
    language: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    safety: 'ಸಂಜೀವನಿ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಸಹಾಯಕ ಮಾತ್ರ; ವೈದ್ಯರಲ್ಲ. ಇದು ರೋಗನಿರ್ಣಯ ಅಥವಾ ಔಷಧ ಸೂಚನೆ ನೀಡುವುದಿಲ್ಲ.',
    heroBadge: 'Wispr Flow ಮತ್ತು ಬ್ರೌಸರ್ ಧ್ವನಿ-ಟೈಪಿಂಗ್‌ಗೆ ಸಿದ್ಧ',
    prompt: 'ನಿಮಗೆ ಏನು ತೊಂದರೆಯಾಗುತ್ತಿದೆ?',
    type: 'ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ Wispr Flow ಮೂಲಕ ಮಾತನಾಡಿ, ಬ್ರೌಸರ್ ಮೈಕ್ ಬಳಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ…',
    send: 'ಮುಂದುವರಿಸಿ',
    listen: 'ಬ್ರೌಸರ್ ಮೈಕ್ರೋಫೋನ್',
    stop: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    listeningStatus: 'ಬ್ರೌಸರ್ ಮೂಲಕ ಕೇಳುತ್ತಿದೆ…',
    tapToStart: 'ಬ್ರೌಸರ್ ಅಂತರ್ನಿರ್ಮಿತ ಧ್ವನಿ ಇನ್‌ಪುಟ್',
    sample: 'ಡೆಮೊ ಉದಾಹರಣೆ ನೋಡಿ',
    questions: 'ಕೆಲವು ಮುಂದಿನ ಪ್ರಶ್ನೆಗಳು',
    duration: 'ಈ ಲಕ್ಷಣಗಳು ಎಷ್ಟು ಸಮಯದಿಂದ ಇವೆ?',
    durationPlaceholder: 'ಉದಾ. ನಿನ್ನೆಯಿಂದ / 2 ದಿನಗಳಿಂದ',
    severity: 'ಲಕ್ಷಣಗಳು ಎಷ್ಟು ತೀವ್ರವಾಗಿವೆ?',
    additional: 'ಬೇರೆ ಲಕ್ಷಣಗಳು ಅಥವಾ ವಿವರಗಳಿವೆಯೇ?',
    additionalPlaceholder: 'ಐಚ್ಛಿಕ: ಜ್ವರದ ಅಳತೆ, ನಿದ್ರೆ ಅಥವಾ ಹಸಿವಿನ ಬದಲಾವಣೆಗಳು',
    medicalHistory: 'ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ',
    medicalHistoryPlaceholder: 'ಐಚ್ಛಿಕ: ಹಿಂದಿನ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳು (ಉದಾ. ಮಧುಮೇಹ, ಅಧಿಕ ರಕ್ತದೊತ್ತಡ, ಅಸ್ತಮಾ)',
    medicines: 'ಪ್ರಸ್ತುತ ತೆಗೆದುಕೊಳ್ಳುತ್ತಿರುವ ಔಷಧಿಗಳು',
    medicinesPlaceholder: 'ಐಚ್ಛಿಕ: ಪ್ರಸ್ತುತ ಸೇವಿಸುತ್ತಿರುವ ಔಷಧಿಗಳು ಅಥವಾ ಸಪ್ಲಿಮೆಂಟ್‌ಗಳು',
    allergies: 'ಅಲರ್ಜಿಗಳು',
    allergiesPlaceholder: 'ಐಚ್ಛಿಕ: ಔಷಧಿ, ಆಹಾರ ಅಥವಾ ಇತರ ಅಲರ್ಜಿಗಳು',
    optionalTag: 'ಐಚ್ಛಿಕ',
    mild: 'ಸೌಮ್ಯ',
    moderate: 'ಮಧ್ಯಮ',
    severe: 'ತೀವ್ರ',
    generate: 'ಸಮಾಲೋಚನೆ ಸಾರಾಂಶ ರಚಿಸಿ',
    summary: 'ವೈದ್ಯರ ಸಮಾಲೋಚನೆ ಸಾರಾಂಶ',
    patientSummary: 'ರೋಗಿಯು ತಿಳಿಸಿದ ಲಕ್ಷಣಗಳು',
    guidance: 'AI ಆರೋಗ್ಯ ಮಾಹಿತಿ',
    copy: 'ಸಾರಾಂಶವನ್ನು ನಕಲಿಸಿ',
    copying: 'ನಕಲಿಸಲಾಗುತ್ತಿದೆ…',
    copySuccess: 'ಸಾರಾಂಶವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನಕಲಿಸಲಾಗಿದೆ!',
    copyFailure: 'ಸಾರಾಂಶವನ್ನು ನಕಲಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    print: 'ಮುದ್ರಿಸಿ / PDF ಉಳಿಸಿ',
    restart: 'ಹೊಸ ಸಮಾಲೋಚನೆ ಪ್ರಾರಂಭಿಸಿ',
    warning: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ',
    emergencyBody:
      'ತುರ್ತು ಲಕ್ಷಣಗಳಿದ್ದರೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ. ಭಾರತದಲ್ಲಿ 112 ಅಥವಾ ನಿಮ್ಮ ಸ್ಥಳೀಯ ತುರ್ತು ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ. AI ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ.',
    demo: 'ಡೆಮೊ ಮೋಡ್',
    consent:
      'ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿಗಾಗಿ ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿದ AI ಸೇವೆಗೆ ಕಳುಹಿಸಬಹುದು. ಸೂಕ್ಷ್ಮ ವೈಯಕ್ತಿಕ ಗುರುತಿನ ವಿವರಗಳನ್ನು ನಮೂದಿಸಬೇಡಿ.',
    back: 'ಹಿಂದಕ್ಕೆ',
    next: 'ಮುಂದೆ',
    noSpeech:
      'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲದಿರಬಹುದು. ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಈ ಕ್ಷೇತ್ರದಲ್ಲಿ Wispr Flow ನಂತಹ ಡೆಸ್ಕ್‌ಟಾಪ್ ಡಿಕ್ಟೇಶನ್ ಬಳಸಿ.',
    dictation: 'ಬಾಹ್ಯ ಡಿಕ್ಟೇಶನ್ ನಿಮ್ಮ ಕರ್ಸರ್ ಸ್ಥಾನದಲ್ಲಿ ಪಠ್ಯವನ್ನು ಸೇರಿಸುತ್ತದೆ. ಬ್ರೌಸರ್ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಕೂಡ ಮೇಲಿದೆ.',
    aiUnavailable: 'AI ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ. ರೋಗಿಯ ಸಾರಾಂಶ ಇನ್ನೂ ಲಭ್ಯವಿದೆ.',
    aiTimeout: 'AI ವಿನಂತಿಯ ಸಮಯ ಮೀರಿದೆ. ರೋಗಿಯ ಸಾರಾಂಶ ಇನ್ನೂ ಲಭ್ಯವಿದೆ.',
    loading: 'Gemini ಸ್ಪಷ್ಟವಾದ ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ…',
    readGuidance: 'ಮಾಹಿತಿಯನ್ನು ಕೇಳಿ',
    stopGuidance: 'ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    speechUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಪಠ್ಯವನ್ನು ಧ್ವನಿಯಾಗಿ ಓದುವ ಸೌಲಭ್ಯವಿಲ್ಲ.',
    notProvided: 'ನೀಡಿಲ್ಲ',
    pageTitle: 'ಸಂಜೀವನಿ | ಧ್ವನಿ ಆಧಾರಿತ ಆರೋಗ್ಯ ಮಾಹಿತಿ',
    brandSubtitle: 'ಧ್ವನಿ ಆಧಾರಿತ ಆರೋಗ್ಯ ಮಾಹಿತಿ',
    serviceGeminiWorking: 'ಜೆಮಿನಿ ಕಾರ್ಯನಿರತವಾಗಿದೆ',
    serviceGeminiActive: 'ಜೆಮಿನಿ ಸಕ್ರಿಯವಾಗಿದೆ',
    serviceGeminiReady: 'ಜೆಮಿನಿ ಸಿದ್ಧವಾಗಿದೆ',
    serviceDemoReady: 'ಡೆಮೊ ಮೋಡ್ ಸಿದ್ಧ',
    serviceUnavailable: 'AI ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ',
    serviceIntake: 'ಆರೋಗ್ಯ ಮಾಹಿತಿ',
    eyebrow: 'ಧ್ವನಿ-ಪ್ರಥಮ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಸಂಗ್ರಹ',
    artTitle: 'ಸಹಜವಾಗಿ ಮಾತನಾಡಿ.',
    artDescription: 'Wispr Flow ಅಥವಾ ಬ್ರೌಸರ್ ಮೈಕ್ ಬಳಸಿ—ನೀವು ಹಂಚಿಕೊಳ್ಳುವುದನ್ನು ನಾವು ಕ್ರಮಬದ್ಧಗೊಳಿಸುತ್ತೇವೆ.',
    patientIntake: 'ರೋಗಿಯ ಮಾಹಿತಿ',
    stepOne: 'ಹಂತ 1 · ಲಕ್ಷಣಗಳ ದಾಖಲೆ',
    stepTwo: 'ಹಂತ 2 · ರೋಗಿಯ ವಿವರಗಳು',
    stepThree: 'ಹಂತ 3 · ಸಮಾಲೋಚನೆ ಸಾರಾಂಶ',
    followUp: 'ಹೆಚ್ಚುವರಿ ವಿವರಗಳು',
    doctorHandoff: 'ವೈದ್ಯರಿಗೆ ನೀಡುವ ಸಾರಾಂಶ',
    speakOrType: 'ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ Wispr Flow ಡಿಕ್ಟೇಶನ್, ಬ್ರೌಸರ್ ಮೈಕ್ ಅಥವಾ ಟೈಪಿಂಗ್ ಬಳಸಿ.',
    followUpNote: 'ಈ ಎಲ್ಲಾ ವಿವರಗಳು ಐಚ್ಛಿಕವಾಗಿದ್ದು ರೋಗಿ ತಿಳಿಸಿದವು ಮಾತ್ರ; ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನವಲ್ಲ.',
    summaryReview:
      'ಆರೋಗ್ಯ ತಜ್ಞರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳುವ ಮೊದಲು ರೋಗಿಯ ವಿವರಗಳು ಮತ್ತು AI ಮಾಹಿತಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
    summaryLanguage: 'ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆ',
    summarySymptoms: 'ರೋಗಿಯು ತಿಳಿಸಿದ ಲಕ್ಷಣಗಳು',
    summaryDuration: 'ಅವಧಿ',
    summarySeverity: 'ತೀವ್ರತೆ',
    summaryAdditional: 'ಹೆಚ್ಚುವರಿ ವಿವರಗಳು',
    guidanceDescription: 'ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ—ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ. ಅರ್ಹ ಆರೋಗ್ಯ ತಜ್ಞರೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.',
    medicalDisclaimer:
      'ವೈದ್ಯಕೀಯ ಸೂಚನೆ: ಇದು ರೋಗನಿರ್ಣಯ, ಔಷಧಿ ಚೀಟಿ ಅಥವಾ ಕ್ಲಿನಿಕಲ್ ಟ್ರಯೇಜ್ ಅಲ್ಲ. AI ಮಾಹಿತಿ ವೈದ್ಯಕೀಯವಾಗಿ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ; ಅರ್ಹ ಆರೋಗ್ಯ ತಜ್ಞರೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.',
    doctorSummaryTitle: 'ವೈದ್ಯರ ಸಮಾಲೋಚನೆ ಸಾರಾಂಶ',
    copyPrintDescription: 'ರೋಗಿಯ ವಿವರಗಳನ್ನು AI ಆರೋಗ್ಯ ಮಾಹಿತಿಯಿಂದ ಪ್ರತ್ಯೇಕವಾಗಿ ನಕಲಿಸಿ ಅಥವಾ ಮುದ್ರಿಸಿ/PDF ಉಳಿಸಿ.',
    footerIntro: 'ಎಲ್ಲರಿಗೂ ಬಹುಭಾಷಾ ಆರೋಗ್ಯ ಸಂವಹನವನ್ನು ಸುಲಭಗೊಳಿಸುವ ಮಾದರಿ.',
    footerDisclaimer: 'ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ · ರೋಗನಿರ್ಣಯವಲ್ಲ · ಕೀವರ್ಡ್ ಪರಿಶೀಲನೆ ಕ್ಲಿನಿಕಲ್ ಟ್ರಯೇಜ್ ಅಲ್ಲ',
    apiEmptyResponse: 'API ಖಾಲಿ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿದೆ. ಸರ್ವರ್ ಮತ್ತು ಪ್ರಾಕ್ಸಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    apiNonJsonResponse: 'API ಅನಿರೀಕ್ಷಿತ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿದೆ. ಸರ್ವರ್ ಮತ್ತು ಪ್ರಾಕ್ಸಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
    apiMalformedResponse: 'API ಸರಿಯಾದ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    apiRequestFailed: 'ವಿನಂತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    invalidLanguage: 'ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಗೆ ಬೆಂಬಲವಿಲ್ಲ. ಪಟ್ಟಿಯಲ್ಲಿರುವ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    unsupportedLanguage: 'ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಗೆ ಬೆಂಬಲವಿಲ್ಲ. ಪಟ್ಟಿಯಲ್ಲಿರುವ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    invalidSymptoms: 'ಲಕ್ಷಣಗಳನ್ನು 1 ರಿಂದ 2,000 ಅಕ್ಷರಗಳೊಳಗೆ ನಮೂದಿಸಿ.',
    requestTooLarge: 'ವಿನಂತಿ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ. ಮಾಹಿತಿಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    rateLimited: 'ಈಗ ಹಲವಾರು ವಿನಂತಿಗಳಿವೆ. ದಯವಿಟ್ಟು ಕೆಲವು ಸೆಕೆಂಡ್ ಕಾದು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    patientReported: 'ರೋಗಿಯು ತಿಳಿಸಿದ ವಿವರಗಳು',
    healthInformation: 'ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ',
    consultationActions: 'ವೈದ್ಯರ ಸಮಾಲೋಚನೆ ಸಾರಾಂಶದ ಆಯ್ಕೆಗಳು',
    responseLanguageMismatch: 'ಪ್ರತಿಕ್ರಿಯೆ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    summaryAiTitle: 'ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ (ರೋಗನಿರ್ಣಯವಲ್ಲ)',
    wisprTitle: 'Powered by Wispr Flow',
    wisprSubtitle: 'ಸಹಜವಾಗಿ ಮಾತನಾಡಿ. ನಿಮ್ಮ ಧ್ವನಿ ಸ್ಪಷ್ಟ, ಕ್ರಮಬದ್ಧ ಪಠ್ಯವಾಗಲಿ.',
    wisprBadge: 'ಕರ್ಸರ್ ಆಧಾರಿತ ಧ್ವನಿ ಕಾರ್ಯವಿಧಾನ',
    wisprStep1Title: '1. ಕ್ಷೇತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    wisprStep1Desc: 'ನಿಮ್ಮ ಕರ್ಸರ್ ಇರಿಸಲು ಕೆಳಗಿನ ಲಕ್ಷಣಗಳ ಇನ್‌ಪುಟ್ ಕ್ಷೇತ್ರದೊಳಗೆ ಕ್ಲಿಕ್ ಮಾಡಿ.',
    wisprStep2Title: '2. Wispr Flow ಸಕ್ರಿಯಗೊಳಿಸಿ',
    wisprStep2Desc: 'ನೀವು ಹೊಂದಿಸಿರುವ Wispr Flow ಕೀಬೋರ್ಡ್ ಶಾರ್ಟ್‌ಕಟ್ ಅಥವಾ Flow ಇಂಟರ್‌ಫೇಸ್ ಬಳಸಿ.',
    wisprStep3Title: '3. ಮಾತನಾಡಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ',
    wisprStep3Desc: 'ಸಹಜವಾಗಿ ಮಾತನಾಡಿ; Wispr Flow ನಿಮ್ಮ ಕರ್ಸರ್‌ನಲ್ಲಿಯೇ ಪಠ್ಯವನ್ನು ಸೇರಿಸುತ್ತದೆ.',
    wisprFocusReady: 'Wispr Flow ಡಿಕ್ಟೇಶನ್‌ಗೆ ಸಿದ್ಧವಾಗಿದೆ',
    wisprFocusIdle: 'Wispr Flow ಅಥವಾ ಟೈಪಿಂಗ್‌ಗಾಗಿ ಲಕ್ಷಣಗಳ ಬಾಕ್ಸ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ',
    wisprFocusBtn: 'ಲಕ್ಷಣಗಳ ಕ್ಷೇತ್ರವನ್ನು ಫೋಕಸ್ ಮಾಡಿ',
    wisprLangNote:
      'Wispr Flow ತನ್ನದೇ ಆದ ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಷನ್ ಭಾಷಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ. ಸಂಜೀವನಿಯ ಭಾಷಾ ಆಯ್ಕೆಯು ಆ್ಯಪ್ ಮತ್ತು AI ಪ್ರತಿಕ್ರಿಯೆಯ ಭಾಷೆಯನ್ನು ಮಾತ್ರ ನಿರ್ಧರಿಸುತ್ತದೆ.',
    wisprGuideToggle: 'Wispr Flow ಬಳಸುವುದು ಹೇಗೆ',
    wisprGuideSteps: [
      'ನಿಮ್ಮ ಕರ್ಸರ್ ಸಕ್ರಿಯವಾಗಲು ಕೆಳಗಿನ ಲಕ್ಷಣಗಳ ಕ್ಷೇತ್ರವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.',
      'ನಿಮ್ಮ ಡೆಸ್ಕ್‌ಟಾಪ್ ಶಾರ್ಟ್‌ಕಟ್ ಅಥವಾ Flow ಬಾರ್ ಬಳಸಿ Wispr Flow ಪ್ರಾರಂಭಿಸಿ.',
      'ನಿಮ್ಮ ಆಯ್ಕೆಯ ಭಾಷೆಯಲ್ಲಿ ಸಹಜವಾಗಿ ಮಾತನಾಡಿ.',
      'ಡಿಕ್ಟೇಶನ್ ನಿಲ್ಲಿಸಿ, ಪಠ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ತಿದ್ದುಪಡಿ ಮಾಡಿ ಮುಂದುವರಿಯಿರಿ.',
    ],
    wisprWebsiteLink: 'Wispr Flow ವೆಬ್‌ಸೈಟ್',
    wisprDocsLink: 'ಸೆಟಪ್ ಮಾರ್ಗದರ್ಶಿ',
    wisprExternalLabel: 'Wispr Flow (ಬಾಹ್ಯ ಡೆಸ್ಕ್‌ಟಾಪ್ ಧ್ವನಿ-ಪಠ್ಯ)',
    browserMicLabel: 'ಬ್ರೌಸರ್ ಮೈಕ್ರೋಫೋನ್ (ಅಂತರ್ನಿರ್ಮಿತ ಪರ್ಯಾಯ)',
    charactersLabel: 'ಅಕ್ಷರಗಳು',
    generatedOn: 'ಸಿದ್ಧಪಡಿಸಿದ ಸಮಯ',
    sourceGemini: 'ಮೂಲ: Gemini AI',
    sourceDemo: 'ಮೂಲ: ಡೆಮೊ ಮೋಡ್',
  },
  ml: {
    welcome: 'നിങ്ങളുടെ ശബ്ദം. നിങ്ങളുടെ പരിചരണം.',
    intro: 'ആരോഗ്യ വിദഗ്ധനുമായി സംസാരിക്കാനുള്ള ലക്ഷണങ്ങളും വിവരങ്ങളും എളുപ്പത്തിൽ തയ്യാറാക്കൂ.',
    start: 'കൺസൾട്ടേഷൻ ആരംഭിക്കുക',
    language: 'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക',
    safety: 'സഞ്ജീവനി ആരോഗ്യവിവര സഹായി മാത്രമാണ്; ഡോക്ടറല്ല. രോഗനിർണയമോ മരുന്ന് നിർദേശമോ നൽകുന്നില്ല.',
    heroBadge: 'Wispr Flow-നും ബ്രൗസർ ശബ്ദ ഇൻപുട്ടിനും തയ്യാറാണ്',
    prompt: 'നിങ്ങൾക്ക് എന്താണ് അനുഭവപ്പെടുന്നത്?',
    type: 'ഇവിടെ ക്ലിക്ക് ചെയ്ത് Wispr Flow വഴി പറയുക, ബ്രൗസർ മൈക്ക് ഉപയോഗിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക…',
    send: 'തുടരുക',
    listen: 'ബ്രൗസർ മൈക്രോഫോൺ',
    stop: 'കേൾക്കുന്നത് നിർത്തുക',
    listeningStatus: 'ബ്രൗസർ വഴി കേൾക്കുന്നു…',
    tapToStart: 'ബ്രൗസറിന്റെ ബിൽറ്റ്-ഇൻ ശബ്ദ ഇൻപുട്ട്',
    sample: 'ഡെമോ ഉദാഹരണം പരീക്ഷിക്കുക',
    questions: 'ചില തുടർചോദ്യങ്ങൾ',
    duration: 'ഈ ലക്ഷണങ്ങൾ എത്ര നാളായി ഉണ്ട്?',
    durationPlaceholder: 'ഉദാ. ഇന്നലെ മുതൽ / 2 ദിവസമായി',
    severity: 'ലക്ഷണങ്ങൾ എത്രത്തോളം ഗുരുതരമാണ്?',
    additional: 'മറ്റു ലക്ഷണങ്ങളോ വിവരങ്ങളോ ഉണ്ടോ?',
    additionalPlaceholder: 'ഐച്ഛികം: പനി അളവ്, ഉറക്കം അല്ലെങ്കിൽ വിശപ്പ് മാറ്റങ്ങൾ',
    medicalHistory: 'മുൻകാല ആരോഗ്യവിവരങ്ങൾ',
    medicalHistoryPlaceholder: 'ഐച്ഛികം: നിലവിലുള്ള ആരോഗ്യപ്രശ്നങ്ങൾ (ഉദാ. പ്രമേഹം, രക്തസമ്മർദ്ദം, ആസ്ത്മ)',
    medicines: 'ഇപ്പോൾ കഴിക്കുന്ന മരുന്നുകൾ',
    medicinesPlaceholder: 'ഐച്ഛികം: ഇപ്പോൾ കഴിക്കുന്ന മരുന്നുകളോ സപ്ലിമെന്റുകളോ',
    allergies: 'അലർജികൾ',
    allergiesPlaceholder: 'ഐച്ഛികം: മരുന്ന്, ഭക്ഷണം അല്ലെങ്കിൽ മറ്റ് അലർജികൾ',
    optionalTag: 'ഐച്ഛികം',
    mild: 'ലഘുവായത്',
    moderate: 'മിതമായത്',
    severe: 'ഗുരുതരമായത്',
    generate: 'കൺസൾട്ടേഷൻ സംഗ്രഹം തയ്യാറാക്കുക',
    summary: 'ഡോക്ടർ കൺസൾട്ടേഷൻ സംഗ്രഹം',
    patientSummary: 'രോഗി അറിയിച്ച ലക്ഷണങ്ങൾ',
    guidance: 'AI ആരോഗ്യവിവരം',
    copy: 'സംഗ്രഹം പകർത്തുക',
    copying: 'പകർത്തുന്നു…',
    copySuccess: 'സംഗ്രഹം വിജയകരമായി പകർത്തി!',
    copyFailure: 'സംഗ്രഹം പകർത്താനായില്ല. വീണ്ടും ശ്രമിക്കുക.',
    print: 'പ്രിന്റ് / PDF ആയി സേവ് ചെയ്യുക',
    restart: 'പുതിയ കൺസൾട്ടേഷൻ ആരംഭിക്കുക',
    warning: 'അടിയന്തര മുന്നറിയിപ്പ്',
    emergencyBody:
      'അടിയന്തര ലക്ഷണങ്ങളുണ്ടെങ്കിൽ ഉടൻ വൈദ്യസഹായം തേടുക. ഇന്ത്യയിൽ 112-ലോ നിങ്ങളുടെ പ്രാദേശിക അടിയന്തര നമ്പറിലോ വിളിക്കുക. AI മറുപടിക്കായി കാത്തിരിക്കരുത്.',
    demo: 'ഡെമോ മോഡ്',
    consent:
      'പൊതുവായ ആരോഗ്യവിവരങ്ങൾക്കായി നിങ്ങളുടെ മറുപടികൾ AI സേവനത്തിലേക്ക് അയയ്ക്കാം. അതീവ സ്വകാര്യ തിരിച്ചറിയൽ വിവരങ്ങൾ നൽകരുത്.',
    back: 'പിന്നിലേക്ക്',
    next: 'അടുത്തത്',
    noSpeech:
      'ഈ ബ്രൗസറിൽ ശബ്ദം തിരിച്ചറിയൽ ലഭ്യമാകണമെന്നില്ല. ദയവായി ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ ഈ ഫീൽഡിൽ Wispr Flow പോലുള്ള ഡെസ്ക്ടോപ്പ് ഡിക്റ്റേഷൻ ഉപയോഗിക്കുക.',
    dictation: 'ബാഹ്യ ഡിക്റ്റേഷൻ നിങ്ങളുടെ കർസറിൽ ടെക്സ്റ്റ് ചേർക്കും. ബ്രൗസർ ശബ്ദ ഇൻപുട്ടും മുകളിൽ ലഭ്യമാണ്.',
    aiUnavailable: 'AI സേവനം ലഭ്യമല്ല. രോഗിയുടെ സംഗ്രഹം തുടർന്നും ലഭ്യമാണ്.',
    aiTimeout: 'AI അഭ്യർത്ഥനയുടെ സമയം കഴിഞ്ഞു. രോഗിയുടെ സംഗ്രഹം തുടർന്നും ലഭ്യമാണ്.',
    loading: 'Gemini വ്യക്തമായ പൊതുവായ ആരോഗ്യവിവരങ്ങൾ തയ്യാറാക്കുന്നു…',
    readGuidance: 'വിവരം കേൾക്കുക',
    stopGuidance: 'വായന നിർത്തുക',
    speechUnavailable: 'ഈ ബ്രൗസറിൽ ടെക്സ്റ്റ്-ടു-സ്പീച്ച് ലഭ്യമല്ല.',
    notProvided: 'നൽകിയിട്ടില്ല',
    pageTitle: 'സഞ്ജീവനി | ശബ്ദാധിഷ്ഠിത ആരോഗ്യവിവരം',
    brandSubtitle: 'ശബ്ദാധിഷ്ഠിത ആരോഗ്യവിവരം',
    serviceGeminiWorking: 'ജെമിനി പ്രവർത്തിക്കുന്നു',
    serviceGeminiActive: 'ജെമിനി സജീവമാണ്',
    serviceGeminiReady: 'ജെമിനി തയ്യാറാണ്',
    serviceDemoReady: 'ഡെമോ മോഡ് തയ്യാർ',
    serviceUnavailable: 'AI സേവനം ലഭ്യമല്ല',
    serviceIntake: 'ആരോഗ്യവിവര ശേഖരണം',
    eyebrow: 'ശബ്ദാധിഷ്ഠിത ആരോഗ്യവിവര ശേഖരണം',
    artTitle: 'സ്വാഭാവികമായി സംസാരിക്കൂ.',
    artDescription: 'Wispr Flow അല്ലെങ്കിൽ ബ്രൗസർ മൈക്ക് ഉപയോഗിക്കൂ—നിങ്ങൾ പങ്കിടുന്നത് ഞങ്ങൾ ക്രമീകരിക്കും.',
    patientIntake: 'രോഗിവിവര ശേഖരണം',
    stepOne: 'ഘട്ടം 1 · ലക്ഷണങ്ങൾ രേഖപ്പെടുത്തുക',
    stepTwo: 'ഘട്ടം 2 · രോഗിവിവരങ്ങൾ',
    stepThree: 'ഘട്ടം 3 · കൺസൾട്ടേഷൻ സംഗ്രഹം',
    followUp: 'തുടർവിവരങ്ങൾ',
    doctorHandoff: 'ഡോക്ടർക്കുള്ള സംഗ്രഹം',
    speakOrType: 'തിരഞ്ഞെടുത്ത ഭാഷയിൽ Wispr Flow ഡിക്റ്റേഷൻ, ബ്രൗസർ മൈക്ക് അല്ലെങ്കിൽ ടൈപ്പിംഗ് ഉപയോഗിക്കുക.',
    followUpNote: 'ഇവയെല്ലാം ഐച്ഛികവും രോഗി അറിയിച്ചതുമായ വിവരങ്ങളാണ്; വൈദ്യപരിശോധനയല്ല.',
    summaryReview:
      'ആരോഗ്യവിദഗ്ധനുമായി പങ്കിടുന്നതിന് മുമ്പ് രോഗി അറിയിച്ച വിവരങ്ങളും AI വിവരങ്ങളും പ്രത്യേകം പരിശോധിക്കുക.',
    summaryLanguage: 'തിരഞ്ഞെടുത്ത ഭാഷ',
    summarySymptoms: 'രോഗി അറിയിച്ച ലക്ഷണങ്ങൾ',
    summaryDuration: 'കാലയളവ്',
    summarySeverity: 'തീവ്രത',
    summaryAdditional: 'അധിക വിവരങ്ങൾ',
    guidanceDescription: 'ഇത് പൊതുവായ വിവരങ്ങൾ മാത്രമാണ്—രോഗനിർണയമല്ല. യോഗ്യതയുള്ള ആരോഗ്യവിദഗ്ധനുമായി പരിശോധിക്കുക.',
    medicalDisclaimer:
      'മെഡിക്കൽ നിരാകരണം: ഇത് രോഗനിർണയമോ മരുന്ന് നിർദേശമോ ക്ലിനിക്കൽ ട്രയേജോ അല്ല. AI വിവരങ്ങൾ വൈദ്യപരമായി സ്ഥിരീകരിച്ചിട്ടില്ല; യോഗ്യതയുള്ള ആരോഗ്യവിദഗ്ധനുമായി പരിശോധിക്കുക.',
    doctorSummaryTitle: 'ഡോക്ടർ കൺസൾട്ടേഷൻ സംഗ്രഹം',
    copyPrintDescription: 'രോഗിവിവരങ്ങളും AI ആരോഗ്യവിവരങ്ങളും വേർതിരിച്ച് പകർത്തുകയോ പ്രിന്റ്/PDF ആക്കുകയോ ചെയ്യുക.',
    footerIntro: 'എല്ലാവർക്കും ബഹുഭാഷാ ആരോഗ്യവിവര ആശയവിനിമയം എളുപ്പമാക്കാനുള്ള മാതൃക.',
    footerDisclaimer: 'വൈദ്യോപദേശമല്ല · രോഗനിർണയമല്ല · കീവേഡ് പരിശോധന ക്ലിനിക്കൽ ട്രയേജല്ല',
    apiEmptyResponse: 'API ശൂന്യമായ മറുപടി നൽകി. സെർവറും പ്രോക്സിയും പരിശോധിക്കുക.',
    apiNonJsonResponse: 'API പ്രതീക്ഷിക്കാത്ത മറുപടി നൽകി. സെർവറും പ്രോക്സിയും പരിശോധിക്കുക.',
    apiMalformedResponse: 'API സാധുവായ മറുപടി നൽകിയില്ല. വീണ്ടും ശ്രമിക്കുക.',
    apiRequestFailed: 'അഭ്യർത്ഥന പൂർത്തിയാക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.',
    invalidLanguage: 'തിരഞ്ഞെടുത്ത ഭാഷ പിന്തുണയ്ക്കുന്നില്ല. പട്ടികയിൽ നിന്നൊരു ഭാഷ തിരഞ്ഞെടുക്കുക.',
    unsupportedLanguage: 'തിരഞ്ഞെടുത്ത ഭാഷ പിന്തുണയ്ക്കുന്നില്ല. പട്ടികയിൽ നിന്നൊരു ഭാഷ തിരഞ്ഞെടുക്കുക.',
    invalidSymptoms: 'ലക്ഷണങ്ങൾ 1 മുതൽ 2,000 അക്ഷരങ്ങൾക്കുള്ളിൽ നൽകുക.',
    requestTooLarge: 'അഭ്യർത്ഥന വളരെ വലുതാണ്. വിവരങ്ങൾ ചുരുക്കി വീണ്ടും ശ്രമിക്കുക.',
    rateLimited: 'ഇപ്പോൾ വളരെയധികം അഭ്യർത്ഥനകളുണ്ട്. കുറച്ച് നിമിഷങ്ങൾക്ക് ശേഷം വീണ്ടും ശ്രമിക്കുക.',
    patientReported: 'രോഗി അറിയിച്ച വിവരങ്ങൾ',
    healthInformation: 'പൊതുവായ ആരോഗ്യവിവരം',
    consultationActions: 'ഡോക്ടർ കൺസൾട്ടേഷൻ സംഗ്രഹ പ്രവർത്തനങ്ങൾ',
    responseLanguageMismatch: 'മറുപടി തിരഞ്ഞെടുത്ത ഭാഷയിലല്ല. വീണ്ടും ശ്രമിക്കുക.',
    summaryAiTitle: 'പൊതുവായ ആരോഗ്യവിവരം (രോഗനിർണയമല്ല)',
    wisprTitle: 'Powered by Wispr Flow',
    wisprSubtitle: 'സ്വാഭാവികമായി സംസാരിക്കൂ. നിങ്ങളുടെ ശബ്ദം വ്യക്തമായ, ക്രമീകരിച്ച ടെക്സ്റ്റ് ആകട്ടെ.',
    wisprBadge: 'കർസർ അധിഷ്ഠിത ശബ്ദ വർക്ക്ഫ്ലോ',
    wisprStep1Title: '1. ഫീൽഡ് തിരഞ്ഞെടുക്കുക',
    wisprStep1Desc: 'കർസർ വയ്ക്കാൻ താഴെയുള്ള ലക്ഷണങ്ങളുടെ ഇൻപുട്ട് ഫീൽഡിൽ ക്ലിക്ക് ചെയ്യുക.',
    wisprStep2Title: '2. Wispr Flow സജീവമാക്കുക',
    wisprStep2Desc: 'നിങ്ങൾ സജ്ജമാക്കിയ Wispr Flow കീബോർഡ് ഷോർട്ട്കട്ട് അല്ലെങ്കിൽ Flow ഇന്റർഫേസ് ഉപയോഗിക്കുക.',
    wisprStep3Title: '3. സംസാരിച്ച് പരിശോധിക്കുക',
    wisprStep3Desc: 'സ്വാഭാവികമായി സംസാരിക്കൂ; Wispr Flow നേരിട്ട് നിങ്ങളുടെ കർസറിൽ ടെക്സ്റ്റ് ചേർക്കും.',
    wisprFocusReady: 'Wispr Flow ഡിക്റ്റേഷന് തയ്യാറാണ്',
    wisprFocusIdle: 'Wispr Flow അല്ലെങ്കിൽ ടൈപ്പിംഗിനായി ലക്ഷണങ്ങളുടെ ബോക്സിൽ ക്ലിക്ക് ചെയ്യുക',
    wisprFocusBtn: 'ലക്ഷണങ്ങളുടെ ഫീൽഡ് ഫോക്കസ് ചെയ്യുക',
    wisprLangNote:
      'Wispr Flow അതിന്റേതായ ട്രാൻസ്ക്രിപ്ഷൻ ഭാഷാ ക്രമീകരണങ്ങൾ കൈകാര്യം ചെയ്യുന്നു. സഞ്ജീവനിയുടെ ഭാഷാ തിരഞ്ഞെടുപ്പ് ആപ്പിന്റെയും AI മറുപടിയുടെയും ഭാഷ മാത്രമാണ് നിശ്ചയിക്കുന്നത്.',
    wisprGuideToggle: 'Wispr Flow എങ്ങനെ ഉപയോഗിക്കാം',
    wisprGuideSteps: [
      'കർസർ സജീവമാകാൻ താഴെയുള്ള ലക്ഷണങ്ങളുടെ ഫീൽഡിൽ ക്ലിക്ക് ചെയ്യുക.',
      'നിങ്ങളുടെ ഡെസ്ക്ടോപ്പ് ഷോർട്ട്കട്ട് അല്ലെങ്കിൽ Flow ബാർ ഉപയോഗിച്ച് Wispr Flow ആരംഭിക്കുക.',
      'നിങ്ങൾക്ക് ഇഷ്ടമുള്ള ഭാഷയിൽ സ്വാഭാവികമായി സംസാരിക്കുക.',
      'ഡിക്റ്റേഷൻ നിർത്തി, ടെക്സ്റ്റ് പരിശോധിച്ച് അല്ലെങ്കിൽ തിരുത്തി തുടരുക.',
    ],
    wisprWebsiteLink: 'Wispr Flow വെബ്സൈറ്റ്',
    wisprDocsLink: 'സെറ്റപ്പ് ഗൈഡ്',
    wisprExternalLabel: 'Wispr Flow (ബാഹ്യ ഡെസ്ക്ടോപ്പ് വോയ്സ്-ടു-ടെക്സ്റ്റ്)',
    browserMicLabel: 'ബ്രൗസർ മൈക്രോഫോൺ (ബിൽറ്റ്-ഇൻ ബദൽ)',
    charactersLabel: 'അക്ഷരങ്ങൾ',
    generatedOn: 'തയ്യാറാക്കിയത്',
    sourceGemini: 'ഉറവിടം: Gemini AI',
    sourceDemo: 'ഉറവിടം: ഡെമോ മോഡ്',
  },
};

const DEMO_TEXT = {
  en: 'I have had a mild headache, body ache, and tiredness for two days.',
  te: 'రెండు రోజులుగా తేలికపాటి తలనొప్పి, ఒళ్లు నొప్పులు మరియు అలసటగా ఉంది.',
  hi: 'दो दिनों से हल्का सिरदर्द, बदन दर्द और थकान है।',
  ta: 'இரண்டு நாட்களாக லேசான தலைவலி, உடல் வலி மற்றும் சோர்வும் உள்ளது.',
  kn: 'ಎರಡು ದಿನಗಳಿಂದ ಸ್ವಲ್ಪ ತಲೆನೋವು, ಮೈಕೈ ನೋವು ಮತ್ತು ಆಯಾಸವಾಗಿದೆ.',
  ml: 'രണ്ട് ദിവസമായി ചെറിയ തലവേദന, ശരീരവേദന, ക്ഷീണം എന്നിവ അനുഭവപ്പെടുന്നു.',
};

const SEVERITY_KEYS = ['mild', 'moderate', 'severe'];

function getCopy(lang) {
  return COPY[lang] || COPY.en;
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall through to legacy execCommand when Clipboard API permissions are blocked
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.setAttribute('aria-hidden', 'true');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);

  let copied = false;
  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    copied = document.execCommand('copy');
  } finally {
    textarea.remove();
  }

  if (!copied) {
    throw new Error('Clipboard copy was not accepted by the browser.');
  }
}

async function parseApiResponse(response, t, expectedLanguage) {
  const contentType = response.headers.get('content-type') || '';
  const body = await response.text();

  if (!body.trim()) {
    throw new Error(t.apiEmptyResponse);
  }

  if (!/(?:application\/json|[\w.+-]+\/[\w.+-]+\+json)/i.test(contentType)) {
    throw new Error(t.apiNonJsonResponse);
  }

  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    throw new Error(t.apiMalformedResponse);
  }

  if (!response.ok) {
    const message =
      payload?.code === 'INVALID_SYMPTOMS'
        ? t.invalidSymptoms
        : payload?.code === 'UNSUPPORTED_LANGUAGE'
        ? t.unsupportedLanguage
        : payload?.code === 'PAYLOAD_TOO_LARGE'
        ? t.requestTooLarge
        : payload?.code === 'RATE_LIMITED'
        ? t.rateLimited
        : t.apiRequestFailed;
    const error = new Error(message);
    error.urgent = payload?.urgent === true;
    throw error;
  }

  if (!payload || payload.success !== true || typeof payload.response !== 'string' || !payload.response.trim()) {
    throw new Error(t.apiMalformedResponse);
  }

  if (payload.language !== expectedLanguage) {
    throw new Error(t.responseLanguageMismatch);
  }

  return payload;
}

function cleanAiLine(line) {
  return line.replace(/\*\*/g, '').replace(/^#+\s*/, '').trim();
}

function renderFormattedAiResponse(text) {
  const blocks = String(text || '')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div className="ai-sections">
      {blocks.map((block, index) => {
        const cleaned = cleanAiLine(block);
        const numberedMatch = /^(\d+\.\s+[^:\n]+:)\s*([\s\S]*)$/.exec(cleaned);
        if (numberedMatch) {
          return (
            <div key={index} className="ai-section-block">
              <h4 className="ai-section-heading">{numberedMatch[1]}</h4>
              <p>{numberedMatch[2]}</p>
            </div>
          );
        }
        return (
          <p key={index} className="ai-paragraph">
            {cleaned}
          </p>
        );
      })}
    </div>
  );
}

function makeSummary(data, language, aiResult) {
  const t = getCopy(language);
  const selectedLanguage = Object.prototype.hasOwnProperty.call(COPY, language) ? language : 'en';
  const severityDisplay = data.severity ? t[data.severity] || data.severity : t.notProvided;
  const sourceLine =
    aiResult?.mode === 'gemini'
      ? `${t.sourceGemini}${aiResult.model ? ` (${aiResult.model})` : ''}`
      : aiResult?.mode === 'demo'
      ? t.sourceDemo
      : '';

  const aiBlock = aiResult?.response
    ? `\n\n----------------------------------------\n` +
      `${t.summaryAiTitle}\n` +
      `${sourceLine ? `${sourceLine}\n` : ''}\n` +
      `${cleanAiLine(aiResult.response)}`
    : '';

  return (
    `Sanjeevani — ${t.doctorSummaryTitle}\n` +
    `========================================\n\n` +
    `${t.patientReported}\n` +
    `${t.summaryLanguage}: ${LANGS[selectedLanguage]}\n` +
    `${t.summarySymptoms}: ${data.symptoms.trim() || t.notProvided}\n` +
    `${t.summaryDuration}: ${data.duration.trim() || t.notProvided}\n` +
    `${t.summarySeverity}: ${severityDisplay}\n` +
    `${t.medicalHistory}: ${data.medicalHistory.trim() || t.notProvided}\n` +
    `${t.medicines}: ${data.currentMedicines.trim() || t.notProvided}\n` +
    `${t.allergies}: ${data.allergies.trim() || t.notProvided}\n` +
    `${t.summaryAdditional}: ${data.additional.trim() || t.notProvided}` +
    `${aiBlock}\n\n` +
    `${t.medicalDisclaimer}`
  );
}

function Icon({ type, className = 'icon' }) {
  const paths = {
    heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z',
    mic: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8',
    shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8',
    cursor: 'M5 3l14 9-6 2-3 6-5-17z',
    waveform: 'M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4',
    check: 'M20 6L9 17l-5-5',
    chevron: 'M6 9l6 6 6-6',
    external: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3',
  };

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d={paths[type] || paths.heart}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const INITIAL_DATA = {
  symptoms: '',
  duration: '',
  severity: '',
  medicalHistory: '',
  currentMedicines: '',
  allergies: '',
  additional: '',
};

function App() {
  const [lang, setLang] = useState('en');
  const [stage, setStage] = useState('home');
  const [data, setData] = useState(INITIAL_DATA);
  const [listening, setListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [speechOutputError, setSpeechOutputError] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [copying, setCopying] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState('');
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [symptomsFocused, setSymptomsFocused] = useState(false);
  const [showWisprGuide, setShowWisprGuide] = useState(false);
  const [intakeValidationError, setIntakeValidationError] = useState('');
  const [backendStatus, setBackendStatus] = useState(null);

  const recognitionRef = useRef(null);
  const fetchAbortRef = useRef(null);
  const copyInProgressRef = useRef(false);
  const symptomsRef = useRef(null);

  const t = getCopy(lang);
  const summaryLanguage = lang;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
  }, [lang, t.pageTitle]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/health', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (payload && payload.status === 'ok') {
          setBackendStatus(payload);
        }
      })
      .catch(() => {
        // Backend health check failed silently; status pill falls back accurately.
      });

    return () => {
      controller.abort();
      recognitionRef.current?.abort();
      fetchAbortRef.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const update = (key, value) => {
    if (key === 'symptoms' && intakeValidationError) {
      setIntakeValidationError('');
    }
    setData((prev) => ({ ...prev, [key]: value }));
  };

  function focusSymptomsField() {
    symptomsRef.current?.focus();
  }

  function stopSpeech() {
    recognitionRef.current?.stop();
    setListening(false);
  }

  function startSpeech() {
    setSpeechError('');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setSpeechError(t.noSpeech);
      return;
    }

    try {
      recognitionRef.current?.abort();
      const r = new SR();
      recognitionRef.current = r;
      r.lang = SPEECH_LANGUAGES[lang];
      r.interimResults = true;
      r.continuous = false;

      const baseText = data.symptoms.trim();

      r.onresult = (e) => {
        let transcript = '';
        for (let i = 0; i < e.results.length; i++) {
          transcript += e.results[i][0].transcript;
        }
        const combined = baseText ? `${baseText} ${transcript.trim()}` : transcript;
        update('symptoms', combined.slice(0, MAX_SYMPTOMS_CHARS));
      };

      r.onend = () => setListening(false);
      r.onerror = () => {
        setListening(false);
        setSpeechError(t.noSpeech);
      };

      r.start();
      setListening(true);
    } catch {
      setSpeechError(t.noSpeech);
      setListening(false);
    }
  }

  function readGuidance() {
    if (speaking) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
      return;
    }

    if (!aiResult?.response) return;

    if (!window.speechSynthesis || typeof window.SpeechSynthesisUtterance !== 'function') {
      setSpeechOutputError(t.speechUnavailable);
      return;
    }

    const utterance = new window.SpeechSynthesisUtterance(cleanAiLine(aiResult.response));
    utterance.lang = SPEECH_LANGUAGES[summaryLanguage];
    utterance.onstart = () => {
      setSpeechOutputError('');
      setSpeaking(true);
    };
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => {
      setSpeaking(false);
      setSpeechOutputError(t.speechUnavailable);
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  function navigateTo(nextStage) {
    if (listening) stopSpeech();
    if (speaking) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
    }
    if (nextStage !== 'summary') {
      fetchAbortRef.current?.abort();
    }
    setStage(nextStage);
  }

  function continueToQuestions() {
    const trimmed = data.symptoms.trim();
    if (!trimmed || trimmed.length > MAX_SYMPTOMS_CHARS) {
      setIntakeValidationError(t.invalidSymptoms);
      focusSymptomsField();
      return;
    }
    setIntakeValidationError('');
    setUrgent(detectEmergency(`${trimmed} ${data.additional} ${data.medicalHistory}`));
    navigateTo('questions');
  }

  async function finish(selectedLanguage = lang) {
    const requestLanguage = API_LANGUAGES[selectedLanguage];
    const requestCopy = getCopy(selectedLanguage);
    if (!requestLanguage) {
      setAiError(getCopy(lang).invalidLanguage);
      return;
    }

    fetchAbortRef.current?.abort();
    const controller = new AbortController();
    fetchAbortRef.current = controller;

    const isUrgentNow = detectEmergency(
      `${data.symptoms} ${data.additional} ${data.medicalHistory}`
    );
    setUrgent(isUrgentNow);
    navigateTo('summary');
    setAiLoading(true);
    setAiError('');
    setAiResult(null);
    setCopyFeedback('');

    const timeout = setTimeout(() => controller.abort(), 40000);
    const localizedSeverity = data.severity ? requestCopy[data.severity] || data.severity : '';

    try {
      const response = await fetch('/api/analyze-symptoms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: data.symptoms.trim().slice(0, MAX_SYMPTOMS_CHARS),
          language: requestLanguage,
          context: {
            duration: data.duration.trim().slice(0, MAX_DURATION_CHARS),
            severity: localizedSeverity,
            medicalHistory: data.medicalHistory.trim().slice(0, MAX_CONTEXT_CHARS),
            currentMedicines: data.currentMedicines.trim().slice(0, MAX_CONTEXT_CHARS),
            allergies: data.allergies.trim().slice(0, MAX_CONTEXT_CHARS),
            additional: data.additional.trim().slice(0, MAX_CONTEXT_CHARS),
          },
        }),
        signal: controller.signal,
      });

      const payload = await parseApiResponse(response, requestCopy, requestLanguage);
      if (controller.signal.aborted) return;

      setAiResult(payload);
      if (payload.urgent) setUrgent(true);
    } catch (error) {
      if (fetchAbortRef.current !== controller) return;
      if (error.urgent) setUrgent(true);
      setAiError(
        error.name === 'AbortError'
          ? requestCopy.aiTimeout
          : error instanceof TypeError
          ? requestCopy.aiUnavailable
          : error.message || requestCopy.aiUnavailable
      );
    } finally {
      clearTimeout(timeout);
      if (fetchAbortRef.current === controller) {
        setAiLoading(false);
      }
    }
  }

  function changeLanguage(nextLanguage) {
    if (!Object.prototype.hasOwnProperty.call(COPY, nextLanguage)) {
      setAiError(t.invalidLanguage);
      return;
    }

    setLang(nextLanguage);
    if (stage === 'summary') {
      finish(nextLanguage);
    }
  }

  async function copySummary() {
    if (copyInProgressRef.current || aiLoading) return;
    copyInProgressRef.current = true;
    setCopying(true);
    setCopyFeedback('');

    try {
      await copyTextToClipboard(makeSummary(data, summaryLanguage, aiResult));
      setCopyFeedback(t.copySuccess);
    } catch {
      setCopyFeedback(t.copyFailure);
    } finally {
      copyInProgressRef.current = false;
      setCopying(false);
    }
  }

  function reset() {
    fetchAbortRef.current?.abort();
    recognitionRef.current?.abort();
    window.speechSynthesis?.cancel();
    setListening(false);
    setSpeaking(false);
    setSpeechError('');
    setSpeechOutputError('');
    setIntakeValidationError('');
    setSymptomsFocused(false);
    setShowWisprGuide(false);
    setData(INITIAL_DATA);
    setUrgent(false);
    setAiResult(null);
    setAiError('');
    setAiLoading(false);
    setCopyFeedback('');
    setStage('home');
  }

  const serviceStatusText = aiLoading
    ? t.serviceGeminiWorking
    : aiResult?.mode === 'gemini'
    ? t.serviceGeminiActive
    : aiResult?.mode === 'demo'
    ? t.demo
    : aiError
    ? t.serviceUnavailable
    : backendStatus?.mode === 'gemini'
    ? t.serviceGeminiReady
    : backendStatus?.mode === 'demo'
    ? t.serviceDemoReady
    : t.serviceIntake;

  const isGeminiPill =
    aiResult?.mode === 'gemini' || (!aiResult && !aiError && backendStatus?.mode === 'gemini');

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brandmark">
            <Icon type="heart" />
          </div>
          <div>
            <strong>Sanjeevani</strong>
            <small>{t.brandSubtitle}</small>
          </div>
        </div>
        <div className="top-actions">
          <span className={`service-pill ${isGeminiPill ? 'gemini-badge' : ''}`}>
            <span className="dot" />
            {serviceStatusText}
          </span>
          <label htmlFor="language-select" className="sr-only">
            {t.language}
          </label>
          <select
            id="language-select"
            name="language"
            aria-label={t.language}
            value={lang}
            onChange={(e) => changeLanguage(e.target.value)}
          >
            {Object.entries(LANGS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main>
        {stage === 'home' && (
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <Icon type="shield" /> {t.eyebrow}
              </div>
              <h1>{t.welcome}</h1>
              <p className="lead">{t.intro}</p>
              <div className="hero-wispr-chip">
                <Icon type="waveform" />
                <span>{t.heroBadge}</span>
              </div>
              <div className="language-box">
                <p className="language-box-label">{t.language}</p>
                <div className="language-options">
                  {Object.entries(LANGS).map(([k, v]) => (
                    <button
                      type="button"
                      key={k}
                      onClick={() => changeLanguage(k)}
                      className={`language-card ${lang === k ? 'selected' : ''}`}
                      aria-pressed={lang === k}
                    >
                      <span>{v}</span>
                      <span className="check" aria-hidden="true">
                        {lang === k ? '✓' : ''}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" className="primary large" onClick={() => navigateTo('intake')}>
                {t.start}
                <span aria-hidden="true">→</span>
              </button>
              <p className="disclaimer">
                <Icon type="shield" />
                {t.safety}
              </p>
            </div>
            <div className="hero-art">
              <div className="orb">
                <div className="pulse-ring" />
                <div className="pulse-ring ring2" />
                <div className="mic-circle">
                  <Icon type="mic" />
                </div>
                <div className="orbit-chip chip1">{LANGS.en}</div>
                <div className="orbit-chip chip2">{LANGS.hi}</div>
                <div className="orbit-chip chip3">{LANGS.kn}</div>
                <div className="orbit-chip chip4">{LANGS.ml}</div>
                <div className="orbit-chip chip5">{LANGS.ta}</div>
                <div className="orbit-chip chip6">{LANGS.te}</div>
              </div>
              <div className="art-caption">
                <strong>{t.artTitle}</strong>
                <span>{t.artDescription}</span>
              </div>
            </div>
          </section>
        )}

        {stage === 'intake' && (
          <section className="workspace">
            <div className="progress">
              <span>01 / 03</span>
              <div>
                <i style={{ width: '33%' }} />
              </div>
              <span>{t.patientIntake}</span>
            </div>
            <button type="button" className="text-button" onClick={() => navigateTo('home')}>
              ← {t.back}
            </button>
            <div className="section-heading">
              <div className="eyebrow">{t.stepOne}</div>
              <h1>{t.prompt}</h1>
              <p>{t.speakOrType}</p>
            </div>

            <section className="wispr-card" aria-labelledby="wispr-flow-heading">
              <div className="wispr-card-head">
                <div className="wispr-title-group">
                  <span className="wispr-pill">
                    <Icon type="waveform" />
                    {t.wisprBadge}
                  </span>
                  <h2 id="wispr-flow-heading">{t.wisprTitle}</h2>
                  <p>{t.wisprSubtitle}</p>
                </div>
                <button
                  type="button"
                  className="outline wispr-focus-cta"
                  onClick={focusSymptomsField}
                >
                  <Icon type="cursor" />
                  {t.wisprFocusBtn}
                </button>
              </div>

              <div className="wispr-steps-grid">
                <div className="wispr-step-card">
                  <div className="wispr-step-icon">
                    <Icon type="cursor" />
                  </div>
                  <strong>{t.wisprStep1Title}</strong>
                  <p>{t.wisprStep1Desc}</p>
                </div>
                <div className="wispr-step-card">
                  <div className="wispr-step-icon">
                    <Icon type="waveform" />
                  </div>
                  <strong>{t.wisprStep2Title}</strong>
                  <p>{t.wisprStep2Desc}</p>
                </div>
                <div className="wispr-step-card">
                  <div className="wispr-step-icon">
                    <Icon type="check" />
                  </div>
                  <strong>{t.wisprStep3Title}</strong>
                  <p>{t.wisprStep3Desc}</p>
                </div>
              </div>

              <p className="wispr-lang-note">{t.wisprLangNote}</p>

              <div className="wispr-guide">
                <button
                  type="button"
                  className="wispr-guide-toggle"
                  aria-expanded={showWisprGuide}
                  aria-controls="wispr-guide-panel"
                  onClick={() => setShowWisprGuide((prev) => !prev)}
                >
                  <span>{t.wisprGuideToggle}</span>
                  <Icon
                    type="chevron"
                    className={`icon chevron-icon ${showWisprGuide ? 'open' : ''}`}
                  />
                </button>
                {showWisprGuide && (
                  <div id="wispr-guide-panel" className="wispr-guide-panel">
                    <ol>
                      {t.wisprGuideSteps.map((stepText, idx) => (
                        <li key={idx}>{stepText}</li>
                      ))}
                    </ol>
                    <div className="wispr-guide-links">
                      <a
                        href="https://wisprflow.ai"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wispr-ext-link"
                      >
                        {t.wisprWebsiteLink}
                        <Icon type="external" />
                      </a>
                      <a
                        href="https://docs.wisprflow.ai/articles/3152211871-setup-guide"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wispr-ext-link"
                      >
                        {t.wisprDocsLink}
                        <Icon type="external" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </section>

            <div className="input-panel">
              <div className="input-methods-bar">
                <div className="method-chip method-wispr">
                  <Icon type="waveform" />
                  <span>{t.wisprExternalLabel}</span>
                </div>
                <div className={`voice-inline ${listening ? 'active' : ''}`}>
                  <button
                    type="button"
                    className={`mic-trigger ${listening ? 'listening' : ''}`}
                    onClick={listening ? stopSpeech : startSpeech}
                    aria-label={listening ? t.stop : t.listen}
                    aria-pressed={listening}
                  >
                    <Icon type="mic" />
                    <span>{listening ? t.stop : t.listen}</span>
                  </button>
                  <small>{listening ? t.listeningStatus : t.tapToStart}</small>
                </div>
              </div>

              <div className={`textarea-shell ${symptomsFocused ? 'focused' : ''}`}>
                <div className="textarea-status-bar">
                  {symptomsFocused ? (
                    <span className="focus-ready-badge" role="status">
                      <span className="focus-dot" aria-hidden="true" />
                      {t.wisprFocusReady}
                    </span>
                  ) : (
                    <span className="focus-idle-hint">{t.wisprFocusIdle}</span>
                  )}
                  <span
                    className={`char-counter ${
                      data.symptoms.length >= MAX_SYMPTOMS_CHARS ? 'at-limit' : ''
                    }`}
                  >
                    {data.symptoms.length} / {MAX_SYMPTOMS_CHARS.toLocaleString()} {t.charactersLabel}
                  </span>
                </div>

                <textarea
                  ref={symptomsRef}
                  id="symptoms-input"
                  name="symptoms"
                  value={data.symptoms}
                  onChange={(e) => update('symptoms', e.target.value.slice(0, MAX_SYMPTOMS_CHARS))}
                  onFocus={() => setSymptomsFocused(true)}
                  onBlur={() => setSymptomsFocused(false)}
                  placeholder={t.type}
                  rows={6}
                  maxLength={MAX_SYMPTOMS_CHARS}
                  aria-describedby="dictation-help"
                  aria-label={t.prompt}
                  autoComplete="off"
                />
              </div>

              <small id="dictation-help" className="dictation-note">
                {t.dictation}
              </small>

              {intakeValidationError && (
                <p className="error-text" role="alert">
                  {intakeValidationError}
                </p>
              )}

              <div className="panel-foot">
                <button
                  type="button"
                  className="outline"
                  onClick={() => update('symptoms', DEMO_TEXT[lang] || '')}
                >
                  {t.sample}
                </button>
                <button
                  type="button"
                  className="primary"
                  disabled={!data.symptoms.trim()}
                  onClick={continueToQuestions}
                >
                  {t.send} →
                </button>
              </div>
              {speechError && (
                <p className="error-text" role="alert">
                  {speechError}
                </p>
              )}
            </div>
            <p className="privacy-note">
              <Icon type="shield" />
              {t.consent}
            </p>
          </section>
        )}

        {stage === 'questions' && (
          <section className="workspace">
            <div className="progress">
              <span>02 / 03</span>
              <div>
                <i style={{ width: '66%' }} />
              </div>
              <span>{t.followUp}</span>
            </div>
            <button type="button" className="text-button" onClick={() => navigateTo('intake')}>
              ← {t.back}
            </button>
            <div className="section-heading">
              <div className="eyebrow">{t.stepTwo}</div>
              <h1>{t.questions}</h1>
              <p>{t.followUpNote}</p>
            </div>
            {urgent && (
              <div className="urgent-banner" role="alert" aria-live="assertive">
                <Icon type="shield" />
                <div>
                  <strong>{t.warning}</strong>
                  <p>{getEmergencyNotice(API_LANGUAGES[lang])}</p>
                </div>
              </div>
            )}
            <div className="form-panel">
              <div className="intake-two-col">
                <label className="field-label" htmlFor="duration-input">
                  <span className="label-row">
                    <span>{t.duration}</span>
                    <span className="optional-pill">{t.optionalTag}</span>
                  </span>
                  <input
                    id="duration-input"
                    name="duration"
                    type="text"
                    value={data.duration}
                    maxLength={MAX_DURATION_CHARS}
                    onChange={(e) => update('duration', e.target.value.slice(0, MAX_DURATION_CHARS))}
                    placeholder={t.durationPlaceholder}
                  />
                </label>
                <fieldset>
                  <legend>
                    <span className="label-row">
                      <span>{t.severity}</span>
                      <span className="optional-pill">{t.optionalTag}</span>
                    </span>
                  </legend>
                  <div className="severity-options">
                    {SEVERITY_KEYS.map((key) => (
                      <button
                        type="button"
                        key={key}
                        onClick={() => update('severity', data.severity === key ? '' : key)}
                        className={`severity ${data.severity === key ? 'selected' : ''}`}
                        aria-pressed={data.severity === key}
                      >
                        {t[key]}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <label className="field-label" htmlFor="medical-history-input">
                <span className="label-row">
                  <span>{t.medicalHistory}</span>
                  <span className="optional-pill">
                    {t.optionalTag} · {data.medicalHistory.length}/{MAX_CONTEXT_CHARS}
                  </span>
                </span>
                <textarea
                  id="medical-history-input"
                  name="medicalHistory"
                  rows={2}
                  value={data.medicalHistory}
                  maxLength={MAX_CONTEXT_CHARS}
                  onChange={(e) => update('medicalHistory', e.target.value.slice(0, MAX_CONTEXT_CHARS))}
                  placeholder={t.medicalHistoryPlaceholder}
                />
              </label>

              <div className="intake-two-col">
                <label className="field-label" htmlFor="medicines-input">
                  <span className="label-row">
                    <span>{t.medicines}</span>
                    <span className="optional-pill">
                      {t.optionalTag} · {data.currentMedicines.length}/{MAX_CONTEXT_CHARS}
                    </span>
                  </span>
                  <textarea
                    id="medicines-input"
                    name="currentMedicines"
                    rows={2}
                    value={data.currentMedicines}
                    maxLength={MAX_CONTEXT_CHARS}
                    onChange={(e) =>
                      update('currentMedicines', e.target.value.slice(0, MAX_CONTEXT_CHARS))
                    }
                    placeholder={t.medicinesPlaceholder}
                  />
                </label>

                <label className="field-label" htmlFor="allergies-input">
                  <span className="label-row">
                    <span>{t.allergies}</span>
                    <span className="optional-pill">
                      {t.optionalTag} · {data.allergies.length}/{MAX_CONTEXT_CHARS}
                    </span>
                  </span>
                  <textarea
                    id="allergies-input"
                    name="allergies"
                    rows={2}
                    value={data.allergies}
                    maxLength={MAX_CONTEXT_CHARS}
                    onChange={(e) => update('allergies', e.target.value.slice(0, MAX_CONTEXT_CHARS))}
                    placeholder={t.allergiesPlaceholder}
                  />
                </label>
              </div>

              <label className="field-label" htmlFor="additional-input">
                <span className="label-row">
                  <span>{t.additional}</span>
                  <span className="optional-pill">
                    {t.optionalTag} · {data.additional.length}/{MAX_CONTEXT_CHARS}
                  </span>
                </span>
                <textarea
                  id="additional-input"
                  name="additional"
                  rows={3}
                  value={data.additional}
                  maxLength={MAX_CONTEXT_CHARS}
                  onChange={(e) => update('additional', e.target.value.slice(0, MAX_CONTEXT_CHARS))}
                  placeholder={t.additionalPlaceholder}
                />
              </label>

              <div className="panel-foot">
                <button type="button" className="outline" onClick={() => navigateTo('intake')}>
                  {t.back}
                </button>
                <button type="button" className="primary" onClick={() => finish()}>
                  {t.generate} →
                </button>
              </div>
            </div>
          </section>
        )}

        {stage === 'summary' && (
          <section className="workspace summary-workspace">
            <div className="progress">
              <span>03 / 03</span>
              <div>
                <i style={{ width: '100%' }} />
              </div>
              <span>{t.doctorHandoff}</span>
            </div>
            <button type="button" className="text-button" onClick={() => navigateTo('questions')}>
              ← {t.back}
            </button>
            <div className="section-heading">
              <div className="eyebrow">{t.stepThree}</div>
              <h1>{t.summary}</h1>
              <p>{t.summaryReview}</p>
            </div>
            {urgent && (
              <div className="urgent-banner" role="alert" aria-live="assertive">
                <Icon type="shield" />
                <div>
                  <strong>{t.warning}</strong>
                  <p>{getEmergencyNotice(API_LANGUAGES[lang])}</p>
                </div>
              </div>
            )}
            <div className="consultation-grid">
              <section
                className="summary-card patient-summary-card"
                aria-labelledby="patient-summary-title"
              >
                <div className="card-kicker">{t.patientReported}</div>
                <h2 id="patient-summary-title">{t.patientSummary}</h2>
                <div className="summary-row">
                  <label>{t.summaryLanguage}</label>
                  <p>{LANGS[summaryLanguage]}</p>
                </div>
                <div className="summary-row">
                  <label>{t.summarySymptoms}</label>
                  <p>{data.symptoms.trim() || t.notProvided}</p>
                </div>
                <div className="summary-row">
                  <label>{t.summaryDuration}</label>
                  <p className={!data.duration.trim() ? 'muted-value' : ''}>
                    {data.duration.trim() || t.notProvided}
                  </p>
                </div>
                <div className="summary-row">
                  <label>{t.summarySeverity}</label>
                  <p className={!data.severity ? 'muted-value' : ''}>
                    {data.severity ? t[data.severity] : t.notProvided}
                  </p>
                </div>
                <div className="summary-row">
                  <label>{t.medicalHistory}</label>
                  <p className={!data.medicalHistory.trim() ? 'muted-value' : ''}>
                    {data.medicalHistory.trim() || t.notProvided}
                  </p>
                </div>
                <div className="summary-row">
                  <label>{t.medicines}</label>
                  <p className={!data.currentMedicines.trim() ? 'muted-value' : ''}>
                    {data.currentMedicines.trim() || t.notProvided}
                  </p>
                </div>
                <div className="summary-row">
                  <label>{t.allergies}</label>
                  <p className={!data.allergies.trim() ? 'muted-value' : ''}>
                    {data.allergies.trim() || t.notProvided}
                  </p>
                </div>
                <div className="summary-row">
                  <label>{t.summaryAdditional}</label>
                  <p className={!data.additional.trim() ? 'muted-value' : ''}>
                    {data.additional.trim() || t.notProvided}
                  </p>
                </div>
              </section>

              <section
                className="summary-card ai-guidance-card"
                aria-labelledby="ai-guidance-title"
                aria-busy={aiLoading}
              >
                <div className="guidance-heading">
                  <div>
                    <div className="card-kicker">{t.healthInformation}</div>
                    <h2 id="ai-guidance-title">{t.guidance}</h2>
                  </div>
                  <div className="badge-stack">
                    <span
                      className={`mode-badge ${aiResult?.mode === 'gemini' ? 'gemini-badge' : ''}`}
                    >
                      {aiResult?.mode === 'gemini'
                        ? 'GEMINI'
                        : aiResult?.mode === 'demo'
                        ? t.demo
                        : 'AI'}
                    </span>
                    {aiResult?.mode === 'gemini' && aiResult?.model && (
                      <small className="model-tag">{aiResult.model}</small>
                    )}
                  </div>
                </div>
                <p className="guidance-description">{t.guidanceDescription}</p>
                {aiResult?.notice && (
                  <p className="summary-note demo-notice-banner" role="status">
                    {aiResult.notice}
                  </p>
                )}
                {aiLoading && (
                  <div className="loading-state" role="status">
                    <span className="spinner" aria-hidden="true" />
                    <span>{t.loading}</span>
                  </div>
                )}
                {aiError && (
                  <div className="summary-note error-notice" role="alert">
                    <Icon type="shield" />
                    <p>{aiError}</p>
                  </div>
                )}
                {aiResult?.response && (
                  <div className="ai-response" aria-live="polite">
                    <div className="guidance-toolbar">
                      <strong>{t.guidance}</strong>
                      <button
                        type="button"
                        className="outline speech-action"
                        onClick={readGuidance}
                        aria-pressed={speaking}
                      >
                        {speaking ? t.stopGuidance : t.readGuidance}
                      </button>
                    </div>
                    {renderFormattedAiResponse(aiResult.response)}
                    {speechOutputError && (
                      <p className="error-text" role="status">
                        {speechOutputError}
                      </p>
                    )}
                  </div>
                )}
                <div className="summary-note disclaimer-box">
                  <Icon type="shield" />
                  <p>{t.medicalDisclaimer}</p>
                </div>
              </section>
            </div>

            <section className="handoff-actions" aria-label={t.consultationActions}>
              <div>
                <strong>{t.doctorSummaryTitle}</strong>
                <p>{t.copyPrintDescription}</p>
              </div>
              <div className="panel-foot actions">
                <button
                  type="button"
                  className="primary"
                  onClick={copySummary}
                  disabled={copying || aiLoading}
                >
                  {copying ? t.copying : t.copy}
                </button>
                <button type="button" className="outline" onClick={() => window.print()}>
                  {t.print}
                </button>
                <button type="button" className="outline" onClick={reset}>
                  {t.restart}
                </button>
              </div>
              {copyFeedback && (
                <p
                  className={`copy-feedback ${
                    copyFeedback === t.copyFailure ? 'copy-failure' : 'copy-success'
                  }`}
                  role={copyFeedback === t.copyFailure ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  {copyFeedback}
                </p>
              )}
            </section>
          </section>
        )}
      </main>

      <footer>
        <div className="footer-brand">
          <div className="brandmark">
            <Icon type="heart" />
          </div>
          <strong>Sanjeevani</strong>
        </div>
        <p>{t.footerIntro}</p>
        <p className="footer-disclaimer">{t.footerDisclaimer}</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
