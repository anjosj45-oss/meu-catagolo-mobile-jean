import React, { useState, useEffect, useLayoutEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { logout } from '../store/authSlice';

// Categorias definidas no PDF do trabalho
const CATEGORIES = {
  masculino: ['mens-shirts', 'mens-shoes', 'mens-watches'],
  feminino: [
    'womens-bags',
    'womens-dresses',
    'womens-jewellery',
    'womens-shoes',
    'womens-watches',
  ],
};

export default function ProductListScreen({ navigation }) {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('masculino');
  const [productsByTab, setProductsByTab] = useState({ masculino: [], feminino: [] });
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    dispatch(logout());
    navigation.replace('Login');
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleLogout} style={{ marginRight: 12 }}>
          <Text style={{ color: '#007AFF', fontWeight: 'bold' }}>Sair</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const fetchAllProducts = async () => {
    try {
      setLoading(true);
      const result = { masculino: [], feminino: [] };
      for (const group of Object.keys(CATEGORIES)) {
        let groupProducts = [];
        for (const category of CATEGORIES[group]) {
          const response = await api.get(`/products/category/${category}`);
          groupProducts = [...groupProducts, ...response.data.products];
        }
        result[group] = groupProducts;
      }
      setProductsByTab(result);
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'masculino' && styles.tabButtonActive]}
          onPress={() => setActiveTab('masculino')}
        >
          <Text style={[styles.tabText, activeTab === 'masculino' && styles.tabTextActive]}>
            Masculino
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'feminino' && styles.tabButtonActive]}
          onPress={() => setActiveTab('feminino')}
        >
          <Text style={[styles.tabText, activeTab === 'feminino' && styles.tabTextActive]}>
            Feminino
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={productsByTab[activeTab]}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Details', { id: item.id })}
          >
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tabButton: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabButtonActive: { borderBottomWidth: 2, borderBottomColor: '#007AFF' },
  tabText: { fontSize: 15, color: '#999', fontWeight: '600' },
  tabTextActive: { color: '#007AFF' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 8,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
  },
  image: { width: 90, height: 90 },
  info: { flex: 1, padding: 10, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '600', color: '#333' },
  price: { fontSize: 14, color: '#007AFF', marginTop: 4, fontWeight: 'bold' },
});