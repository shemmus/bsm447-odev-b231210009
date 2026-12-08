import { useEffect, useState } from 'react';
import {
  View, Text, TextInput, FlatList, Image, Pressable,
  ActivityIndicator, Button, StyleSheet,
} from 'react-native';

// Varyant c: Rehber C (seed değiştirilmemeli, hep aynı kişiler gelir)
const API = 'https://randomuser.me/api/?results=30&nat=tr&seed=bsm447c';

// Yaş aralığı süzgeci (konuya özel beklenti)
const YAS_ARALIKLARI = [
  { etiket: 'Tümü', min: 0, max: 200 },
  { etiket: '18–30', min: 18, max: 30 },
  { etiket: '31–50', min: 31, max: 50 },
  { etiket: '51+', min: 51, max: 200 },
];

export default function ListeEkrani({ navigation }) {
  const [kisiler, setKisiler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(false);
  const [arama, setArama] = useState('');
  const [aralik, setAralik] = useState(YAS_ARALIKLARI[0]);

  // Veriyi API'den çeker
  function veriyiCek() {
    setYukleniyor(true);
    setHata(false);
    fetch(API)
      .then((cevap) => cevap.json())
      .then((veri) => setKisiler(veri.results))
      .catch(() => setHata(true))
      .finally(() => setYukleniyor(false));
  }

  // Ekran ilk açıldığında bir kez çalışır
  useEffect(() => {
    veriyiCek();
  }, []);

  // Arama (büyük/küçük harfe duyarsız) + yaş süzgeci
  const aranan = arama.toLocaleLowerCase('tr');
  const sonuc = kisiler.filter((k) => {
    const ad = `${k.name.first} ${k.name.last}`.toLocaleLowerCase('tr');
    const yas = k.dob.age;
    return ad.includes(aranan) && yas >= aralik.min && yas <= aralik.max;
  });

  if (yukleniyor) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  if (hata) {
    return (
      <View style={styles.orta}>
        <Text>Veri alınamadı. İnternet bağlantını kontrol et.</Text>
        <Button title="Tekrar dene" onPress={veriyiCek} />
      </View>
    );
  }

  return (
    <View style={styles.kap}>
      <TextInput
        style={styles.arama}
        placeholder="İsim ara..."
        value={arama}
        onChangeText={setArama}
      />

      <View style={styles.cipler}>
        {YAS_ARALIKLARI.map((a) => (
          <Pressable
            key={a.etiket}
            onPress={() => setAralik(a)}
            style={[styles.cip, aralik.etiket === a.etiket && styles.cipSecili]}
          >
            <Text style={aralik.etiket === a.etiket && { color: 'white' }}>{a.etiket}</Text>
          </Pressable>
        ))}
      </View>

      {/* Ek kural 3: kayıt sayısı */}
      <Text style={styles.sayi}>{sonuc.length} kayıt</Text>

      <FlatList
        data={sonuc}
        keyExtractor={(k) => k.login.uuid}
        ListEmptyComponent={<Text style={styles.bos}>Sonuç bulunamadı</Text>}
        renderItem={({ item }) => (
          <Pressable
            style={styles.satir}
            onPress={() => navigation.navigate('Detay', { kisi: item })}
          >
            <Image source={{ uri: item.picture.thumbnail }} style={styles.foto} />
            <View>
              <Text style={styles.ad}>{item.name.first} {item.name.last}</Text>
              <Text style={styles.sehir}>{item.location.city}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, padding: 10, backgroundColor: 'white' },
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  arama: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8 },
  cipler: { flexDirection: 'row', gap: 6, marginVertical: 8 },
  cip: { borderWidth: 1, borderColor: '#2563eb', borderRadius: 15, paddingVertical: 4, paddingHorizontal: 10 },
  cipSecili: { backgroundColor: '#2563eb' },
  sayi: { fontWeight: 'bold', marginBottom: 5 },
  bos: { textAlign: 'center', marginTop: 20, color: 'gray' },
  satir: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 10 },
  foto: { width: 48, height: 48, borderRadius: 24 },
  ad: { fontSize: 16 },
  sehir: { color: 'gray' },
});
