export const LANGUAGES = [
  { code: 'hi', label: 'हिंदी' },
  { code: 'mr', label: 'मराठी' },
  { code: 'en', label: 'English' }
];

const words = {
  en: {
    language: 'Language', subtitleCustomer: 'Sell Plastic from Home & Earn Money!',
    subtitleStaff: 'Partner & Admin Portal', name: 'Your Full Name', phone: 'Mobile Number (10 digits)',
    continue: 'Continue →', staffLogin: 'Delivery Partner / Staff Login', customerLogin: '← Back to Customer Login',
    partner: '🚚 Pickup Partner', admin: '👑 Owner Admin', logout: 'Logout'
  },
  hi: {
    language: 'भाषा', subtitleCustomer: 'घर बैठे प्लास्टिक बेचें और पैसे कमाएँ!',
    subtitleStaff: 'पार्टनर और एडमिन पोर्टल', name: 'आपका पूरा नाम', phone: 'मोबाइल नंबर (10 अंक)',
    continue: 'आगे बढ़ें →', staffLogin: 'डिलीवरी पार्टनर / स्टाफ लॉगिन', customerLogin: '← ग्राहक लॉगिन पर वापस जाएँ',
    partner: '🚚 पिकअप पार्टनर', admin: '👑 ओनर एडमिन', logout: 'लॉगआउट'
  },
  mr: {
    language: 'भाषा', subtitleCustomer: 'घरबसल्या प्लास्टिक विकून पैसे कमवा!',
    subtitleStaff: 'पार्टनर आणि ॲडमिन पोर्टल', name: 'तुमचे पूर्ण नाव', phone: 'मोबाईल नंबर (१० अंक)',
    continue: 'पुढे जा →', staffLogin: 'डिलिव्हरी पार्टनर / स्टाफ लॉगिन', customerLogin: '← ग्राहक लॉगिनवर परत जा',
    partner: '🚚 पिकअप पार्टनर', admin: '👑 ओनर ॲडमिन', logout: 'लॉगआउट'
  }
};

const panelWords = {
  en: {
    greeting: 'Namaste', todayRates: "Today's Plastic Rates (₹/kg)", bookPickup: 'Book Plastic Pickup',
    category: 'Choose Plastic Category:', weight: 'Approximate Weight (in kg):', earnings: 'Estimated Earnings',
    photo: 'Plastic Waste Photo (Optional):', address: 'Pickup Address:', payment: 'How will you receive payment?',
    gps: 'Add Current Live GPS Location', confirm: 'Confirm Pickup & Send WhatsApp 🚀', refresh: 'Refresh',
    pendingNone: 'No pending pickups right now.', exactWeight: 'Enter Exact Weight', complete: 'Weight Confirm & Payment Done',
    businessStock: 'Business & Stock Summary', ratesUpdate: 'Update Plastic Rates (₹/kg)', saveRates: 'Save Rates',
    sell: 'Sell Plastic to Recycling Company', company: 'Recycling Company Name', soldWeight: 'Weight Sold (kg)',
    soldAmount: 'Total Amount Received (₹)', saleRecord: 'Record B2B Sale', bought: 'Total Purchased',
    sold: 'Sold to Recycling Company', remaining: 'Remaining Stock', net: 'Net Cashflow'
  },
  hi: {
    greeting: 'नमस्ते', todayRates: 'आज के प्लास्टिक के भाव (₹/किलो)', bookPickup: 'प्लास्टिक पिकअप बुक करें',
    category: 'प्लास्टिक की श्रेणी चुनें:', weight: 'अनुमानित वजन (किलो में):', earnings: 'अनुमानित कमाई',
    photo: 'प्लास्टिक कचरे की फोटो (वैकल्पिक):', address: 'पिकअप का पता:', payment: 'पैसे कैसे लेंगे?',
    gps: 'वर्तमान लाइव GPS लोकेशन जोड़ें', confirm: 'पिकअप कन्फर्म करें और WhatsApp भेजें 🚀', refresh: 'रीफ्रेश',
    pendingNone: 'अभी कोई पेंडिंग पिकअप नहीं है।', exactWeight: 'सही वजन दर्ज करें', complete: 'वजन कन्फर्म और पेमेंट पूरा',
    businessStock: 'बिजनेस और स्टॉक का हिसाब', ratesUpdate: 'प्लास्टिक के भाव अपडेट करें (₹/किलो)', saveRates: 'भाव सेव करें',
    sell: 'रीसाइक्लिंग कंपनी को प्लास्टिक बेचें', company: 'रीसाइक्लिंग कंपनी का नाम', soldWeight: 'बेचा गया वजन (किलो)',
    soldAmount: 'कुल मिली रकम (₹)', saleRecord: 'B2B बिक्री दर्ज करें', bought: 'कुल खरीदा',
    sold: 'रीसाइक्लिंग कंपनी को बेचा', remaining: 'बचा हुआ स्टॉक', net: 'कुल नेट कैश फ्लो'
  },
  mr: {
    greeting: 'नमस्कार', todayRates: 'आजचे प्लास्टिकचे दर (₹/किलो)', bookPickup: 'प्लास्टिक पिकअप बुक करा',
    category: 'प्लास्टिकचा प्रकार निवडा:', weight: 'अंदाजे वजन (किलोमध्ये):', earnings: 'अंदाजे कमाई',
    photo: 'प्लास्टिक कचऱ्याचा फोटो (पर्यायी):', address: 'पिकअपचा पत्ता:', payment: 'पैसे कसे घेणार?',
    gps: 'सध्याचे GPS लोकेशन जोडा', confirm: 'पिकअप निश्चित करा आणि WhatsApp पाठवा 🚀', refresh: 'रिफ्रेश',
    pendingNone: 'सध्या कोणतेही पेंडिंग पिकअप नाही.', exactWeight: 'अचूक वजन टाका', complete: 'वजन निश्चित आणि पेमेंट पूर्ण',
    businessStock: 'व्यवसाय आणि स्टॉकचा हिशोब', ratesUpdate: 'प्लास्टिकचे दर अपडेट करा (₹/किलो)', saveRates: 'दर सेव्ह करा',
    sell: 'रीसायकलिंग कंपनीला प्लास्टिक विका', company: 'रीसायकलिंग कंपनीचे नाव', soldWeight: 'विकलेले वजन (किलो)',
    soldAmount: 'एकूण मिळालेली रक्कम (₹)', saleRecord: 'B2B विक्री नोंदवा', bought: 'एकूण खरेदी',
    sold: 'रीसायकलिंग कंपनीला विकले', remaining: 'शिल्लक स्टॉक', net: 'निव्वळ रोख प्रवाह'
  }
};
export const t = (language, key) => words[language]?.[key] || panelWords[language]?.[key] || words.en[key] || panelWords.en[key] || key;
