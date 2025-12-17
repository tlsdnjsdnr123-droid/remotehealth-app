import { StyleSheet, Text, View } from 'react-native';

export default function ReportScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>주간 건강 리포트</Text>
      <View style={styles.rowContainer}>
        <View style={[styles.card, styles.blue]}>
          <Text style={styles.cardText}>의료 양갱</Text>
        </View>
        <View style={[styles.card, styles.green]}>
          <Text style={styles.cardText}>운동 양갱</Text>
        </View>
        <View style={[styles.card, styles.orange]}>
          <Text style={styles.cardText}>영양 양갱</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  text: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  rowContainer: {
    flexDirection: 'row',          // ⭐⭐⭐ 이게 핵심
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 20,
  },
  card: {
    flex: 1,                       // ⭐ 화면 나눠 쓰기
    height: 110,
    borderRadius: 20,
    marginHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blue: { backgroundColor: '#4da6ff' },
  green: { backgroundColor: '#4cd964' },
  orange: { backgroundColor: '#ff9500' },
  cardText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
