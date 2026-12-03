import { initTRPC } from '@trpc/server'
import { NOTICEHtmlGzRouter } from './notice-html-gz'
import { assistantRouter } from './assistant'
import { bluetoothRouter } from './bluetooth'
import { configuredNetworksRouter } from './configured-networks'
import { connectWifiRouter } from './connect-wifi'
import { eurekaInfoRouter } from './eureka-info'
import { forgetWifiRouter } from './forget-wifi'
import { getAppDeviceIdRouter } from './get-app-device-id'
import { iconPngRouter } from './icon-png'
import { offerRouter } from './offer'
import { rebootRouter } from './reboot'
import { scanResultsRouter } from './scan-results'
import { scanWifiRouter } from './scan-wifi'
import { setEurekaInfoRouter } from './set-eureka-info'
import { supportedLocalesRouter } from './supported-locales'
import { supportedTimezonesRouter } from './supported-timezones'
import { testInternetDownloadSpeedRouter } from './test-internet-download-speed'
import { userEqRouter } from './user-eq'

const t = initTRPC.create()

export const appRouter = t.router({
  NOTICEHtmlGz: NOTICEHtmlGzRouter,
  assistant: assistantRouter,
  bluetooth: bluetoothRouter,
  configuredNetworks: configuredNetworksRouter,
  connectWifi: connectWifiRouter,
  eurekaInfo: eurekaInfoRouter,
  forgetWifi: forgetWifiRouter,
  getAppDeviceId: getAppDeviceIdRouter,
  iconPng: iconPngRouter,
  offer: offerRouter,
  reboot: rebootRouter,
  scanResults: scanResultsRouter,
  scanWifi: scanWifiRouter,
  setEurekaInfo: setEurekaInfoRouter,
  supportedLocales: supportedLocalesRouter,
  supportedTimezones: supportedTimezonesRouter,
  testInternetDownloadSpeed: testInternetDownloadSpeedRouter,
  userEq: userEqRouter,
})
