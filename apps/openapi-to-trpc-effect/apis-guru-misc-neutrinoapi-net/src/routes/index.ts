import { initTRPC } from '@trpc/server'
import { badWordFilterRouter } from './bad-word-filter'
import { binListDownloadRouter } from './bin-list-download'
import { binLookupRouter } from './bin-lookup'
import { browserBotRouter } from './browser-bot'
import { convertRouter } from './convert'
import { emailValidateRouter } from './email-validate'
import { emailVerifyRouter } from './email-verify'
import { geocodeAddressRouter } from './geocode-address'
import { geocodeReverseRouter } from './geocode-reverse'
import { hlrLookupRouter } from './hlr-lookup'
import { hostReputationRouter } from './host-reputation'
import { htmlCleanRouter } from './html-clean'
import { htmlRenderRouter } from './html-render'
import { imageResizeRouter } from './image-resize'
import { imageWatermarkRouter } from './image-watermark'
import { ipBlocklistRouter } from './ip-blocklist'
import { ipBlocklistDownloadRouter } from './ip-blocklist-download'
import { ipInfoRouter } from './ip-info'
import { ipProbeRouter } from './ip-probe'
import { phonePlaybackRouter } from './phone-playback'
import { phoneValidateRouter } from './phone-validate'
import { phoneVerifyRouter } from './phone-verify'
import { qrCodeRouter } from './qr-code'
import { smsVerifyRouter } from './sms-verify'
import { uaLookupRouter } from './ua-lookup'
import { urlInfoRouter } from './url-info'
import { verifySecurityCodeRouter } from './verify-security-code'

const t = initTRPC.create()

export const appRouter = t.router({
  badWordFilter: badWordFilterRouter,
  binListDownload: binListDownloadRouter,
  binLookup: binLookupRouter,
  browserBot: browserBotRouter,
  convert: convertRouter,
  emailValidate: emailValidateRouter,
  emailVerify: emailVerifyRouter,
  geocodeAddress: geocodeAddressRouter,
  geocodeReverse: geocodeReverseRouter,
  hlrLookup: hlrLookupRouter,
  hostReputation: hostReputationRouter,
  htmlClean: htmlCleanRouter,
  htmlRender: htmlRenderRouter,
  imageResize: imageResizeRouter,
  imageWatermark: imageWatermarkRouter,
  ipBlocklist: ipBlocklistRouter,
  ipBlocklistDownload: ipBlocklistDownloadRouter,
  ipInfo: ipInfoRouter,
  ipProbe: ipProbeRouter,
  phonePlayback: phonePlaybackRouter,
  phoneValidate: phoneValidateRouter,
  phoneVerify: phoneVerifyRouter,
  qrCode: qrCodeRouter,
  smsVerify: smsVerifyRouter,
  uaLookup: uaLookupRouter,
  urlInfo: urlInfoRouter,
  verifySecurityCode: verifySecurityCodeRouter,
})
