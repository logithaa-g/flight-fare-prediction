import React, { useState } from 'react';
import axios from 'axios';
// NEW IMPORTS: User and LogOut icons are needed for the UI
import { Loader2, Plane, AlertTriangle, ArrowRight, Calendar, Settings, Clock, MapPin, TrendingUp, Sun, Moon, Languages, User, LogOut } from 'lucide-react'; 

// --- 1. TRANSLATION DATA ---
const translations = {
  en: {
    title: "Flight Fare Prediction",
    subtitle: "Input flight parameters to receive a market price prediction powered by your ML model.",
    journey_details: "Journey Details",
    source_city: "Source City",
    destination_city: "Destination City",
    departure_date: "Departure Date",
    flight_specs: "Flight Specifications",
    airline: "Airline",
    class: "Class",
    stops: "Stops",
    preferred_timings: "Preferred Timings",
    departure_slot: "Departure Slot",
    arrival_slot: "Arrival Slot",
    button_predict: "Get Market Price Estimate",
    button_calculating: "Calculating Prediction...",
    error_same_city: "Source and Destination cities cannot be the same. Please choose different cities for your flight.",
    error_invalid_price: "Received an invalid price format from the server. Check backend response structure.",
    error_connection: "Could not connect to your ML service. Please ensure your Python server is running locally at http://127.0.0.1:5000.",
    result_title: "Predicted Market Price",
    result_subtitle: "This estimate reflects the current valuation based on the parameters provided.",
    
    // Auth Labels
    sign_in_title: "Welcome Back",
    sign_up_title: "Create an Account",
    sign_out: "Sign Out",
    email: "Email Address",
    password: "Password",
    sign_in_button: "Sign In",
    sign_up_button: "Register",
    have_account: "Already have an account?",
    need_account: "Don't have an account?",
    switch_to_sign_in: "Sign In",
    switch_to_sign_up: "Sign Up",
    auth_success_mock: "Signed in successfully! Redirecting...",
    
    // City Labels
    Delhi_label: "Delhi", Mumbai_label: "Mumbai", Bangalore_label: "Bangalore",
    Kolkata_label: "Kolkata", Hyderabad_label: "Hyderabad", Chennai_label: "Chennai",
    
    // Airline Labels
    SpiceJet_label: "SpiceJet", AirAsia_label: "AirAsia", Vistara_label: "Vistara",
    GO_FIRST_label: "Go First", Indigo_label: "Indigo", Air_India_label: "Air India",
    
    // Class Labels
    Economy_label: "Economy", Business_label: "Business", First_label: "First Class",

    // Stops and Times (from previous iteration)
    stops_zero: "Zero (Non-stop)", stops_one: "One Stop", stops_two_or_more: "Two or More Stops",
    time_morning: "Morning (06:00 - 12:00)", time_afternoon: "Afternoon (12:00 - 18:00)", 
    time_evening: "Evening (18:00 - 22:00)", time_night: "Night (22:00 - 02:00)", 
    time_late_night: "Late Night (02:00 - 06:00)", time_early_morning: "Early Morning (04:00 - 08:00)",
  },
  hi: { // Hindi
    title: "फ्लाइट मूल्य विश्लेषक",
    subtitle: "अपने एमएल मॉडल द्वारा संचालित बाजार मूल्य पूर्वानुमान प्राप्त करने के लिए उड़ान पैरामीटर दर्ज करें।",
    journey_details: "यात्रा विवरण",
    source_city: "प्रस्थान शहर",
    destination_city: "गंतव्य शहर",
    departure_date: "प्रस्थान की तिथि",
    flight_specs: "उड़ान विनिर्देश",
    airline: "एयरलाइन",
    class: "कक्षा",
    stops: "ठहराव",
    preferred_timings: "पसंदीदा समय",
    departure_slot: "प्रस्थान स्लॉट",
    arrival_slot: "आगमन स्लॉट",
    button_predict: "बाजार मूल्य अनुमान प्राप्त करें",
    button_calculating: "पूर्वानुमान की गणना हो रही है...",
    error_same_city: "प्रस्थान और गंतव्य शहर समान नहीं हो सकते। कृपया अपनी उड़ान के लिए अलग-अलग शहर चुनें।",
    error_invalid_price: "सर्वर से एक अमान्य मूल्य प्रारूप प्राप्त हुआ। बैकएंड प्रतिक्रिया संरचना की जाँच करें।",
    error_connection: "आपकी एमएल सेवा से कनेक्ट नहीं हो सका। कृपया सुनिश्चित करें कि आपका पायथन सर्वर स्थानीय रूप से http://127.0.0.1:5000 पर चल रहा है।",
    result_title: "अनुमानित बाजार मूल्य",
    result_subtitle: "यह अनुमान प्रदान किए गए मापदंडों के आधार पर वर्तमान मूल्यांकन को दर्शाता है।",
    
    // Auth Labels
    sign_in_title: "आपका स्वागत है",
    sign_up_title: "खाता बनाएं",
    sign_out: "साइन आउट",
    email: "ईमेल पता",
    password: "पासवर्ड",
    sign_in_button: "साइन इन करें",
    sign_up_button: "पंजीकरण करें",
    have_account: "पहले से खाता है?",
    need_account: "खाता नहीं है?",
    switch_to_sign_in: "साइन इन करें",
    switch_to_sign_up: "साइन अप करें",
    auth_success_mock: "सफलतापूर्वक साइन इन किया गया! रीडायरेक्ट हो रहा है...",
    
    // City Labels
    Delhi_label: "दिल्ली", Mumbai_label: "मुंबई", Bangalore_label: "बंगलौर",
    Kolkata_label: "कोलकाता", Hyderabad_label: "हैदराबाद", Chennai_label: "चेन्नई",
    
    // Airline Labels
    SpiceJet_label: "स्पाइसजेट", AirAsia_label: "एयरएशिया", Vistara_label: "विस्तारा",
    GO_FIRST_label: "गो फर्स्ट", Indigo_label: "इंडिगो", Air_India_label: "एयर इंडिया",
    
    // Class Labels
    Economy_label: "इकोनॉमी", Business_label: "बिजनेस", First_label: "फर्स्ट क्लास",

    // Stops and Times (from previous iteration)
    stops_zero: "शून्य (नॉन-स्टॉप)", stops_one: "एक ठहराव", stops_two_or_more: "दो या अधिक ठहराव",
    time_morning: "सुबह (06:00 - 12:00)", time_afternoon: "दोपहर (12:00 - 18:00)", 
    time_evening: "शाम (18:00 - 22:00)", time_night: "रात (22:00 - 02:00)", 
    time_late_night: "देर रात (02:00 - 06:00)", time_early_morning: "भोर (04:00 - 08:00)",
  },
  kn: { // Kannada
    title: "ವಿಮಾನ ದರ ವಿಶ್ಲೇಷಕ",
    subtitle: "ನಿಮ್ಮ ML ಮಾದರಿಯಿಂದ ನಡೆಸಲ್ಪಡುವ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮುನ್ಸೂಚನೆಯನ್ನು ಪಡೆಯಲು ವಿಮಾನ ನಿಯತಾಂಕಗಳನ್ನು ನಮೂದಿಸಿ.",
    journey_details: "ಪ್ರಯಾಣ ವಿವರಗಳು",
    source_city: "ಮೂಲ ನಗರ",
    destination_city: "ಗಮ್ಯಸ್ಥಾನ ನಗರ",
    departure_date: "ಪ್ರಯಾಣದ ದಿನಾಂಕ",
    flight_specs: "ವಿಮಾನದ ವಿವರಣೆಗಳು",
    airline: "ಏರ್ಲೈನ್",
    class: "ವರ್ಗ",
    stops: "ನಿಲುಗಡೆಗಳು",
    preferred_timings: "ಆದ್ಯತೆಯ ಸಮಯಗಳು",
    departure_slot: "ಪ್ರಯಾಣದ ಸ್ಲಾಟ್",
    arrival_slot: "ಆಗಮನದ ಸ್ಲಾಟ್",
    button_predict: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಯ ಅಂದಾಜು ಪಡೆಯಿರಿ",
    button_calculating: "ಮುನ್ಸೂಚನೆಯನ್ನು ಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    error_same_city: "ಮೂಲ ಮತ್ತು ಗಮ್ಯಸ್ಥಾನ ನಗರಗಳು ಒಂದೇ ಆಗಿರಬಾರದು. ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಿಮಾನಕ್ಕಾಗಿ ಬೇರೆ ನಗರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    error_invalid_price: "ಸರ್ವರ್‌ನಿಂದ ಅಮಾನ್ಯ ಬೆಲೆ ಸ್ವರೂಪವನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ಬ್ಯಾಕೆಂಡ್ ಪ್ರತಿಕ್ರಿಯೆ ರಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
    error_connection: "ನಿಮ್ಮ ML ಸೇವೆಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೈಥಾನ್ ಸರ್ವರ್ ಸ್ಥಳೀಯವಾಗಿ http://127.0.0.1:5000 ನಲ್ಲಿ ರನ್ ಆಗುತ್ತಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    result_title: "ಮುನ್ಸೂಚಿಸಲಾದ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ",
    result_subtitle: "ಈ ಅಂದಾಜು ಒದಗಿಸಿದ ನಿಯತಾಂಕಗಳನ್ನು ಆಧರಿಸಿ ಪ್ರಸ್ತುತ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರತಿಬಿಂಬಿಸುತ್ತದೆ.",
    
    // Auth Labels
    sign_in_title: "ಮತ್ತೆ ಸ್ವಾಗತ",
    sign_up_title: "ಖಾತೆಯನ್ನು ರಚಿಸಿ",
    sign_out: "ಸೈನ್ ಔಟ್",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    password: "ಪಾಸ್ವರ್ಡ್",
    sign_in_button: "ಸೈನ್ ಇನ್ ಮಾಡಿ",
    sign_up_button: "ನೋಂದಾಯಿಸಿ",
    have_account: "ಈಗಾಗಲೇ ಖಾತೆ ಹೊಂದಿದ್ದೀರಾ?",
    need_account: "ಖಾತೆ ಇಲ್ಲವೇ?",
    switch_to_sign_in: "ಸೈನ್ ಇನ್ ಮಾಡಿ",
    switch_to_sign_up: "ಸೈನ್ ಅಪ್ ಮಾಡಿ",
    auth_success_mock: "ಯಶಸ್ವಿಯಾಗಿ ಸೈನ್ ಇನ್ ಮಾಡಲಾಗಿದೆ! ಮರುನಿರ್ದೇಶಿಸಲಾಗುತ್ತಿದೆ...",
    
    // City Labels
    Delhi_label: "ದೆಹಲಿ", Mumbai_label: "ಮುಂಬೈ", Bangalore_label: "ಬೆಂಗಳೂರು",
    Kolkata_label: "ಕೋಲ್ಕತ್ತಾ", Hyderabad_label: "ಹೈದರಾಬಾದ್", Chennai_label: "ಚೆನ್ನೈ",
    
    // Airline Labels
    SpiceJet_label: "ಸ್ಪೈಸ್‌ಜೆಟ್", AirAsia_label: "ಏರ್ ಏಷ್ಯಾ", Vistara_label: "ವಿಸ್ಟಾರಾ",
    GO_FIRST_label: "ಗೋ ಫಸ್ಟ್", Indigo_label: "ಇಂಡಿಗೋ", Air_India_label: "ಏರ್ ಇಂಡಿಯಾ",

    // Class Labels
    Economy_label: "ಕಡಿಮೆ ದರದ", Business_label: "ವ್ಯಾಪಾರ", First_label: "ಪ್ರಥಮ ವರ್ಗ",

    // Stops and Times (from previous iteration)
    stops_zero: "ಶೂನ್ಯ (ನಾನ್-ಸ್ಟಾಪ್)", stops_one: "ಒಂದು ನಿಲುಗಡೆ", stops_two_or_more: "ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ನಿಲುಗಡೆಗಳು",
    time_morning: "ಬೆಳಿಗ್ಗೆ (06:00 - 12:00)", time_afternoon: "ಮಧ್ಯಾಹ್ನ (12:00 - 18:00)", 
    time_evening: "ಸಂಜೆ (18:00 - 22:00)", time_night: "ರಾತ್ರಿ (22:00 - 02:00)", 
    time_late_night: "ತಡ ರಾತ್ರಿ (02:00 - 06:00)", time_early_morning: "ಮುಂಜಾನೆ (04:00 - 08:00)",
  },
  te: { // Telugu
    title: "ఫ్లైట్ ధర విశ్లేషకుడు",
    subtitle: "మీ ML మోడల్ ద్వారా నడిచే మార్కెట్ ధర అంచనాను పొందడానికి ఫ్లైట్ పరామితులను నమోదు చేయండి.",
    journey_details: "ప్రయాణ వివరాలు",
    source_city: "మూల నగరం",
    destination_city: "గమ్యస్థాన నగరం",
    departure_date: "ప్రయాణ తేదీ",
    flight_specs: "ఫ్లైట్ లక్షణాలు",
    airline: "ఎయిర్‌లైన్",
    class: "క్లాస్",
    stops: "స్టాప్‌లు",
    preferred_timings: "అభిరుచిగల సమయాలు",
    departure_slot: "ప్రస్థానం స్లాట్",
    arrival_slot: "వచ్చే స్లాట్",
    button_predict: "మార్కెట్ ధర అంచనాను పొందండి",
    button_calculating: "అంచనా లెక్కిస్తున్నాం...",
    error_same_city: "మూల నగరం మరియు గమ్యస్థాన నగరం ఒకే కావు. దయచేసి వేర్వేరు నగరాలను ఎంచుకోండి.",
    error_invalid_price: "సర్వర్ నుండి చెల్లని ధర ఫార్మాట్ వచ్చింద. బ్యాకెండ్‌ను తనిఖీ చేయండి.",
    error_connection: "మీ ML సేవతో కనెక్ట్ కాలేదు. Python సర్వర్ నడుస్తున్నదో లేదో తనిఖీ చేయండి.",
    result_title: "అంచనా వేసిన మార్కెట్ ధర",
    result_subtitle: "మీరు ఇచ్చిన పరామితుల ఆధారంగా ఈ అంచనా ఇవ్వబడింది.",

    // Auth Labels
    sign_in_title: "తిరిగి స్వాగతం",
    sign_up_title: "ఖాతాను సృష్టించండి",
    sign_out: "సైన్ అవుట్",
    email: "ఈమెయిల్ చిరునామా",
    password: "పాస్వర్డ్",
    sign_in_button: "సైన్ ఇన్ చేయండి",
    sign_up_button: "నమోదు చేయండి",
    have_account: "ఇప్పటికే ఖాతా ఉందా?",
    need_account: "ఖాతా లేదా?",
    switch_to_sign_in: "సైన్ ఇన్ చేయండి",
    switch_to_sign_up: "సైన్ అప్ చేయండి",
    auth_success_mock: "విజయవంతంగా సైన్ ఇన్ చేయబడింది! దారి మళ్లిస్తున్నాం...",

    Delhi_label: "దిల్లీ", Mumbai_label: "ముంబై", Bangalore_label: "బెంగళూరు",
    Kolkata_label: "కొలకతా", Hyderabad_label: "హైదరాబాద్", Chennai_label: "చెన్నై",

    SpiceJet_label: "స్పైస్‌జెట్", AirAsia_label: "ఎయిర్ ఏషియా", Vistara_label: "విస్తారా",
    GO_FIRST_label: "గో ఫస్ట్", Indigo_label: "ఇండిగో", Air_India_label: "ఎయిర్ ఇండియా",

    Economy_label: "ఎకానమీ", Business_label: "బిజినెస్", First_label: "ఫస్ట్ క్లాస్",

    stops_zero: "జీరో (నాన్‌స్టాప్)", stops_one: "ఒక స్టాప్", stops_two_or_more: "రెండు లేదా ఎక్కువ స్టాప్‌లు",
    time_morning: "ఉదయం (06:00 - 12:00)", time_afternoon: "మధ్యాహ్నం (12:00 - 18:00)",
    time_evening: "సాయంత్రం (18:00 - 22:00)", time_night: "రాత్రి (22:00 - 02:00)",
    time_late_night: "అర్ధరాత్రి (02:00 - 06:00)", time_early_morning: "వేకువ (04:00 - 08:00)",
  },

  ml: { // Malayalam
    title: "ഫ്ലൈറ്റ് വില വിശകലനം",
    subtitle: "നിങ്ങളുടെ ML മോഡലിൽ പ്രവർത്തിക്കുന്ന മാർക്കറ്റ് വില പ്രവചനം ലഭിക്കാൻ ഫ്ലൈറ്റ് പാരാമീറ്ററുകൾ നൽകുക.",
    journey_details: "യാത്രാ വിവരങ്ങൾ",
    source_city: "മൂല നഗരം",
    destination_city: "ലക്ഷ്യ നഗരം",
    departure_date: "പുറപ്പെടുന്ന തീയതി",
    flight_specs: "ഫ്ലൈറ്റ് പ്രത്യേകതകൾ",
    airline: "എയർലൈൻ",
    class: "ക്ലാസ്",
    stops: "സ്റ്റോപ്പുകൾ",
    preferred_timings: "ആവശ്യമുള്ള സമയങ്ങൾ",
    departure_slot: "പുറപ്പെടുന്ന സമയം",
    arrival_slot: "വരുന്ന സമയം",
    button_predict: "മാർക്കറ്റ് വില പ്രവചനം നേടുക",
    button_calculating: "പ്രവചനം കണക്കാക്കുന്നു...",
    error_same_city: "മൂലവും ലക്ഷ്യ നഗരവും ഒരുപോലെയാകാൻ പാടില്ല. ദയവായി വേറെ നഗരങ്ങൾ തിരഞ്ഞെടുക്കുക.",
    error_invalid_price: "സെർവർ അവ്യക്തമായ വില ഫോർമാറ്റ് തിരികെ നൽകി. ബാക്കൻഡ് പരിശോധിക്കുക.",
    error_connection: "ML സേവനവുമായി കണക്റ്റുചെയ്യാൻ കഴിഞ്ഞില്ല. Python സെർവർ പ്രവർത്തിക്കുന്നുണ്ടോ എന്ന് പരിശോധിക്കുക.",
    result_title: "പ്രവചിച്ച മാർക്കറ്റ് വില",
    result_subtitle: "നൽകിയ പാരാമീറ്ററുകൾ അടിസ്ഥാനമാക്കിയുള്ളതാണ് ഈ പ്രവചനം.",

    // Auth Labels
    sign_in_title: "വീണ്ടും സ്വാഗതം",
    sign_up_title: "ഒരു അക്കൗണ്ട് സൃഷ്ടിക്കുക",
    sign_out: "സൈൻ ഔട്ട്",
    email: "ഇമെയിൽ വിലാസം",
    password: "പാസ്വേർഡ്",
    sign_in_button: "സൈൻ ഇൻ ചെയ്യുക",
    sign_up_button: "രജിസ്റ്റർ ചെയ്യുക",
    have_account: "നിങ്ങൾക്ക് ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ?",
    need_account: "അക്കൗണ്ട് ഇല്ലേ?",
    switch_to_sign_in: "സൈൻ ഇൻ ചെയ്യുക",
    switch_to_sign_up: "സൈൻ അപ്പ് ചെയ്യുക",
    auth_success_mock: "വിജയകരമായി സൈൻ ഇൻ ചെയ്തു! റീഡയറക്‌ടുചെയ്യുന്നു...",

    Delhi_label: "ഡെൽഹി", Mumbai_label: "മുംബൈ", Bangalore_label: "ബെംഗളൂരു",
    Kolkata_label: "കൊൽക്കത്ത", Hyderabad_label: "ഹൈദരാബാദ്", Chennai_label: "ചെന്നൈ",

    SpiceJet_label: "സ്പൈസ്‌ജെറ്റ്", AirAsia_label: "എയർ ഏഷ്യ", Vistara_label: "വിസ്റ്റാര",
    GO_FIRST_label: "ഗോ ഫസ്റ്റ്", Indigo_label: "ഇൻഡിഗോ", Air_India_label: "എയർ ഇന്ത്യ",

    Economy_label: "ഇക്കോണമി", Business_label: "ബിസിനസ്", First_label: "ഫസ്റ്റ് ക്ലാസ്",

    stops_zero: "സീറോ (നോൺ സ്റ്റോപ്പ്)", stops_one: "ഒന്ന് സ്റ്റോപ്പ്", stops_two_or_more: "രണ്ട് അല്ലെങ്കിൽ കൂടുതൽ സ്റ്റോപ്പുകൾ",
    time_morning: "രാവിലെ (06:00 - 12:00)", time_afternoon: "ഉച്ച കഴിഞ്ഞ് (12:00 - 18:00)",
    time_evening: "വൈകുന്നേരം (18:00 - 22:00)", time_night: "രാത്രി (22:00 - 02:00)",
    time_late_night: "അർധരാത്രി (02:00 - 06:00)", time_early_morning: "പുലർച്ചെ (04:00 - 08:00)",
  },

  ta: { // Tamil
    title: "விமான விலை பகுப்பாய்வு",
    subtitle: "உங்கள் ML மாதிரியால் இயக்கப்படும் சந்தை விலை கணிப்பைப் பெற விமான அளவுருக்களை உள்ளிடவும்.",
    journey_details: "பயண விவரங்கள்",
    source_city: "தொடக்க நகரம்",
    destination_city: "இலக்கு நகரம்",
    departure_date: "புறப்படும் தேதி",
    flight_specs: "விமான விவரங்கள்",
    airline: "விமான நிறுவனம்",
    class: "வகுப்பு",
    stops: "நிறுத்தங்கள்",
    preferred_timings: "பிடித்த நேரங்கள்",
    departure_slot: "புறப்படும் நேரம்",
    arrival_slot: "வருகை நேரம்",
    button_predict: "சந்தை விலை கணிப்பைப் பெற",
    button_calculating: "கணிப்பு கணக்கிடுகிறது...",
    error_same_city: "தொடக்க நகரம் மற்றும் இலக்கு நகரம் ஒரேதாக இருக்கக்கூடாது. வேறு நகரங்களைத் தேர்ந்தெடுக்கவும்.",
    error_invalid_price: "சர்வரில் இருந்து தவறான விலை வடிவம் வந்துள்ளது. backend ஐ சரிபார்க்கவும்.",
    error_connection: "ML சேவையுடன் இணைக்க முடியவில்லை. Python server இயங்குகிறதா என சரிபார்க்கவும்.",
    result_title: "கணிக்கப்பட்ட சந்தை விலை",
    result_subtitle: "நீங்கள் வழங்கிய அளவுருக்களின் அடிப்படையில் இந்த கணிப்பு உருவாக்கப்பட்டது.",

    // Auth Labels
    sign_in_title: "மீண்டும் வருக",
    sign_up_title: "ஒரு கணக்கை உருவாக்கவும்",
    sign_out: "வெளியேறு",
    email: "மின்னஞ்சல் முகவரி",
    password: "கடவுச்சொல்",
    sign_in_button: "உள்நுழையவும்",
    sign_up_button: "பதிவு செய்யவும்",
    have_account: "ஏற்கனவே கணக்கு உள்ளதா?",
    need_account: "கணக்கு இல்லையா?",
    switch_to_sign_in: "உள்நுழையவும்",
    switch_to_sign_up: "பதிவு செய்யவும்",
    auth_success_mock: "வெற்றிகரமாக உள்நுழைந்தது! திசைதிருப்பப்படுகிறது...",

    Delhi_label: "டெல்லி", Mumbai_label: "மும்பை", Bangalore_label: "பெங்களூரு",
    Kolkata_label: "கொல்கத்தா", Hyderabad_label: "ஹைதராபாத்", Chennai_label: "சென்னை",

    SpiceJet_label: "ஸ்பைஸ்ஜெட்", AirAsia_label: "ஏர் ஏஷியா", Vistara_label: "விஸ்தாரா",
    GO_FIRST_label: "கோ ஃபர்ஸ்ட்", Indigo_label: "இந்திகோ", Air_India_label: "ஏர் இந்தியா",

    Economy_label: "எகானமி", Business_label: "பிசினஸ்", First_label: "ஃபர்ஸ்ட் கிளாஸ்",

    stops_zero: "பூஜ்யம் (நான்–ஸ்டாப்)", stops_one: "ஒரு நிறுத்தம்", stops_two_or_more: "இரண்டு அல்லது மேலும் நிறுத்தங்கள்",
    time_morning: "காலை (06:00 - 12:00)", time_afternoon: "மதியம் (12:00 - 18:00)",
    time_evening: "மாலை (18:00 - 22:00)", time_night: "இரவு (22:00 - 02:00)",
    time_late_night: "நள்ளிரவு (02:00 - 06:00)", time_early_morning: "வைகறை (04:00 - 08:00)",
  },
};

