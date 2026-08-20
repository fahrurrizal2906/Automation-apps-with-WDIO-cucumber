# Automation Apps with WDIO + Cucumber

Mobile automation testing untuk Android: **WebdriverIO + Appium + TypeScript + Cucumber (Gherkin)**, dengan laporan **Allure**.

Aplikasi yang diuji adalah **WebdriverIO Demo App** (`com.wdiodemoapp`) — aplikasi demo terbuka dari proyek WebdriverIO, jadi siapa pun bisa menjalankan suite ini sendiri dan memverifikasi hasilnya.

## Cakupan skenario

| Feature | Yang diuji |
|---|---|
| `login.feature` | Login dengan kredensial valid |
| `form.feature` | Pengisian form: input teks, dropdown, switch |
| `swipe.feature` | Gestur swipe kiri/kanan dan konten tersembunyi |

Struktur mengikuti Page Object Model: `features/page/` memuat selector dan interaksi, `features/step-definitions/` memuat langkah Gherkin, dan `.feature` memuat skenarionya dalam bahasa yang bisa dibaca non-teknis.

## Prasyarat

- Node.js 20+
- Android SDK + emulator (`emulator-5554`, Android 11) atau perangkat fisik
- Appium 3 dengan driver `uiautomator2`

## Menyiapkan

```bash
npm ci

# Pastikan driver uiautomator2 terpasang
npm run doctor
```

**Unduh APK-nya.** Berkas APK **tidak** disertakan di repo ini: ukurannya 104 MB, di atas batas 100 MB yang diterima GitHub, dan ia aplikasi demo publik yang tidak perlu diduplikasi di sini.

Ambil `android.wdio.native.app.v2.0.0.apk` dari rilis [webdriverio/native-demo-app](https://github.com/webdriverio/native-demo-app/releases), lalu taruh di:

```
apps/android.wdio.native.app.v2.0.0.apk
```

Path-nya dihitung relatif terhadap akar repo, jadi tidak ada yang perlu diubah di konfigurasi.

## Menjalankan

Appium dijalankan di terminal terpisah — sengaja tidak di-autostart supaya tidak bertabrakan bila kamu sedang memakai Appium Inspector untuk mencari selector.

```bash
# Terminal 1
npm run appium

# Terminal 2 — pastikan emulator sudah berjalan
npm test
```

## Laporan Allure

```bash
npm run report   # generate + buka di peramban
npm run clean    # hapus hasil & laporan lama
```

## Catatan tentang CI

Repo ini **belum** punya workflow CI, dan itu keputusan sadar. Menjalankan suite Appium di runner GitHub Actions menuntut emulator Android yang dibangkitkan per run — memakan 10–20 menit dan terkenal rapuh. Selama itu belum berbayar, menjalankannya secara lokal di emulator sungguhan memberi umpan balik yang lebih cepat dan lebih jujur.
