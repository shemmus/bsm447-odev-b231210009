import { View, Text, StyleSheet } from 'react-native';

// Şimdilik boş detay ekranı
export default function DetayEkrani() {
  return (
    <View style={styles.kap}>
      <Text>Detay ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' },
});
