import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView // Tumia ScrollView kuzuia clipping
} from 'react-native';
import { useOda } from '../../src/hooks/useOda';
import { FontAwesome5 } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // MUHIMU

export default function PostOdaScreen() {
  const { addOda } = useOda();
  const insets = useSafeAreaInsets(); // Pata vipimo vya Safe Area
  
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ meza: '', chakula: '' });

  const handleTumaOda = async () => {
    if (!form.meza || !form.chakula) {
      Alert.alert("Required Fields", "Please enter both table number and meal name.");
      return;
    }

    setLoading(true);
    try {
      await addOda({ 
        meza: form.meza, 
        chakula: form.chakula, 
        status: 'Pending' 
      });
      
      Alert.alert("Success", "Order sent successfully.");
      setForm({ meza: '', chakula: '' });
    } catch (error) {
      Alert.alert("Connection Failed", "Unable to reach the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        {/* 
            Tumia ScrollView ili content isipotee (clip) 
            kwenye simu ndogo au kioo kikiwa na Notch/Status Bar nyeusi 
        */}
        <ScrollView 
          contentContainerStyle={[
            styles.scrollInner, 
            { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Brand Header */}
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <FontAwesome5 name="utensils" size={24} color="#007AFF" />
            </View>
            <Text style={styles.title}>Place Order</Text>
            <Text style={styles.subtitle}>Enter details for the kitchen staff</Text>
          </View>

          {/* Form Section */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Table Number</Text>
              <TextInput 
                style={styles.input}
                placeholder="e.g., 05"
                placeholderTextColor="#A9A9AC"
                value={form.meza}
                onChangeText={(t) => setForm({...form, meza: t})}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Meal Name</Text>
              <TextInput 
                style={styles.input}
                placeholder="e.g., Beef Pilau"
                placeholderTextColor="#A9A9AC"
                value={form.chakula}
                onChangeText={(t) => setForm({...form, chakula: t})}
              />
            </View>

            <TouchableOpacity 
              style={[styles.btn, loading && styles.btnDisabled]} 
              onPress={handleTumaOda}
              disabled={loading}
              activeOpacity={0.7}
            >
              {loading ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.btnText}>Send to Kitchen</Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F2F2F7' 
  },
  scrollInner: {
    paddingHorizontal: 24,
    flexGrow: 1,
    justifyContent: 'center', // Hii sasa itafanya kazi vizuri ndani ya ScrollView
  },
  // ... (Styles zako zingine zote ziko sawa)
  header: { alignItems: 'center', marginBottom: 40 },
  iconCircle: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: '#FFFFFF', justifyContent: 'center',
    alignItems: 'center', marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 8, elevation: 3,
  },
  title: { fontSize: 28, fontWeight: '700', color: '#000', letterSpacing: -0.5 },
  subtitle: { fontSize: 15, color: '#8E8E93', marginTop: 4 },
  form: { 
    backgroundColor: '#FFFFFF', padding: 24, borderRadius: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05, shadowRadius: 12, elevation: 2,
  },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#000', marginBottom: 8, textTransform: 'uppercase' },
  input: { backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16, fontSize: 17, color: '#000' },
  btn: { backgroundColor: '#007AFF', padding: 18, borderRadius: 14, alignItems: 'center', marginTop: 10 },
  btnDisabled: { backgroundColor: '#A9A9AC' },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 17 }
});