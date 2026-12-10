import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilen kişiler telefon hafızasında bu anahtarla saklanır
const ANAHTAR = 'kaydedilenler';

// Kayıtlı kişileri dizi olarak getirir
export async function kayitlariGetir() {
  const metin = await AsyncStorage.getItem(ANAHTAR);
  return metin ? JSON.parse(metin) : [];
}

// Diziyi metne çevirip hafızaya yazar
export async function kayitlariYaz(liste) {
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
}
