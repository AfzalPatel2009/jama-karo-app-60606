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

export const t = (language, key) => words[language]?.[key] || words.en[key] || key;
