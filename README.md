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

<!-- TODO: 3 ekran görüntüsünü screenshots/ klasörüne koyup aşağıdaki yolları güncelle -->
| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) |

## APK

<!-- TODO: `eas build -p android --profile preview` sonrası verilen bağlantıyı buraya yaz -->
APK bağlantısı: _eklenecek_

## Ekran kaydı (en fazla 1 dakika)

<!-- TODO: videoyu YouTube / Drive'a yükleyip bağlantıyı buraya yaz -->
Video bağlantısı: _eklenecek_
