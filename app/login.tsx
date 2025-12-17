import { router } from 'expo-router';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function Login() {
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');

  const handleLogin = () => {
    // 🔹 예시용 하드코딩 (나중에 서버로 교체)
    if (id === 'user' && pw === '1234') {
      router.replace('/(tabs)');
    } else if (id === 'admin' && pw === '1234') {
      router.replace('/admin');
    } else {
      alert('아이디 또는 비밀번호가 틀렸습니다');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>로그인</Text>

      <TextInput
        placeholder="아이디"
        value={id}
        onChangeText={setId}
        style={{ borderWidth: 1, marginBottom: 10, padding: 10 }}
      />

      <TextInput
        placeholder="비밀번호"
        value={pw}
        onChangeText={setPw}
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 20, padding: 10 }}
      />

      <Button title="로그인" onPress={handleLogin} />
    </View>
  );
}

