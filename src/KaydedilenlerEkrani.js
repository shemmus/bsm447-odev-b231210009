import { View, Text, StyleSheet } from 'react-native';

// Şimdilik boş kaydedilenler ekranı
export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.kap}>
      <Text>Henüz kayıt yok</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' },
});
