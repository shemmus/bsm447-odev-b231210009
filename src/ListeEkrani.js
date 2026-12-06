import { useEffect, useState } from 'react';
import {
  View, Text, FlatList, Image, Pressable,
  ActivityIndicator, Button, StyleSheet,
} from 'react-native';

// Varyant c: Rehber C (seed değiştirilmemeli, hep aynı kişiler gelir)
const API = 'https://randomuser.me/api/?results=30&nat=tr&seed=bsm447c';

export default function ListeEkrani({ navigation }) {
  const [kisiler, setKisiler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(false);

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
      <FlatList
        data={kisiler}
        keyExtractor={(k) => k.login.uuid}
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
  satir: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 10 },
  foto: { width: 48, height: 48, borderRadius: 24 },
  ad: { fontSize: 16 },
  sehir: { color: 'gray' },
});