// --- Helper function to get the correct translation string ---
const t = (lang, key) => translations[lang][key] || translations['en'][key];

// Mock data structure, UPDATED to use translation keys for dynamic labels
const options = {
  airlines: [
    { value: 'SpiceJet', key: 'SpiceJet_label' },
    { value: 'AirAsia', key: 'AirAsia_label' },
    { value: 'Vistara', key: 'Vistara_label' },
    { value: 'GO_FIRST', key: 'GO_FIRST_label' },
    { value: 'Indigo', key: 'Indigo_label' },
    { value: 'Air_India', key: 'Air_India_label' },
  ],
  cities: [
    { value: 'Delhi', key: 'Delhi_label' },
    { value: 'Mumbai', key: 'Mumbai_label' },
    { value: 'Bangalore', key: 'Bangalore_label' },
    { value: 'Kolkata', key: 'Kolkata_label' },
    { value: 'Hyderabad', key: 'Hyderabad_label' },
    { value: 'Chennai', key: 'Chennai_label' },
  ],
  times: [
    { value: 'Morning', key: 'time_morning' },
    { value: 'Afternoon', key: 'time_afternoon' },
    { value: 'Evening', key: 'time_evening' },
    { value: 'Night', key: 'time_night' },
    { value: 'Late_Night', key: 'time_late_night' },
    { value: 'Early_Morning', key: 'time_early_morning' },
  ],
  stops: [
    { value: 'zero', key: 'stops_zero' },
    { value: 'one', key: 'stops_one' },
    { value: 'two_or_more', key: 'stops_two_or_more' },
  ],
  classes: [
    { value: 'Economy', key: 'Economy_label' },
    { value: 'Business', key: 'Business_label' },
    { value: 'First', key: 'First_label' },
  ],
  languages: [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी (Hindi)' },
    { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'ml', name: 'മലയാളം (Malayalam)' },
    { code: 'ta', name: 'தமிழ் (Tamil)' },
  ]
};

