import { View } from 'react-native';
import { Text } from 'react-native';

import './global.css';

export default function App() {
  return (
    <>
      <View className='flex-1 justify-center items-center'>
        <Text className='text-lg font-bold text-dark-200'>Hello World</Text>

      </View>
    </>
  );
}
