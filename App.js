import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from './firebaseConfig';
import LoginScreen from './screens/LoginScreen';
import UserHomeScreen from './screens/UserHomeScreen';
import AgentScreen from './screens/AgentScreen';
import AdminScreen from './screens/AdminScreen';
import { LANGUAGES, t } from './localization';

const SESSION_KEY = 'jama_karo_login_session';
const LANGUAGE_KEY = 'jama_karo_language';

export default function App() {
  const [user, setUser] = useState(null);
  const [restoringSession, setRestoringSession] = useState(true);
  const [language, setLanguage] = useState('hi');
  const [rates, setRates] = useState({
    'PET Bottles': 15,
    'Hard Plastic': 20,
    'Polythene / Panni': 10,
    'Mix Plastic': 12
  });

  useEffect(() => {
    const restore = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
        if (savedLanguage && LANGUAGES.some(item => item.code === savedLanguage)) setLanguage(savedLanguage);
        const savedSession = await AsyncStorage.getItem(SESSION_KEY);
        if (savedSession) {
          const savedUser = JSON.parse(savedSession);
          if (savedUser && (savedUser.role === 'user' || savedUser.role === 'agent')) setUser(savedUser);
        }
      } catch (error) {
        console.log('App preferences restore failed:', error);
      } finally {
        setRestoringSession(false);
      }
    };
    restore();
  }, []);

  const changeLanguage = async (code) => {
    setLanguage(code);
    try { await AsyncStorage.setItem(LANGUAGE_KEY, code); }
    catch (error) { console.log('Language preference save failed:', error); }
  };

  const handleLogin = async (newUser) => {
    try {
      if (newUser.role === 'user' || newUser.role === 'agent') await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
      else await AsyncStorage.removeItem(SESSION_KEY);
    } catch (error) { console.log('Login session save failed:', error); }
    setUser(newUser);
  };

  const handleLogout = async () => {
    try { await AsyncStorage.removeItem(SESSION_KEY); }
    catch (error) { console.log('Login session clear failed:', error); }
    setUser(null);
  };

  const loadRates = async () => {
    const liveRates = await db.getRates();
    if (liveRates && Object.keys(liveRates).length > 0) setRates(liveRates);
  };

  useEffect(() => { loadRates(); }, [user]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#15803d" barStyle="light-content" />
      <View style={styles.languageBar}>
        <Text style={styles.languageLabel}>{t(language, 'language')}:</Text>
        {LANGUAGES.map(item => (
          <TouchableOpacity key={item.code} onPress={() => changeLanguage(item.code)}
            style={[styles.languageButton, language === item.code && styles.languageActive]}>
            <Text style={[styles.languageText, language === item.code && styles.languageTextActive]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {restoringSession ? null : !user && <LoginScreen onLogin={handleLogin} language={language} />}
      {user?.role === 'user' && <UserHomeScreen user={user} rates={rates} onLogout={handleLogout} language={language} />}
      {user?.role === 'agent' && <AgentScreen user={user} rates={rates} onLogout={handleLogout} language={language} />}
      {user?.role === 'admin' && <AdminScreen rates={rates} onRatesUpdated={loadRates} onLogout={handleLogout} language={language} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f3f4f6' },
  languageBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 8, backgroundColor: '#eaf7ee', gap: 8 },
  languageLabel: { fontSize: 12, color: '#166534', fontWeight: 'bold' },
  languageButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 18, borderWidth: 1, borderColor: '#15803d', backgroundColor: '#fff' },
  languageActive: { backgroundColor: '#15803d' },
  languageText: { color: '#15803d', fontSize: 13, fontWeight: 'bold' },
  languageTextActive: { color: '#fff' }
});
