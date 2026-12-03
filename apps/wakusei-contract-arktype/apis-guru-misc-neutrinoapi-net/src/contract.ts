import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BINLookupResponseSchema,
  BadWordFilterResponseSchema,
  BrowserBotResponseSchema,
  ConvertResponseSchema,
  EmailValidateResponseSchema,
  EmailVerifyResponseSchema,
  GeocodeAddressResponseSchema,
  GeocodeReverseResponseSchema,
  HLRLookupResponseSchema,
  HostReputationResponseSchema,
  IPBlocklistResponseSchema,
  IPInfoResponseSchema,
  IPProbeResponseSchema,
  PhonePlaybackResponseSchema,
  PhoneValidateResponseSchema,
  PhoneVerifyResponseSchema,
  SMSVerifyResponseSchema,
  UALookupResponseSchema,
  URLInfoResponseSchema,
  VerifySecurityCodeResponseSchema,
} from './components'

export const contract = {
  postBadWordFilter: oc
    .route({
      method: 'POST',
      path: '/bad-word-filter',
      tags: ['Data Tools'],
      summary: 'Bad Word Filter',
      description: 'Detect bad words, swear words and profanity in a given text',
    })
    .output(BadWordFilterResponseSchema),
  getBinListDownload: oc
    .route({
      method: 'GET',
      path: '/bin-list-download',
      tags: ['E-commerce'],
      summary: 'BIN List Download',
      description: 'Download our entire BIN database for direct use on your own systems',
    })
    .input(
      type({
        'include-iso3?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include-8digit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('File')),
  getBinLookup: oc
    .route({
      method: 'GET',
      path: '/bin-lookup',
      tags: ['E-commerce'],
      summary: 'BIN Lookup',
      description:
        'Perform a BIN (Bank Identification Number) or IIN (Issuer Identification Number) lookup',
    })
    .input(type({ 'bin-number': type('string'), 'customer-ip?': type('string') }))
    .output(BINLookupResponseSchema),
  postBrowserBot: oc
    .route({
      method: 'POST',
      path: '/browser-bot',
      tags: ['WWW'],
      summary: 'Browser Bot',
      description:
        'Browser bot can extract content, interact with keyboard and mouse events, and execute JavaScript on a website',
    })
    .output(BrowserBotResponseSchema),
  getConvert: oc
    .route({
      method: 'GET',
      path: '/convert',
      tags: ['E-commerce'],
      summary: 'Convert',
      description: 'A currency and unit conversion tool',
    })
    .input(
      type({
        'from-value': type('string'),
        'from-type': type('string'),
        'to-type': type('string'),
      }),
    )
    .output(ConvertResponseSchema),
  getEmailValidate: oc
    .route({
      method: 'GET',
      path: '/email-validate',
      tags: ['Data Tools'],
      summary: 'Email Validate',
      description: 'Parse, validate and clean an email address',
    })
    .input(
      type({
        email: type('string'),
        'fix-typos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(EmailValidateResponseSchema),
  getEmailVerify: oc
    .route({
      method: 'GET',
      path: '/email-verify',
      tags: ['Security and Networking'],
      summary: 'Email Verify',
      description: 'SMTP based email address verification',
    })
    .input(
      type({
        email: type('string'),
        'fix-typos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(EmailVerifyResponseSchema),
  getGeocodeAddress: oc
    .route({
      method: 'GET',
      path: '/geocode-address',
      tags: ['Geolocation'],
      summary: 'Geocode Address',
      description: 'Geocode an address, partial address or just the name of a place',
    })
    .input(
      type({
        'address?': type('string'),
        'house-number?': type('string'),
        'street?': type('string'),
        'city?': type('string'),
        'county?': type('string'),
        'state?': type('string'),
        'postal-code?': type('string'),
        'country-code?': type('string'),
        'language-code?': type('string'),
        'fuzzy-search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(GeocodeAddressResponseSchema),
  getGeocodeReverse: oc
    .route({
      method: 'GET',
      path: '/geocode-reverse',
      tags: ['Geolocation'],
      summary: 'Geocode Reverse',
      description:
        'Convert a geographic coordinate (latitude and longitude) into a real world address',
    })
    .input(
      type({
        latitude: type('string'),
        longitude: type('string'),
        'language-code?': type('string'),
        'zoom?': type('string'),
      }),
    )
    .output(GeocodeReverseResponseSchema),
  getHlrLookup: oc
    .route({
      method: 'GET',
      path: '/hlr-lookup',
      tags: ['Telephony'],
      summary: 'HLR Lookup',
      description:
        'Connect to the global mobile cellular network and retrieve the status of a mobile device',
    })
    .input(type({ number: type('string'), 'country-code?': type('string') }))
    .output(HLRLookupResponseSchema),
  getHostReputation: oc
    .route({
      method: 'GET',
      path: '/host-reputation',
      tags: ['Security and Networking'],
      summary: 'Host Reputation',
      description:
        'Check the reputation of an IP address, domain name or URL against a comprehensive list of blacklists and blocklists',
    })
    .input(
      type({
        host: type('string'),
        'list-rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'zones?': type('string'),
      }),
    )
    .output(HostReputationResponseSchema),
  postHtmlClean: oc
    .route({
      method: 'POST',
      path: '/html-clean',
      tags: ['WWW'],
      summary: 'HTML Clean',
      description: 'Clean and sanitize untrusted HTML',
    })
    .output(type('File')),
  postHtmlRender: oc
    .route({
      method: 'POST',
      path: '/html-render',
      tags: ['Imaging'],
      summary: 'HTML Render',
      description: 'Render HTML content to PDF, JPG or PNG',
    })
    .output(type('File')),
  postImageResize: oc
    .route({
      method: 'POST',
      path: '/image-resize',
      tags: ['Imaging'],
      summary: 'Image Resize',
      description: 'Resize an image and output as either JPEG or PNG',
    })
    .output(type('File')),
  postImageWatermark: oc
    .route({
      method: 'POST',
      path: '/image-watermark',
      tags: ['Imaging'],
      summary: 'Image Watermark',
      description: 'Watermark one image with another image',
    })
    .output(type('File')),
  getIpBlocklist: oc
    .route({
      method: 'GET',
      path: '/ip-blocklist',
      tags: ['Security and Networking'],
      summary: 'IP Blocklist',
      description:
        'The IP Blocklist API will detect potentially malicious or dangerous IP addresses',
    })
    .input(
      type({
        ip: type('string'),
        'vpn-lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(IPBlocklistResponseSchema),
  getIpBlocklistDownload: oc
    .route({
      method: 'GET',
      path: '/ip-blocklist-download',
      tags: ['Security and Networking'],
      summary: 'IP Blocklist Download',
      description: 'This API is a direct feed to our IP blocklist data',
    })
    .input(
      type({
        'format?': type('string'),
        'include-vpn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cidr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ip6?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('File')),
  getIpInfo: oc
    .route({
      method: 'GET',
      path: '/ip-info',
      tags: ['Geolocation'],
      summary: 'IP Info',
      description: 'Get location information about an IP address and do reverse DNS (PTR) lookups',
    })
    .input(
      type({
        ip: type('string'),
        'reverse-lookup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(IPInfoResponseSchema),
  getIpProbe: oc
    .route({
      method: 'GET',
      path: '/ip-probe',
      tags: ['Security and Networking'],
      summary: 'IP Probe',
      description: 'Execute a realtime network probe against an IPv4 or IPv6 address',
    })
    .input(type({ ip: type('string') }))
    .output(IPProbeResponseSchema),
  postPhonePlayback: oc
    .route({
      method: 'POST',
      path: '/phone-playback',
      tags: ['Telephony'],
      summary: 'Phone Playback',
      description: 'Make an automated call to any valid phone number and playback an audio message',
    })
    .output(PhonePlaybackResponseSchema),
  getPhoneValidate: oc
    .route({
      method: 'GET',
      path: '/phone-validate',
      tags: ['Data Tools'],
      summary: 'Phone Validate',
      description: 'Parse, validate and get location information about a phone number',
    })
    .input(type({ number: type('string'), 'country-code?': type('string'), 'ip?': type('string') }))
    .output(PhoneValidateResponseSchema),
  postPhoneVerify: oc
    .route({
      method: 'POST',
      path: '/phone-verify',
      tags: ['Telephony'],
      summary: 'Phone Verify',
      description:
        'Make an automated call to any valid phone number and playback a unique security code',
    })
    .output(PhoneVerifyResponseSchema),
  postQrCode: oc
    .route({
      method: 'POST',
      path: '/qr-code',
      tags: ['Imaging'],
      summary: 'QR Code',
      description: 'Generate a QR code as a PNG image',
    })
    .output(type('File')),
  postSmsVerify: oc
    .route({
      method: 'POST',
      path: '/sms-verify',
      tags: ['Telephony'],
      summary: 'SMS Verify',
      description: 'Send a unique security code to any mobile device via SMS',
    })
    .output(SMSVerifyResponseSchema),
  getUaLookup: oc
    .route({
      method: 'GET',
      path: '/ua-lookup',
      tags: ['Data Tools'],
      summary: 'UA Lookup',
      description:
        'Parse, validate and get detailed user-agent information from a user agent string or from client hints',
    })
    .input(
      type({
        ua: type('string'),
        'ua-version?': type('string'),
        'ua-platform?': type('string'),
        'ua-platform-version?': type('string'),
        'ua-mobile?': type('string'),
        'device-model?': type('string'),
        'device-brand?': type('string'),
      }),
    )
    .output(UALookupResponseSchema),
  getUrlInfo: oc
    .route({
      method: 'GET',
      path: '/url-info',
      tags: ['WWW'],
      summary: 'URL Info',
      description: 'Parse, analyze and retrieve content from the supplied URL',
    })
    .input(
      type({
        url: type('string'),
        'fetch-content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore-certificate-errors?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'retry?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(URLInfoResponseSchema),
  getVerifySecurityCode: oc
    .route({
      method: 'GET',
      path: '/verify-security-code',
      tags: ['Telephony'],
      summary: 'Verify Security Code',
      description: 'Check if a security code sent via SMS Verify or Phone Verify is valid',
    })
    .input(type({ 'security-code': type('string'), 'limit-by?': type('string') }))
    .output(VerifySecurityCodeResponseSchema),
}
