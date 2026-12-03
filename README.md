# Reeler — 3D Kinetic Music & Lyrics Visualizer

Videodagi kabi **3D kinetik (so‘zma-so‘z) musiqa va lyrics vizualizatori**:
- **3D Kinetik matn:** keyingi so‘zlar orqada kichikroq ko‘rinadi, joriy so‘z markazga yorqin chiqadi, o‘tgan so‘zlar esa motion-blur bilan kamera tomon uchib o‘tadi.
- **WebGL suyuq fon:** albom muqovasidan avtomatik ranglar palitrasi ajratib olinadi va bass/ritmga qarab jonli pulsatsiya qiladi.
- **Mac Live Sync:** macOS’dagi **Spotify** va **Apple Music** bilan real vaqtda sinxronlash + LRCLIB’dan avtomatik sinxron matn qidirish.
- **MP3 / WAV / FLAC + Tayyor Demo Treklar:** drag-and-drop orqali fayl tashlash, ID3 muqovani avtomatik o‘qish, tayyor jonli sintezatorli demo treklar.
- **Soat (Standby) rejimi:** soat + shishasimon (glassmorphism) albom kartasi.
- **2-monitor (Dual Screen) sinxronizatsiyasi:** ikkinchi ekran uchun toza sinxron oyna (`/?mirror=1`).

## macOS va Windows Desktop ilovalar

- **macOS (Apple Silicon `arm64`):** `dist/Reeler-darwin-arm64/Reeler.app`
  - Uni `/Applications` papkasiga ko‘chirib, Dock’ga mahkamlab qo‘ying.
- **Windows (64-bit `x64`):** `dist/Reeler-Windows-x64.zip` (yoki `dist/Reeler-win32-x64/Reeler.exe`)
  - Arxivni Windows kompyuterga ko‘chirib oching va `Reeler.exe` faylini ishga tushiring.
  - Windows’da Spotify, Apple Music, YouTube Music (Chrome/Edge), Yandex Music va VLC bilan **WinRT Media Sync** orqali avtomatik ishlaydi.

Qayta yig‘ish buyruqlari:
```bash
npm run build:mac
npm run build:win
```

## Veb-server sifatida ishga tushirish

```bash
npm start
```

Brauzerda oching:
- Asosiy ekran: `http://localhost:3456`
- 2-monitor oynasi: `http://localhost:3456/?mirror=1`

## Klaviatura yorliqlari

| Tugma | Vazifasi |
| --- | --- |
| `Space` | Ijro etish / Pauza |
| `K` | 3D Kinetik so‘zma-so‘z rejim |
| `L` | Karaoke satrlar rejimi |
| `C` | Soat va albom kartasi (Standby) |
| `V` | Audio vizualizator (spectrum) yoqish/o‘chirish |
| `M` | Jonli mikrofon / tizim ovozi (Spotify/Apple Music bass reaksiyasi) |
| `D` | 2-monitor sinxron oynasini ochish |
| `S` | Treklar, MP3 yuklash va Lyrics studiyasini ochish |
| `[` / `]` | Matn taymingini `-0.1s` / `+0.1s` siljitish |
| `F` | To‘liq ekran (Fullscreen) |
