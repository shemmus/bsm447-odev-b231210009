import { View, Text, StyleSheet } from 'react-native';

// Şimdilik boş liste ekranı, veri sonraki adımda eklenecek
export default function ListeEkrani() {
  return (
    <View style={styles.kap}>
      <Text>Liste ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' },
});