// --- 2. AUTHENTICATION COMPONENT (Inline) ---

// This component is displayed when the user is not logged in.
const AuthPage = ({ onAuthSuccess, translate, isDarkMode, getControlInputClasses, getMainCardClasses, getButtonClasses }) => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Reusing existing class functions for styling consistency
  const getAuthCardClasses = () => 
    isDarkMode 
      ? "bg-slate-800 p-8 rounded-2xl shadow-2xl shadow-blue-900/50 border border-slate-700 w-full max-w-lg transition-all duration-500" 
      : "bg-white p-8 rounded-2xl shadow-2xl shadow-indigo-200 w-full max-w-lg transition-all duration-500";
      
  const getAuthTitleClasses = () =>
    isDarkMode
      ? "text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300 mb-6 text-center"
      : "text-3xl font-extrabold text-indigo-700 mb-6 text-center";

  const getInputClasses = () =>
    isDarkMode
      ? "w-full p-3 border border-slate-700 bg-slate-700 text-white rounded-xl shadow-inner transition duration-300 ease-in-out focus:ring-4 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-blue-500"
      : "w-full p-3 border border-gray-300 bg-gray-50 text-gray-800 rounded-xl shadow-sm transition duration-300 ease-in-out focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none hover:border-indigo-400";

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // --- MOCK AUTHENTICATION LOGIC ---
    // In a real application, you would use axios.post to call your backend /signin or /signup API.
    
    setTimeout(() => {
      setIsLoading(false);
      
      if (email === 'test@user.com' && password === 'password') {
        // Mock successful login
        onAuthSuccess({ id: 'mock-user-123', email });
      } else if (isSignIn) {
        // Mock login failure
        setError("Invalid credentials. Use 'test@user.com' and 'password'.");
      } else {
         // Mock successful signup (and immediate sign-in)
         onAuthSuccess({ id: 'mock-new-user-456', email });
      }

    }, 1500); // Simulate network latency
    // --- END MOCK AUTH LOGIC ---
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={getAuthCardClasses()}>
        <h2 className={getAuthTitleClasses()}>
          {translate(isSignIn ? 'sign_in_title' : 'sign_up_title')}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1" htmlFor="email">
              {translate('email')}
            </label>
            <input 
              type="email" 
              id="email"
              placeholder="example@email.com"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className={getInputClasses()}
              required 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1" htmlFor="password">
              {translate('password')}
            </label>
            <input 
              type="password" 
              id="password"
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className={getInputClasses()}
              required 
            />
          </div>
          
          {error && <p className="text-sm text-red-400 text-center">{error}</p>}

          <button 
            type="submit" 
            disabled={isLoading}
            className={`${getButtonClasses()} ${isLoading ? 'opacity-70' : ''}`}
          >
            {isLoading ? (
              <Loader2 className="h-6 w-6 animate-spin mx-auto" />
            ) : (
              translate(isSignIn ? 'sign_in_button' : 'sign_up_button')
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          <span className={isDarkMode ? 'text-slate-400' : 'text-gray-500'}>
            {translate(isSignIn ? 'need_account' : 'have_account')}
          </span>
          <button 
            onClick={() => { setIsSignIn(!isSignIn); setError(null); }} 
            className="ml-2 font-semibold text-indigo-400 hover:text-indigo-300 transition"
            type="button"
          >
            {translate(isSignIn ? 'switch_to_sign_up' : 'switch_to_sign_in')}
          </button>
        </p>
      </div>
    </div>
  );
};

