import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Linking } from 'react-native';
import { db } from '../firebaseConfig';

import { t } from '../localization';

export default function AgentScreen({ user, rates, onLogout, language = 'hi' }) {
  const [pickups, setPickups] = useState([]);
  const [actualWeights, setActualWeights] = useState({});

  const fetchPickups = async () => {
    const all = await db.getDocs("pickups");
    setPickups(all.filter(item => item.status === "Pending" || (item.status === "Assigned" && item.assignedAgentPhone === user.phone)));
  };

  useEffect(() => {
    fetchPickups();
  }, []);

  const acceptPickup = async (item) => {\n    try {\n      await db.updateDoc("pickups", item.id, { status: "Assigned", assignedAgentName: user.name, assignedAgentPhone: user.phone, assignedAt: new Date().toISOString() });\n      Alert.alert("Order Accepted", "Pickup ab aapke naam assign ho gaya hai.");\n      fetchPickups();\n    } catch (err) { Alert.alert("Error", err.message); }\n  };\n\n  const openMap = (url) => {
    if (url && url.startsWith('http')) {
      Linking.openURL(url);
    } else {
      Alert.alert("GPS Link Nahi Hai", "Customer ne GPS link nahi bheja hai, likhe hue address par jayein.");
    }
  };

  const completePickup = async (item) => {
    const rawWeight = actualWeights[item.id] ? parseFloat(actualWeights[item.id]) : parseFloat(item.weight);
    if (!rawWeight || rawWeight <= 0) {
      Alert.alert(t(language, 'weight'), t(language, 'weight'));
      return;
    }
    const rate = rates[item.plasticType] || 15;
    const finalAmount = Math.round(rawWeight * rate);

    try {
      await db.updateDoc("pickups", item.id, {
        status: 'Completed',
        finalWeight: rawWeight,
        finalAmount,
        completedBy: user.name,
        completedAt: new Date().toISOString()
      });
      Alert.alert("Pickup Complete! ✅", `Customer ko ₹${finalAmount} (${item.paymentMode}) dekar pickup close kar diya gaya hai.`);
      fetchPickups();
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <View style={styles.header}>
        <Text style={styles.title}>{t(language, 'partner')}: {user.name}</Text>
        <TouchableOpacity onPress={fetchPickups}><Text style={{ color: '#2563eb', fontWeight: 'bold' }}>{t(language, 'refresh')}</Text></TouchableOpacity>
        <TouchableOpacity onPress={onLogout}><Text style={styles.logout}>{t(language, 'logout')}</Text></TouchableOpacity>
      </View>

      {pickups.length === 0 ? (
        <Text style={styles.empty}>{t(language, 'pendingNone')}</Text>
      ) : (
        pickups.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.custName}>👤 {item.customerName} ({item.customerPhone})</Text>
            <Text style={styles.info}>🛍️ {item.plasticType} | {t(language, 'weight')}: {item.weight} kg</Text>
            <Text style={styles.info}>🏠 {t(language, 'address')}: {item.address}</Text>\n            <Text style={styles.payBadge}>📌 Status: {item.status === "Assigned" ? "Assigned to You" : "Available"}</Text>\n            {item.status === "Pending" && <TouchableOpacity style={styles.acceptBtn} onPress={() => acceptPickup(item)}><Text style={styles.btnText}>✅ Accept This Pickup</Text></TouchableOpacity>}
            <Text style={styles.payBadge}>
              💳 Mode: {item.paymentMode} {item.upiId !== 'Cash on Pickup' ? `(${item.upiId})` : ''}
            </Text>

            <View style={styles.btnRow}>
              <TouchableOpacity style={styles.callBtn} onPress={() => Linking.openURL(`tel:${item.customerPhone}`)}>
                <Text style={styles.btnText}>{t(language, 'phone')}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.mapBtn} onPress={() => openMap(item.gpsLink)}>
                <Text style={styles.btnText}>{t(language, 'gps')}</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.input}
              placeholder={`${t(language, 'exactWeight')} (Default: ${item.weight} kg)`}
              keyboardType="decimal-pad"
              value={actualWeights[item.id] || ''}
              onChangeText={(val) => setActualWeights({ ...actualWeights, [item.id]: val })}
            />

            <TouchableOpacity style={styles.doneBtn} onPress={() => completePickup(item)}>
              <Text style={styles.doneBtnText}>{t(language, 'complete')}</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 15 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, marginBottom: 15 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#15803d' },
  logout: { color: '#dc2626', fontWeight: 'bold', fontSize: 15 },
  empty: { textAlign: 'center', marginTop: 50, color: '#6b7280', fontSize: 16 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 15, elevation: 2 },
  custName: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  info: { fontSize: 14, color: '#374151', marginTop: 4 },
  payBadge: { fontSize: 14, fontWeight: 'bold', color: '#2563eb', marginTop: 4 },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  callBtn: { flex: 1, backgroundColor: '#059669', padding: 10, borderRadius: 8, marginRight: 5, alignItems: 'center' },
  mapBtn: { flex: 1, backgroundColor: '#2563eb', padding: 10, borderRadius: 8, marginLeft: 5, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 10, marginTop: 10, backgroundColor: '#f9fafb' },
  acceptBtn: { backgroundColor: '#1d4ed8', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },\n  doneBtn: { backgroundColor: '#15803d', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  doneBtnText: { color: '#fff', fontWeight: 'bold' }
});
