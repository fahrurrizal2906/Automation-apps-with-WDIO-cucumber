import path from 'node:path'

/**
 * Path ke APK dihitung dari direktori kerja, BUKAN dituliskan absolut.
 *
 * Sebelumnya nilainya path absolut ke folder Documents di satu mesin Windows.
 * Itu dua masalah sekaligus: konfigurasinya hanya jalan di mesin itu, dan
 * path semacam itu memuat nama pengguna sistem — tidak layak masuk repo publik.
 *
 * Appium tetap butuh path ABSOLUT, jadi yang dipakai `path.resolve` — relatif
 * terhadap tempat perintah dijalankan (akar repo).
 */
const APK = path.resolve(process.cwd(), 'apps', 'android.wdio.native.app.v2.0.0.apk')

export const config: WebdriverIO.Config = {
  runner: 'local',

  // Server Appium dijalankan sendiri lewat `npm run appium` di terminal lain.
  // Sengaja tidak memakai @wdio/appium-service supaya tidak bertabrakan kalau
  // sudah ada Appium yang berjalan — hal yang lazim saat memakai Appium
  // Inspector untuk mencari selector.
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',

  framework: 'cucumber',
  specs: ['./features/**/*.feature'],

  services: [],

  // 'spec' untuk dibaca langsung di terminal, 'allure' untuk laporan HTML.
  //
  // Sebelumnya hanya 'spec'. Akibatnya folder allure-results tidak pernah
  // terbentuk, dan `npm run report` — yang sudah ada di package.json, dengan
  // allure-commandline terpasang — selalu menghasilkan laporan kosong tanpa
  // memberi tahu sebabnya.
  reporters: [
    'spec',
    ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: false }],
  ],

  capabilities: [
    {
      platformName: 'Android',
      'appium:deviceName': 'emulator-5554',
      'appium:platformVersion': '11',
      'appium:automationName': 'UiAutomator2',
      'appium:app': APK,
      'appium:appPackage': 'com.wdiodemoapp',
      'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
      'appium:autoGrantPermissions': true,
      'appium:noReset': false,
      'appium:fullReset': false,
      'appium:newCommandTimeout': 240,
    },
  ],

  cucumberOpts: {
    require: ['./features/step-definitions/**/*.ts'],
    timeout: 60000,
  },
}
