import { StyleSheet, Text, View } from 'react-native';

export default function CoachingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>1:1 코칭</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 24, fontWeight: 'bold' },
});
