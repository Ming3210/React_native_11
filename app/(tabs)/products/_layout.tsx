import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text } from 'react-native';

export default function ProductLayout() {
  const router = useRouter();

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Danh sách sản phẩm',
          headerRight: () => (
            <Pressable
              onPress={() => router.push('/products/add')}
              className="bg-green-500 w-10 h-10 rounded-full items-center justify-center mr-4"
            >
              <Text className="text-white font-bold text-[20px]">+</Text>
            </Pressable>
          ),
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: 'Chi tiết sản phẩm',
        }}
      />
      <Stack.Screen
        name="add"
        options={{
          title: 'Thêm sản phẩm mới',
        }}
      />
      <Stack.Screen
        name="edit"
        options={{
          title: 'Chỉnh sửa sản phẩm',
        }}
      />
    </Stack>
  );
}
