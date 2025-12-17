import { useRouter } from 'expo-router';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function AdminScreen() {
  const router = useRouter();
  const {
    medical,
    exercise,
    nutrition,
    setMedical,
    setExercise,
    setNutrition,
    setIsLoggedIn,
  } = useApp();

  const handleLogout = () => {
    setIsLoggedIn(false);
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛠 관리자 설정</Text>

      <Text>의료</Text>
      <TextInput style={styles.input} value={medical} onChangeText={setMedical} />

      <Text>운동</Text>
      <TextInput style={styles.input} value={exercise} onChangeText={setExercise} />

      <Text>영양</Text>
      <TextInput style={styles.input} value={nutrition} onChangeText={setNutrition} />

      <View style={{ marginTop: 30 }}>
        <Button title="로그아웃" color="red" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
});