// --- 3. MAIN APP COMPONENT (Renamed from FlightPricePredictor) ---

function App() { // Renamed the function to App
  // --- AUTHENTICATION STATE (NEW) ---
  const [user, setUser] = useState(null); // null means logged out
  // -----------------------------------
  
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to Dark Mode
  const [language, setLanguage] = useState('en'); // Default to English
  
  const [formData, setFormData] = useState({
    airline: options.airlines[0].value,
    source_city: options.cities[0].value,
    destination_city: options.cities[1].value,
    departure_date: new Date().toISOString().split('T')[0], // Default to today
    departure_time: options.times[0].value,
    arrival_time: options.times[0].value,
    stops: options.stops[0].value,
    class: options.classes[0].value,
  });

  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const translate = (key) => t(language, key);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // --- NEW AUTH HANDLERS ---
  const handleAuthSuccess = (userData) => {
    setUser(userData); 
    setError(null);
    // In a real app, you would save tokens/user data here
  };

  const handleSignOut = () => {
    setUser(null);
    setPrediction(null); // Clear prediction result on sign out
    setError(null); // Clear any errors
    // In a real app, you would clear tokens/session here
  };
  // -------------------------

  // --- Conditional Class Helpers (Kept as is) ---

  const getContainerClasses = () => 
    isDarkMode 
      ? "min-h-screen bg-slate-900 flex items-center justify-center p-4 sm:p-12 transition-colors duration-500" 
      : "min-h-screen bg-indigo-50 flex items-center justify-center p-4 sm:p-12 transition-colors duration-500";
      
  const getMainCardClasses = () => 
    isDarkMode 
      ? "bg-slate-900 p-0 sm:p-0 rounded-3xl w-full max-w-5xl transition-all duration-500 relative" 
      : "bg-white p-0 sm:p-0 rounded-3xl shadow-2xl shadow-indigo-200 w-full max-w-5xl transition-all duration-500 relative";

  const getHeaderClasses = () => 
    isDarkMode 
      ? "text-center mb-10 p-6 bg-slate-800 rounded-2xl shadow-2xl shadow-blue-900/50 border border-slate-700"
      : "text-center mb-10 p-6 bg-white rounded-2xl shadow-xl shadow-indigo-100 border border-indigo-100";
      
  const getHeaderTitleClasses = () =>
    isDarkMode
      ? "text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300 mb-2"
      : "text-5xl font-extrabold text-indigo-700 mb-2";

  const getSubTextClasses = () => isDarkMode ? "text-slate-400 text-lg" : "text-gray-500 text-lg";

  const getSectionCardClasses = () =>
    isDarkMode 
      ? "bg-slate-800 p-6 rounded-2xl shadow-xl transition duration-500 hover:shadow-2xl border border-slate-700"
      : "bg-indigo-50 p-6 rounded-2xl shadow-lg transition duration-500 hover:shadow-xl border border-indigo-200";

  const getSectionTitleClasses = () => isDarkMode ? "text-2xl font-bold text-blue-400" : "text-2xl font-bold text-indigo-600";
  
  const getLabelClasses = () => isDarkMode ? "text-sm font-light text-slate-400" : "text-sm font-light text-gray-600";

  const getInputClasses = () =>
    isDarkMode
      ? "w-full p-3 border border-slate-700 bg-slate-800 text-white rounded-xl shadow-inner transition duration-300 ease-in-out focus:ring-4 focus:ring-blue-500 focus:border-blue-500 outline-none hover:border-blue-500"
      : "w-full p-3 border border-gray-300 bg-white text-gray-800 rounded-xl shadow-sm transition duration-300 ease-in-out focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none hover:border-indigo-400";

  // Helper for the header select control for better contrast
  const getControlInputClasses = () => 
    isDarkMode
        ? "bg-slate-700 text-white border-slate-600 hover:border-blue-500 focus:ring-blue-500"
        : "bg-white text-gray-800 border-gray-300 hover:border-indigo-400 focus:ring-indigo-400";

  const getButtonClasses = () =>
    isDarkMode
      ? `w-full py-4 text-xl font-extrabold rounded-xl transition duration-300 ease-in-out bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg shadow-blue-800/50 hover:from-blue-700 hover:to-blue-900 hover:shadow-xl hover:shadow-blue-900/50 transform hover:scale-[1.005] disabled:bg-slate-700 disabled:shadow-md disabled:scale-100 disabled:cursor-not-allowed`
      : `w-full py-4 text-xl font-extrabold rounded-xl transition duration-300 ease-in-out bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-[1.005] disabled:bg-indigo-400 disabled:shadow-md disabled:scale-100 disabled:cursor-not-allowed`;

  const getErrorClasses = () => 
    isDarkMode
      ? "mt-8 p-4 bg-red-800 border border-red-600 text-red-300 rounded-xl shadow-xl shadow-red-900/50 text-center flex items-center justify-center space-x-2"
      : "mt-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl shadow-md text-center flex items-center justify-center space-x-2";

  const getPredictionClasses = () =>
    isDarkMode
      ? "mt-10 p-8 bg-gradient-to-br from-green-700 to-green-900 border-4 border-green-500 rounded-2xl text-center shadow-2xl shadow-green-900/70 animate-fadeIn"
      : "mt-10 p-8 bg-green-100 border-4 border-green-400 rounded-2xl text-center shadow-lg animate-fadeIn";

  const getPredictionTitleClasses = () => isDarkMode ? "text-2xl font-semibold text-green-300" : "text-2xl font-semibold text-green-800";
  const getPredictionPriceClasses = () => isDarkMode ? "text-7xl font-extrabold text-white" : "text-7xl font-extrabold text-green-700";
  const getPredictionSubClasses = () => isDarkMode ? "text-sm mt-3 text-green-300 opacity-80" : "text-sm mt-3 text-green-600";

  // --- Event Handlers (Kept as is) ---
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setPrediction(null);
    setError(null);

    // === VALIDATION CHECK (using translation key for error) ===
    if (formData.source_city === formData.destination_city) {
        setError(translate('error_same_city'));
        setIsLoading(false);
        return; // Stop submission
    }
    // ======================================

    try {
      // NOTE: Only logged-in users can use the prediction service in this implementation
      const apiBase = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';
      const response = await axios.post(`${apiBase}/predict`, formData);
      const result = response.data.prediction;
      
      if (typeof result === 'number' && !isNaN(result)) {
        setPrediction(result);
      } else {
        setError(translate('error_invalid_price'));
      }
      
    } catch (apiError) {
      console.error('Error fetching prediction:', apiError);
      setError(translate('error_connection'));
      setPrediction(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Input wrapper with conditional styling
  const InputGroup = ({ labelKey, name, children, icon: Icon }) => (
    <div className="flex flex-col space-y-1">
      <label htmlFor={name} className={`${getLabelClasses()} flex items-center space-x-2`}>
        {Icon && <Icon className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-indigo-600'}`} />}
        <span>{translate(labelKey)}</span>
      </label>
      {children}
    </div>
  );

  const formattedPrediction = prediction !== null 
    ? `₹${prediction.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : '';

  return (
    <div className={getContainerClasses()}>
      <div className={getMainCardClasses()}>
        
        {/* --- CONTROLS: THEME, LANGUAGE, AND AUTH LINK --- */}
        <div className="absolute top-4 right-4 flex space-x-2 z-10">
          
            {/* Language Selector */}
            <div className="relative">
                <Languages className={`w-5 h-5 absolute top-1/2 left-3 transform -translate-y-1/2 pointer-events-none
                                    ${isDarkMode ? 'text-blue-400' : 'text-indigo-600'}`} />
                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className={`appearance-none w-full py-2 pl-10 pr-4 text-sm font-medium rounded-full border shadow-md transition duration-300 ease-in-out focus:ring-2 focus:outline-none ${getControlInputClasses()}`}
                >
                    {options.languages.map((lang) => (
                        <option key={lang.code} value={lang.code}>{lang.name}</option>
                    ))}
                </select>
            </div>
            
            {/* Theme Toggle Button */}
            <button
                onClick={toggleTheme}
                className={`p-3 rounded-full transition-colors duration-300 shadow-md
                            ${isDarkMode ? 'bg-slate-700 text-yellow-400 hover:bg-slate-600' : 'bg-white text-indigo-600 hover:bg-indigo-50'}`}
                aria-label="Toggle dark mode"
            >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            {/* NEW: Sign In / Sign Out Button */}
            {user ? (
                <button
                    onClick={handleSignOut}
                    className="p-3 rounded-full transition-colors duration-300 shadow-md bg-red-600 text-white hover:bg-red-700"
                    title={translate('sign_out')}
                >
                    <LogOut className="w-5 h-5" />
                </button>
            ) : (
                <div className={`p-3 rounded-full transition-colors duration-300 shadow-md ${isDarkMode ? 'bg-slate-700 text-blue-400' : 'bg-white text-indigo-600'}`} title="Sign In Required">
                    <User className="w-5 h-5" />
                </div>
            )}
        </div>


        {/* --- CONDITIONAL RENDERING --- */}
        {user ? (
          // --- Main Content: Flight Price Predictor Form ---
          <>
            {/* Header Section (Only visible when signed in) */}
            <div className={getHeaderClasses()}>
                <div className={`inline-block p-4 rounded-full mb-3 shadow-xl 
                                ${isDarkMode ? 'bg-blue-600' : 'bg-indigo-600'}`}>
                    <Plane className={`w-10 h-10 text-white transform rotate-45`} />
                </div>
                <h1 className={getHeaderTitleClasses()}>
                    {translate('title')}
                </h1>
                <p className={getSubTextClasses()}>
                    {translate('subtitle')}
                </p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* --- 1. ROUTE & DATE GROUP --- */}
              <div className={getSectionCardClasses()}>
                <h3 className={`${getSectionTitleClasses()} mb-6 flex items-center space-x-2`}>
                  <MapPin className="w-6 h-6" /> <span>{translate('journey_details')}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Source City (Now Translated) */}
                  <InputGroup labelKey="source_city" name="source_city">
                    <select name="source_city" value={formData.source_city} onChange={handleChange} className={getInputClasses()} required>
                      {options.cities.map(c => <option key={c.value} value={c.value}>{translate(c.key)}</option>)}
                    </select>
                  </InputGroup>

                  {/* Destination City (Now Translated) */}
                  <InputGroup labelKey="destination_city" name="destination_city">
                    <select name="destination_city" value={formData.destination_city} onChange={handleChange} className={getInputClasses()} required>
                      {options.cities.map(c => <option key={c.value} value={c.value}>{translate(c.key)}</option>)}
                    </select>
                  </InputGroup>

                  {/* Departure Date (Label is translated) */}
                  <InputGroup labelKey="departure_date" name="departure_date" icon={Calendar}>
                    <input
                      type="date"
                      name="departure_date"
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.departure_date}
                      onChange={handleChange}
                      className={`${getInputClasses()} appearance-none ${isDarkMode ? 'text-white' : 'text-gray-800'}`} 
                      required
                    />
                  </InputGroup>
                </div>
              </div>


              {/* --- 2. FLIGHT SPECIFICATIONS & STOPS GROUP --- */}
              <div className={getSectionCardClasses()}>
                <h3 className={`${getSectionTitleClasses()} mb-6 flex items-center space-x-2`}>
                  <Settings className="w-6 h-6" /> <span>{translate('flight_specs')}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Airline (Now Translated) */}
                  <InputGroup labelKey="airline" name="airline">
                    <select name="airline" value={formData.airline} onChange={handleChange} className={getInputClasses()} required>
                      {options.airlines.map(a => <option key={a.value} value={a.value}>{translate(a.key)}</option>)}
                    </select>
                  </InputGroup>

                  {/* Class (Now Translated) */}
                  <InputGroup labelKey="class" name="class">
                    <select name="class" value={formData.class} onChange={handleChange} className={getInputClasses()} required>
                      {options.classes.map(c => <option key={c.value} value={c.value}>{translate(c.key)}</option>)}
                    </select>
                  </InputGroup>
                  
                  {/* Stops (Already translated) */}
                  <InputGroup labelKey="stops" name="stops">
                    <select name="stops" value={formData.stops} onChange={handleChange} className={getInputClasses()} required>
                      {options.stops.map(s => <option key={s.value} value={s.value}>{translate(s.key)}</option>)}
                    </select>
                  </InputGroup>
                </div>
              </div>
              
              {/* --- 3. TIMING GROUP --- */}
              <div className={getSectionCardClasses()}>
                <h3 className={`${getSectionTitleClasses()} mb-6 flex items-center space-x-2`}>
                  <Clock className="w-6 h-6" /> <span>{translate('preferred_timings')}</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {/* Departure Time Field (Already translated) */}
                  <InputGroup labelKey="departure_slot" name="departure_time">
                    <select name="departure_time" value={formData.departure_time} onChange={handleChange} className={getInputClasses()} required>
                      {options.times.map(t => <option key={t.value} value={t.value}>{translate(t.key)}</option>)}
                    </select>
                  </InputGroup>

                  {/* Arrival Time Field (Already translated) */}
                  <InputGroup labelKey="arrival_slot" name="arrival_time">
                    <select name="arrival_time" value={formData.arrival_time} onChange={handleChange} className={getInputClasses()} required>
                      {options.times.map(t => <option key={t.value} value={t.value}>{translate(t.key)}</option>)}
                    </select>
                  </InputGroup>
                </div>
              </div>

              {/* --- SUBMIT BUTTON --- */}
              <button
                type="submit"
                disabled={isLoading}
                className={`${getButtonClasses()} flex items-center justify-center space-x-3`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-6 w-6 animate-spin" /> 
                    <span>{translate('button_calculating')}</span>
                  </>
                ) : (
                  <span><ArrowRight className="inline w-5 h-5 mr-2" /> {translate('button_predict')}</span>
                )}
              </button>
            </form>

            {/* --- ERROR FEEDBACK --- */}
            {error && (
                <div className={getErrorClasses()}>
                    <AlertTriangle className="h-5 w-5" />
                    <p className="font-medium">{error}</p>
                </div>
            )}

            {/* --- SUCCESS RESULT --- */}
            {prediction !== null && (
              <div className={getPredictionClasses()}>
                <p className={`${getPredictionTitleClasses()} mb-1 flex items-center justify-center space-x-2`}>
                  <TrendingUp className="w-6 h-6" /> <span>{translate('result_title')}</span>
                </p>
                <h2 className={getPredictionPriceClasses()}>
                  {formattedPrediction}
                </h2>
                <p className={getPredictionSubClasses()}>
                    {translate('result_subtitle')}
                </p>
              </div>
            )}
          </>
        ) : (
          // --- Authentication Page (When logged out) ---
          <AuthPage 
            onAuthSuccess={handleAuthSuccess} 
            translate={translate}
            isDarkMode={isDarkMode}
            getControlInputClasses={getControlInputClasses}
            getMainCardClasses={getMainCardClasses}
            getButtonClasses={getButtonClasses}
          />
        )}

      </div>
    </div>
  );
}

export default App;