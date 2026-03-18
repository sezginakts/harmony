# Harmony — Claude Code Proje Rehberi

## Proje Hakkında
React Native + Expo ile geliştirilmiş bir mobil uygulama.

## Teknoloji Yığını
- **Framework:** React Native 0.81.5 + Expo 54
- **Navigasyon:** React Navigation (Native Stack)
- **Animasyon:** React Native Reanimated, Worklets
- **Depolama:** AsyncStorage
- **Build:** EAS (Expo Application Services)

## Klasör Yapısı
```
src/
  components/   # Yeniden kullanılabilir bileşenler
  context/      # React Context (state yönetimi)
  screens/      # Ekranlar
  services/     # API ve dış servisler
  utils/        # Yardımcı fonksiyonlar
```

## Geliştirme Komutları
```bash
npm start            # Expo dev server başlat
npm run android      # Android emülatörde çalıştır
npm run ios          # iOS simülatörde çalıştır
```

## Build Komutları
```bash
npm run build:ios    # EAS ile iOS build
npm run submit:ios   # App Store'a gönder
```

## En İyi Uygulamalar
- Yeni ekranlar `src/screens/` altına eklenmeli
- Paylaşılan bileşenler `src/components/` altına eklenmeli
- Global state için `src/context/` kullanılmalı
- API çağrıları `src/services/` içinde tutulmalı
