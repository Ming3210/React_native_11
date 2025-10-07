import Product from '@/interfaces/product';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AddProduct() {
  const [price, setPrice] = useState('0');
  const [status, setStatus] = useState('UNSOLD');
  const [name, setName] = useState('');
  const [productList, setProductList] = useState<Product[]>([]);
  const navigate = useNavigation();

  useEffect(() => {
    const loadProducts = async () => {
      const storedProducts = await AsyncStorage.getItem('products');
      if (storedProducts) {
        setProductList(JSON.parse(storedProducts));
      }
    };
    loadProducts();
  }, []);

  const handleSave = async () => {
    const newProduct: Product = {
      id: Math.random().toString(),
      name,
      price,
      status,
    };
    setProductList((prevList) => [...prevList, newProduct]);
    await AsyncStorage.setItem(
      'products',
      JSON.stringify([...productList, newProduct])
    );
    navigate.goBack();
  };

  return (
    <View>
      <View>
        <Text>Tên sản phẩm</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Ví dụ: áo thun"
          className="border border-gray-300 p-2 rounded-md"
        ></TextInput>
      </View>
      <View>
        <Text>Giá tiền</Text>
        <TextInput
          value={price}
          onChangeText={setPrice}
          className="border border-gray-300 p-2 rounded-md"
          keyboardType="numeric"
        ></TextInput>
      </View>
      <View>
        <Text>Trạng thái</Text>
        <View className="border border-gray-300 rounded-md">
          <Picker
            selectedValue={status}
            onValueChange={(value) => setStatus(value)}
          >
            <Picker.Item label="Chưa bán" value="UNSOLD" />
            <Picker.Item label="Đang bán" value="AVAILABLE" />
            <Picker.Item label="Ngừng bán" value="NOT_AVAILABLE" />
          </Picker>
        </View>
      </View>
      <View className="flex items-center">
        <TouchableOpacity
          onPress={handleSave}
          className="bg-yellow-500 w-[90%] p-4 rounded-md items-center mt-4"
        >
          <Text>Lưu sản phẩm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
