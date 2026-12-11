import { useCallback, useState } from 'react';
import { View, Text, FlatList, Image, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { kayitlariGetir } from './kayitlar';

export default function KaydedilenlerEkrani({ navigation }) {
  const [liste, setListe] = useState([]);

  // Sekmeye her gelindiğinde kayıtları hafızadan yeniden oku
  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setListe);
    }, [])
  );

  return (
    <View style={styles.kap}>
      <FlatList
        data={liste}
        keyExtractor={(k) => k.login.uuid}
        ListEmptyComponent={<Text style={styles.bos}>Henüz kayıt yok</Text>}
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
  bos: { textAlign: 'center', marginTop: 20, color: 'gray' },
  satir: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 10 },
  foto: { width: 48, height: 48, borderRadius: 24 },
  ad: { fontSize: 16 },
  sehir: { color: 'gray' },
});
