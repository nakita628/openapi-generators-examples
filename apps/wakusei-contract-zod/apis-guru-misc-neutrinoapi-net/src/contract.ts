import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        'include-iso3': z.stringbool().default(false).exactOptional(),
        'include-8digit': z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.file().default('')),
  getBinLookup: oc
    .route({
      method: 'GET',
      path: '/bin-lookup',
      tags: ['E-commerce'],
      summary: 'BIN Lookup',
      description:
        'Perform a BIN (Bank Identification Number) or IIN (Issuer Identification Number) lookup',
    })
    .input(z.object({ 'bin-number': z.string(), 'customer-ip': z.string().exactOptional() }))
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
    .input(z.object({ 'from-value': z.string(), 'from-type': z.string(), 'to-type': z.string() }))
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
      z.object({ email: z.string(), 'fix-typos': z.stringbool().default(false).exactOptional() }),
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
      z.object({ email: z.string(), 'fix-typos': z.stringbool().default(false).exactOptional() }),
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
      z.object({
        address: z.string().exactOptional(),
        'house-number': z.string().exactOptional(),
        street: z.string().exactOptional(),
        city: z.string().exactOptional(),
        county: z.string().exactOptional(),
        state: z.string().exactOptional(),
        'postal-code': z.string().exactOptional(),
        'country-code': z.string().exactOptional(),
        'language-code': z.string().default('en').exactOptional(),
        'fuzzy-search': z.stringbool().default(false).exactOptional(),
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
      z.object({
        latitude: z.string(),
        longitude: z.string(),
        'language-code': z.string().default('en').exactOptional(),
        zoom: z.string().default('address').exactOptional(),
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
    .input(z.object({ number: z.string(), 'country-code': z.string().exactOptional() }))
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
      z.object({
        host: z.string(),
        'list-rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        zones: z.string().exactOptional(),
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
    .output(z.file().default('')),
  postHtmlRender: oc
    .route({
      method: 'POST',
      path: '/html-render',
      tags: ['Imaging'],
      summary: 'HTML Render',
      description: 'Render HTML content to PDF, JPG or PNG',
    })
    .output(z.file().default('')),
  postImageResize: oc
    .route({
      method: 'POST',
      path: '/image-resize',
      tags: ['Imaging'],
      summary: 'Image Resize',
      description: 'Resize an image and output as either JPEG or PNG',
    })
    .output(z.file().default('')),
  postImageWatermark: oc
    .route({
      method: 'POST',
      path: '/image-watermark',
      tags: ['Imaging'],
      summary: 'Image Watermark',
      description: 'Watermark one image with another image',
    })
    .output(z.file().default('')),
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
      z.object({ ip: z.string(), 'vpn-lookup': z.stringbool().default(false).exactOptional() }),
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
      z.object({
        format: z.string().default('csv').exactOptional(),
        'include-vpn': z.stringbool().default(false).exactOptional(),
        cidr: z.stringbool().default(false).exactOptional(),
        ip6: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.file().default('')),
  getIpInfo: oc
    .route({
      method: 'GET',
      path: '/ip-info',
      tags: ['Geolocation'],
      summary: 'IP Info',
      description: 'Get location information about an IP address and do reverse DNS (PTR) lookups',
    })
    .input(
      z.object({ ip: z.string(), 'reverse-lookup': z.stringbool().default(false).exactOptional() }),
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
    .input(z.object({ ip: z.string() }))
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
    .input(
      z.object({
        number: z.string(),
        'country-code': z.string().exactOptional(),
        ip: z.string().exactOptional(),
      }),
    )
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
    .output(z.file().default('')),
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
      z.object({
        ua: z.string(),
        'ua-version': z.string().exactOptional(),
        'ua-platform': z.string().exactOptional(),
        'ua-platform-version': z.string().exactOptional(),
        'ua-mobile': z.string().exactOptional(),
        'device-model': z.string().exactOptional(),
        'device-brand': z.string().exactOptional(),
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
      z.object({
        url: z.string(),
        'fetch-content': z.stringbool().default(false).exactOptional(),
        'ignore-certificate-errors': z.stringbool().default(false).exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(60)
          .exactOptional(),
        retry: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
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
    .input(z.object({ 'security-code': z.string(), 'limit-by': z.string().exactOptional() }))
    .output(VerifySecurityCodeResponseSchema),
}
