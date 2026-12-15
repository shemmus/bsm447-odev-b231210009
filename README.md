# BSM447 Dönem Ödevi · Kişi Rehberi

| | |
|---|---|
| **Öğrenci no** | B231210009 |
| **Konu** | K31 · Kişi Rehberi (Random User API, Türkçe adlar) |
| **Varyant** | c · Rehber C |
| **Ek kural** | 3 · Kayıt sayısı ve "Sonuç bulunamadı" |
| **Kalıcı veri** | AsyncStorage (`@react-native-async-storage/async-storage`) |
| **API** | `https://randomuser.me/api/?results=30&nat=tr&seed=bsm447c` |

## Ekranlar

- **Liste:** API'den 30 kişi çekilir (`fetch` + `useEffect`), `FlatList` ile gösterilir.
  - İsimle arama (büyük/küçük harfe duyarsız).
  - Yaş süzgeci: 18–30, 31–50, 51+.
  - Üstte "N kayıt" yazar. Sonuç yoksa "Sonuç bulunamadı" görünür.
- **Detay:** Kişi `route.params` ile gelir. E-posta, telefon, cep, yaş ve adres gösterilir.
  - "Ara" (`tel:`) ve "E-posta gönder" (`mailto:`) düğmeleri.
  - "Kaydet / Kaydedilenlerden çıkar" düğmesi.
- **Kaydedilenler:** Kaydedilen kişiler AsyncStorage'da saklanır. Uygulama kapanıp açılınca yerinde durur.

Düzen: Liste ve Kaydedilenler alt sekmelerdedir (Bottom Tab). Detay, Stack Navigator ile bunların üstünde açılır.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `App.js` | Navigasyon (Stack + Bottom Tab) |
| `src/ListeEkrani.js` | Liste, arama, yaş süzgeci, kayıt sayısı |
| `src/DetayEkrani.js` | Detay, Ara / E-posta / Kaydet düğmeleri |
| `src/KaydedilenlerEkrani.js` | Kaydedilen kişiler |
| `src/kayitlar.js` | AsyncStorage'a okuma / yazma |

## Çalıştırma

```bash
npm install
npx expo start
```

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="screenshots/liste.jpeg" width="250"> | <img src="screenshots/detay.jpeg" width="250"> | <img src="screenshots/kaydedilenler.jpeg" width="250"> |

## APK

APK bağlantısı: https://expo.dev/accounts/colomon090/projects/bsm447-odev-b231210009/builds/85a222e7-2a38-45d8-b164-97d4b1ae0b3a

## Ekran kaydı (en fazla 1 dakika)

Video bağlantısı: https://drive.google.com/file/d/1Fy4nZP1FyMPfLq3_CENq0i9SGywVrKEd/view?usp=sharing
