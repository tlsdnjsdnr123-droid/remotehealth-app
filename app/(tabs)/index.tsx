import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* 상단 */}
      <View style={styles.header}>
        <Text style={styles.title}>헬스케어</Text>
        <Text style={styles.setting}>⚙️</Text>
      </View>

      {/* 중앙 영역 - 양갱 가로 배치 */}
      <View style={styles.yagyangRow}>
        <TouchableOpacity style={[styles.card, styles.medical]}>
          <Text style={styles.text}>의료 양갱</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, styles.exercise]}>
          <Text style={styles.text}>운동 양갱</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, styles.nutrition]}>
          <Text style={styles.text}>영양 양갱</Text>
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
    fontSize: 22,
    fontWeight: 'bold',
  },

  setting: {
    fontSize: 22,
  },

  // ⭐ 양갱 3개 가로 배치
  yagyangRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  // ⭐ 카드 공통
  card: {
    flex: 1,
    borderRadius: 15,
    paddingVertical: 30,
    alignItems: 'center',
    marginHorizontal: 5,
  },

  medical: {
    backgroundColor: '#4da6ff',
  },

  exercise: {
    backgroundColor: '#4cd964',
  },

  nutrition: {
    backgroundColor: '#ff9500',
  },

  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
