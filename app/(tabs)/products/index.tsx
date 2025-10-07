import products from '@/components/product-data';
import Product from '@/interfaces/product';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';

export default function ProductList() {
  const router = useRouter();
  const [productList, setProductList] = useState<Product[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const loadProducts = async () => {
        const storedProducts = await AsyncStorage.getItem('products');
        if (storedProducts) {
          setProductList(JSON.parse(storedProducts));
        } else {
          setProductList(products);
        }
      };
      loadProducts();
    }, [])
  );

  const handleDelete = async (id: string) => {
    Alert.alert(
      'Xác nhận xoá',
      'Bạn có chắc muốn xoá sản phẩm này không?',
      [
        {
          text: 'Huỷ',
          style: 'cancel',
        },
        {
          text: 'Xoá',
          style: 'destructive',
          onPress: async () => {
            const updatedList = productList.filter((p) => p.id !== id);
            setProductList(updatedList);
            await AsyncStorage.setItem('products', JSON.stringify(updatedList));
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View>
      <FlatList
        data={productList}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              className="p-4 border-b border-gray-200"
              onPress={() => router.push(`/products/${item.id}`)}
            >
              <View className="flex flex-row justify-between">
                <View>
                  <Text>{item.name}</Text>
                  <Text>{item.price}</Text>
                  {item.status === 'AVAILABLE' ? (
                    <Text className="text-green-500">Available</Text>
                  ) : item.status === 'UNSOLD' ? (
                    <Text className="text-red-500">Unsold</Text>
                  ) : (
                    <Text className="text-gray-500">Not Available</Text>
                  )}
                </View>
                <View className="flex flex-row gap-4 items-center">
                  <TouchableOpacity
                    onPress={() =>
                      router.push({
                        pathname: '/products/edit',
                        params: { id: item.id },
                      })
                    }
                  >
                    <MaterialIcons name="edit" size={24} color="blue" />
                  </TouchableOpacity>
                  <MaterialIcons
                    onPress={handleDelete}
                    name="delete"
                    size={24}
                    color="red"
                  />
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={() => {
          return (
            <View className="flex items-center mt-8 pt-4 justify-center">
              <Text>Chua co san pham nao</Text>
            </View>
          );
        }}
      ></FlatList>
    </View>
  );
}
