import Product from '@/interfaces/product';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function EditProduct() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [price, setPrice] = useState('0');
  const [status, setStatus] = useState('UNSOLD');
  const [name, setName] = useState('');
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();

  useEffect(() => {
    const loadProducts = async () => {
      const storedProducts = await AsyncStorage.getItem('products');
      if (storedProducts) {
        const list = JSON.parse(storedProducts);
        setProductList(list);

        const productToEdit = list.find((p: Product) => p.id === id);
        if (productToEdit) {
          setName(productToEdit.name);
          setPrice(productToEdit.price.toString());
          setStatus(productToEdit.status);
        }
      }
    };
    loadProducts();
  }, [id]);

  const handleSave = async () => {
    const updatedList = productList.map((p: Product) =>
      p.id === id ? { ...p, name, price: parseFloat(price), status } : p
    );

    await AsyncStorage.setItem('products', JSON.stringify(updatedList));
    navigation.goBack();
  };

  return (
    <View className="p-4">
      <View className="mb-4">
        <Text>Tên sản phẩm</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ví dụ: Áo thun"
          className="border border-gray-300 p-2 rounded-md"
        />
      </View>

      <View className="mb-4">
        <Text>Giá tiền</Text>
        <TextInput
          value={price}
          onChangeText={setPrice}
          className="border border-gray-300 p-2 rounded-md"
          keyboardType="numeric"
        />
      </View>

      <View className="mb-4">
        <Text>Trạng thái</Text>
        <View className="border border-gray-300 rounded-md">
          <Picker selectedValue={status} onValueChange={setStatus}>
            <Picker.Item label="Chưa bán" value="UNSOLD" />
            <Picker.Item label="Đang bán" value="AVAILABLE" />
            <Picker.Item label="Ngừng bán" value="NOT_AVAILABLE" />
          </Picker>
        </View>
      </View>

      <TouchableOpacity
        onPress={handleSave}
        className="bg-yellow-500 p-4 rounded-md items-center"
      >
        <Text>Lưu sản phẩm</Text>
      </TouchableOpacity>
    </View>
  );
}
