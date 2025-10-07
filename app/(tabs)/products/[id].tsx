import Product from '@/interfaces/product';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

export default function ProductDetail() {
  const router = useLocalSearchParams();
  const [productList, setProductList] = useState([]);
  const { id } = useLocalSearchParams();

  useEffect(() => {
    const loadProducts = async () => {
      const storedProducts = await AsyncStorage.getItem('products');
      if (storedProducts) {
        setProductList(JSON.parse(storedProducts));
      }
    };
    loadProducts();
  }, []);

  const product: any = productList.find((p: Product) => p.id === id);

  return (
    <View>
      <Text>Ten san pham: {product?.name}</Text>
      <Text>Gia san pham: {product?.price}</Text>
      <Text>Trang thai: {product?.status}</Text>
    </View>
  );
}
