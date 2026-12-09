import { View, Text, Image, Button, Linking, ScrollView, StyleSheet } from 'react-native';

export default function DetayEkrani({ route }) {
  // Kişi, navigasyon parametresiyle gelir
  const { kisi } = route.params;
  const adres = kisi.location;

  return (
    <ScrollView contentContainerStyle={styles.kap}>
      <Image source={{ uri: kisi.picture.large }} style={styles.foto} />
      <Text style={styles.ad}>{kisi.name.first} {kisi.name.last}</Text>

      <Text>E-posta: {kisi.email}</Text>
      <Text>Telefon: {kisi.phone}</Text>
      <Text>Cep: {kisi.cell}</Text>
      <Text>Yaş: {kisi.dob.age}</Text>
      <Text>
        Adres: {adres.street.name} {adres.street.number}, {adres.city}, {adres.state}, {adres.country}
      </Text>

      <View style={styles.dugmeler}>
        <Button title="Ara" onPress={() => Linking.openURL(`tel:${kisi.cell}`)} />
        <Button title="E-posta gönder" onPress={() => Linking.openURL(`mailto:${kisi.email}`)} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kap: { padding: 20, gap: 6, backgroundColor: 'white', flexGrow: 1 },
  foto: { width: 120, height: 120, borderRadius: 60, alignSelf: 'center' },
  ad: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  dugmeler: { marginTop: 20, gap: 10 },
});
