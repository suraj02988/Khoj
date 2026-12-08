
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>🔎 Khoj</Text>
      <Text style={styles.subtitle}>Lost something? Find it here.</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>📢 Report Lost Item</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>🎒 Report Found Item</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>How Khoj works</Text>
      <Text style={styles.info}>1. Post details of your lost or found item.</Text>
      <Text style={styles.info}>2. Search for matching items.</Text>
      <Text style={styles.info}>3. Connect and get your item back!</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7FB', padding: 25, paddingTop: 70 },
  logo: { fontSize: 38, fontWeight: 'bold', color: '#2457C5', textAlign: 'center' },
  subtitle: { fontSize: 16, textAlign: 'center', marginVertical: 15, color: '#555' },
  button: { backgroundColor: '#2457C5', padding: 18, borderRadius: 12, marginTop: 18 },
  buttonText: { color: 'white', fontSize: 17, fontWeight: 'bold', textAlign: 'center' },
  heading: { fontSize: 22, fontWeight: 'bold', marginTop: 35, marginBottom: 15 },
  info: { fontSize: 16, marginBottom: 12, color: '#444' }
});
