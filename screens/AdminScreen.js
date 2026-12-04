import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { db } from '../firebaseConfig';

import { t } from '../localization';

export default function AdminScreen({ rates, onRatesUpdated, onLogout, language = 'hi' }) {
  const [newRates, setNewRates] = useState(rates);
  const [allOrders, setAllOrders] = useState([]);\n  const [completedOrders, setCompletedOrders] = useState([]);
  const [b2bSales, setB2bSales] = useState([]);

  const [companyName, setCompanyName] = useState('');
  const [soldWeight, setSoldWeight] = useState('');
  const [soldAmount, setSoldAmount] = useState('');

  useEffect(() => {
    setNewRates(rates);
  }, [rates]);

  const loadData = async () => {
    const allPickups = await db.getDocs("pickups");
    setAllOrders(allPickups);\n    setCompletedOrders(allPickups.filter(item => item.status === 'Completed'));
    const allSales = await db.getDocs("b2b_sales");
    setB2bSales(allSales);
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateRates = async () => {
    try {
      await db.saveRates(newRates);
      if (onRatesUpdated) onRatesUpdated();
      Alert.alert(t(language, 'ratesUpdate'), t(language, 'saveRates'));
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  const addB2BSale = async () => {
    const w = parseFloat(soldWeight);
    const amt = parseFloat(soldAmount);
    if (!companyName.trim() || !w || !amt) {
      Alert.alert(t(language, 'company'), t(language, 'soldWeight'));
      return;
    }
    try {
      await db.addDoc("b2b_sales", {
        companyName: companyName.trim(),
        soldWeight: w,
        soldAmount: amt,
        date: new Date().toLocaleDateString()
      });
      setCompanyName('');
      setSoldWeight('');
      setSoldAmount('');
      loadData();
      Alert.alert(t(language, 'saleRecord'), t(language, 'saleRecord'));
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  const totalBoughtKg = completedOrders.reduce((sum, o) => sum + (o.finalWeight || 0), 0);
  const totalSpent = completedOrders.reduce((sum, o) => sum + (o.finalAmount || 0), 0);
  const totalSoldKg = b2bSales.reduce((sum, s) => sum + (s.soldWeight || 0), 0);
  const totalRevenue = b2bSales.reduce((sum, s) => sum + (s.soldAmount || 0), 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <View style={styles.header}>
        <Text style={styles.title}>{t(language, 'admin')}</Text>
        <TouchableOpacity onPress={onLogout}><Text style={styles.logout}>{t(language, 'logout')}</Text></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📊 Pickup Operations Overview</Text>\n        <Text style={styles.stat}>All Orders: {allOrders.length}</Text>\n        <Text style={styles.stat}>Pending: {allOrders.filter(o => o.status === 'Pending').length}</Text>\n        <Text style={styles.stat}>Agent Assigned: {allOrders.filter(o => o.status === 'Assigned').length}</Text>\n        <Text style={styles.statHighlight}>Completed: {allOrders.filter(o => o.status === 'Completed').length}</Text>\n        <TouchableOpacity style={styles.btn} onPress={loadData}><Text style={styles.btnText}>🔄 Refresh Orders & Dashboard</Text></TouchableOpacity>\n      </View>\n\n      <View style={styles.card}>\n        <Text style={styles.cardTitle}>{t(language, 'businessStock')}</Text>
        <Text style={styles.stat}>{t(language, 'bought')}: {totalBoughtKg.toFixed(1)} kg (Kharcha: ₹{totalSpent})</Text>
        <Text style={styles.stat}>{t(language, 'sold')}: {totalSoldKg.toFixed(1)} kg (Kamai: ₹{totalRevenue})</Text>
        <Text style={styles.statHighlight}>{t(language, 'remaining')}: {(totalBoughtKg - totalSoldKg).toFixed(1)} kg</Text>
        <Text style={styles.statHighlight}>{t(language, 'net')}: ₹{totalRevenue - totalSpent}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t(language, 'ratesUpdate')}</Text>
        {Object.keys(newRates).map((type) => (
          <View key={type} style={styles.rateInputRow}>
            <Text style={styles.rateLabel}>{type}</Text>
            <TextInput
              style={styles.rateInput}
              keyboardType="numeric"
              value={String(newRates[type])}
              onChangeText={(val) => setNewRates({ ...newRates, [type]: Number(val) || 0 })}
            />
          </View>
        ))}
        <TouchableOpacity style={styles.btn} onPress={updateRates}>
          <Text style={styles.btnText}>{t(language, 'saveRates')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t(language, 'sell')}</Text>
        <TextInput style={styles.input} placeholder={t(language, 'company')} value={companyName} onChangeText={setCompanyName} />
        <TextInput style={styles.input} placeholder={t(language, 'soldWeight')} keyboardType="decimal-pad" value={soldWeight} onChangeText={setSoldWeight} />
        <TextInput style={styles.input} placeholder={t(language, 'soldAmount')} keyboardType="decimal-pad" value={soldAmount} onChangeText={setSoldAmount} />
        <TouchableOpacity style={[styles.btn, { backgroundColor: '#2563eb' }]} onPress={addB2BSale}>
          <Text style={styles.btnText}>{t(language, 'saleRecord')}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 15 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, marginBottom: 15 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  logout: { color: '#dc2626', fontWeight: 'bold', fontSize: 15 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 15, elevation: 2 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#15803d', marginBottom: 10 },
  stat: { fontSize: 14, color: '#374151', marginBottom: 4 },
  statHighlight: { fontSize: 15, fontWeight: 'bold', color: '#15803d', marginTop: 4 },
  rateInputRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  rateLabel: { fontSize: 15, color: '#374151' },
  rateInput: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 6, padding: 8, width: 80, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 10, marginBottom: 8 },
  btn: { backgroundColor: '#15803d', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' }
});
