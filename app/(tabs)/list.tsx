import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  RefreshControl 
} from 'react-native';
import { useOda } from '../../src/hooks/useOda';
import { Oda } from '../../src/types';
import { FontAwesome5 } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // TUMIA HII

export default function ListOdaScreen() {
  const { odaList, fetchOda, loading } = useOda();
  const insets = useSafeAreaInsets(); // Pata vipimo vya Safe Area

  useEffect(() => {
    fetchOda();
  }, [fetchOda]);

  const renderOda = ({ item }: { item: Oda }) => (
    <View style={styles.odaCard}>
      <View style={styles.odaInfo}>
        <Text style={styles.mezaText}>TABLE {item.meza}</Text>
        <Text style={styles.chakulaText}>{item.chakula}</Text>
      </View>
      
      <View style={[
        styles.statusBadge, 
        { backgroundColor: item.status === 'Pending' ? '#FFF9E5' : '#E5F6FF' }
      ]}>
        <Text style={[
          styles.statusText, 
          { color: item.status === 'Pending' ? '#FFCC00' : '#007AFF' }
        ]}>
          {item.status?.toUpperCase()}
        </Text>
      </View>
    </View>
  );

  return (
    /* Badala ya SafeAreaView, tumia View ya kawaida yenye padding ya insets */
    <View style={[styles.container, { paddingTop: insets.top }]}>
      
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Order History</Text>
        <FontAwesome5 name="list-ul" size={18} color="#8E8E93" />
      </View>

      <FlatList 
        data={odaList}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={renderOda}
        contentContainerStyle={[
          styles.listContent, 
          { paddingBottom: insets.bottom + 40 } // Hakikisha list haifunikwi na tab bar
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl 
            refreshing={loading} 
            onRefresh={fetchOda} 
            tintColor="#007AFF" 
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <FontAwesome5 name="ghost" size={40} color="#D1D1D6" />
            <Text style={styles.emptyText}>No active orders found.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF', 
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#F2F2F7',
  },
  // ... (Styles zako zingine zote ziko sawa)
  title: { fontSize: 22, fontWeight: '700', letterSpacing: -0.5, color: '#000000' },
  listContent: { paddingHorizontal: 20 },
  odaCard: { 
    backgroundColor: '#FFFFFF', paddingVertical: 16,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderBottomWidth: 0.5, borderBottomColor: '#D1D1D6',
  },
  odaInfo: { flex: 1 },
  mezaText: { fontSize: 11, fontWeight: '600', color: '#8E8E93', letterSpacing: 0.5, marginBottom: 4 },
  chakulaText: { fontSize: 17, fontWeight: '500', color: '#000000' },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '700' },
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: '#8E8E93', marginTop: 16, fontSize: 15 }
});