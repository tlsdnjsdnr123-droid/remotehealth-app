import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function HomeScreen() {
  const { medical, exercise, nutrition } = useApp();

  return (
    <View style={styles.container}>
      {/* 상단 */}
      <View style={styles.header}>
        <Text style={styles.title}>영양갱</Text>
        <Text style={styles.setting}>⚙️</Text>
      </View>

      {/* 카드 영역 */}
      <View style={styles.yagyangRow}>
        <TouchableOpacity
          style={[styles.card, styles.medical]}
          onPress={() => router.push('/medical')}
        >
          <Text style={styles.text}>{medical}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.exercise]}
          onPress={() => router.push('/exercise')}
        >
          <Text style={styles.text}>{exercise}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.nutrition]}
          onPress={() => router.push('/nutrition')}
        >
          <Text style={styles.text}>{nutrition}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  setting: {
    fontSize: 20,
  },
  yagyangRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    padding: 20,
    borderRadius: 10,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  medical: {
    backgroundColor: '#e0f7fa',
  },
  exercise: {
    backgroundColor: '#e8f5e9',
  },
  nutrition: {
    backgroundColor: '#fce4ec',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
