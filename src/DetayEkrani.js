import { View, Text, StyleSheet } from 'react-native';

// Kişi, navigasyon parametresiyle gelir; ayrıntılar sonraki adımda
export default function DetayEkrani({ route }) {
  const { kisi } = route.params;

  return (
    <View style={styles.kap}>
      <Text style={styles.ad}>{kisi.name.first} {kisi.name.last}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' },
  ad: { fontSize: 22, fontWeight: 'bold' },
});
