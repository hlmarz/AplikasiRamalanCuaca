# Aplikasi Ramalan Cuaca

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-1E293B?style=for-the-badge)

Aplikasi pencarian cuaca modern berbasis React Native dan Expo untuk menampilkan kondisi cuaca terkini berdasarkan nama kota.

</div>

---

## Daftar Isi

- [Pratinjau](#pratinjau)
- [Fitur](#fitur)
- [Teknologi](#teknologi)
- [Struktur Proyek](#struktur-proyek)
- [Memulai](#memulai)
- [Menjalankan dengan Expo Go](#menjalankan-dengan-expo-go)
- [API Open-Meteo](#api-open-meteo)
- [Pemetaan Cuaca](#pemetaan-cuaca)
- [Build](#build)

---

## Pratinjau

<div align="center">

| Bandung | Jakarta |
|:---:|:---:|
| <img src="./assets/output/ss1.jpg" width="280" alt="Tampilan cuaca Bandung"> | <img src="./assets/output/ss2.jpg" width="280" alt="Tampilan cuaca Jakarta"> |

| Bogor | Tangerang |
|:---:|:---:|
| <img src="./assets/output/ss3.jpg" width="280" alt="Tampilan cuaca Bogor"> | <img src="./assets/output/ss4.jpg" width="280" alt="Tampilan cuaca Tangerang"> |

</div>

---

## Fitur

- Pencarian cuaca berdasarkan nama kota
- Pengambilan data kota default **Bandung** saat aplikasi dibuka
- Suhu udara dalam derajat Celsius
- Kecepatan angin dalam satuan km/j
- Pemetaan kode cuaca WMO ke bahasa Indonesia
- Ikon cuaca untuk kondisi cerah, berawan, berkabut, hujan, dan badai
- Indikator loading saat proses pencarian berjalan
- Pesan error untuk kota yang tidak ditemukan atau kegagalan jaringan
- Antarmuka dark mode menggunakan palet warna Slate
- Mendukung Android, iOS, dan Web melalui Expo

---

## Teknologi

| Teknologi | Keterangan |
|---|---|
| React Native | Framework pengembangan aplikasi mobile |
| Expo | Toolkit dan runtime React Native |
| Expo Router | Navigasi berbasis sistem file |
| TypeScript | Bahasa pemrograman dengan static typing |
| React Native StyleSheet | Styling antarmuka aplikasi |
| `@expo/vector-icons` | Koleksi ikon Ionicons |
| Open-Meteo | Penyedia data cuaca dan pencarian lokasi |

---

## Struktur Proyek

```text
weather-app/
├── app/
│   ├── _layout.tsx
│   └── index.tsx
├── assets/
│   └── output/
│       ├── ss1.jpg
│       ├── ss2.jpg
│       ├── ss3.jpg
│       └── ss4.jpg
├── services/
│   └── weatherApi.ts
├── app.json
├── package.json
└── README.md
```

---

## Memulai

### Prasyarat

- Node.js versi LTS
- npm
- Expo Go untuk pengujian pada perangkat fisik

### Instalasi

```bash
cd weather-app
npm install
```

### Menjalankan Aplikasi

```bash
npm start
```

Server Metro akan berjalan pada:

```text
http://localhost:8081
```

Jalankan versi Web dengan:

```bash
npm run web
```

Jalankan melalui emulator atau perangkat terhubung:

```bash
npm run android
npm run ios
```

---

## Menjalankan dengan Expo Go

1. Pasang aplikasi **Expo Go** pada perangkat Android atau iOS.
2. Jalankan `npm start` pada proyek.
3. Pindai QR Code yang ditampilkan Expo CLI.

### Mode LAN

Gunakan perangkat dan komputer pada jaringan Wi-Fi yang sama, lalu masukkan URL Expo seperti berikut:

```text
exp://<alamat-ip-komputer>:8081
```

Alamat IP dapat dilihat dengan menjalankan perintah berikut pada Windows:

```powershell
ipconfig
```

### Mode Tunnel

Untuk menjalankan aplikasi tanpa harus menggunakan jaringan Wi-Fi yang sama:

```bash
npx expo start --tunnel
```

---

## API Open-Meteo

Aplikasi tidak memerlukan API key.

Pencarian koordinat kota:

```text
https://geocoding-api.open-meteo.com/v1/search
```

Pengambilan cuaca terkini:

```text
https://api.open-meteo.com/v1/forecast
```

Alur penggunaan API:

1. Mengirim nama kota ke endpoint Geocoding.
2. Mengambil lokasi pertama beserta latitude dan longitude.
3. Mengambil data cuaca terkini menggunakan koordinat tersebut.
4. Menampilkan suhu, kecepatan angin, dan kode cuaca WMO.

---

## Pemetaan Cuaca

| Kode WMO | Label | Ikon |
|---|---|---|
| `0` | Cerah | `sunny` |
| `1–3` | Berawan | `partly-sunny` |
| `4–48` | Berkabut | `cloudy` |
| `49–67` | Hujan | `rainy` |
| `68–99` | Badai Petir | `thunderstorm` |
| Lainnya | Tidak Diketahui | `cloud` |

---

## Build

Export aplikasi versi Web:

```bash
npx expo export --platform web --output-dir dist
```

Hasil build akan tersedia pada folder:

```text
dist/
```
