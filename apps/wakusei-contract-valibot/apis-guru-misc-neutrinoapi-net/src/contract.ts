import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        'include-iso3': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'include-8digit': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.optional(v.file(), '')),
  getBinLookup: oc
    .route({
      method: 'GET',
      path: '/bin-lookup',
      tags: ['E-commerce'],
      summary: 'BIN Lookup',
      description:
        'Perform a BIN (Bank Identification Number) or IIN (Issuer Identification Number) lookup',
    })
    .input(v.object({ 'bin-number': v.string(), 'customer-ip': v.optional(v.string()) }))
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
    .input(v.object({ 'from-value': v.string(), 'from-type': v.string(), 'to-type': v.string() }))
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
      v.object({
        email: v.string(),
        'fix-typos': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        email: v.string(),
        'fix-typos': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        address: v.optional(v.string()),
        'house-number': v.optional(v.string()),
        street: v.optional(v.string()),
        city: v.optional(v.string()),
        county: v.optional(v.string()),
        state: v.optional(v.string()),
        'postal-code': v.optional(v.string()),
        'country-code': v.optional(v.string()),
        'language-code': v.optional(v.optional(v.string(), 'en')),
        'fuzzy-search': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        latitude: v.string(),
        longitude: v.string(),
        'language-code': v.optional(v.optional(v.string(), 'en')),
        zoom: v.optional(v.optional(v.string(), 'address')),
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
    .input(v.object({ number: v.string(), 'country-code': v.optional(v.string()) }))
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
      v.object({
        host: v.string(),
        'list-rating': v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '3',
            ),
            v.metadata({ default: 3 }),
          ),
        ),
        zones: v.optional(v.string()),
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
    .output(v.optional(v.file(), '')),
  postHtmlRender: oc
    .route({
      method: 'POST',
      path: '/html-render',
      tags: ['Imaging'],
      summary: 'HTML Render',
      description: 'Render HTML content to PDF, JPG or PNG',
    })
    .output(v.optional(v.file(), '')),
  postImageResize: oc
    .route({
      method: 'POST',
      path: '/image-resize',
      tags: ['Imaging'],
      summary: 'Image Resize',
      description: 'Resize an image and output as either JPEG or PNG',
    })
    .output(v.optional(v.file(), '')),
  postImageWatermark: oc
    .route({
      method: 'POST',
      path: '/image-watermark',
      tags: ['Imaging'],
      summary: 'Image Watermark',
      description: 'Watermark one image with another image',
    })
    .output(v.optional(v.file(), '')),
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
      v.object({
        ip: v.string(),
        'vpn-lookup': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        format: v.optional(v.optional(v.string(), 'csv')),
        'include-vpn': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cidr: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        ip6: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(v.optional(v.file(), '')),
  getIpInfo: oc
    .route({
      method: 'GET',
      path: '/ip-info',
      tags: ['Geolocation'],
      summary: 'IP Info',
      description: 'Get location information about an IP address and do reverse DNS (PTR) lookups',
    })
    .input(
      v.object({
        ip: v.string(),
        'reverse-lookup': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ ip: v.string() }))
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
      v.object({
        number: v.string(),
        'country-code': v.optional(v.string()),
        ip: v.optional(v.string()),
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
    .output(v.optional(v.file(), '')),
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
      v.object({
        ua: v.string(),
        'ua-version': v.optional(v.string()),
        'ua-platform': v.optional(v.string()),
        'ua-platform-version': v.optional(v.string()),
        'ua-mobile': v.optional(v.string()),
        'device-model': v.optional(v.string()),
        'device-brand': v.optional(v.string()),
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
      v.object({
        url: v.string(),
        'fetch-content': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        'ignore-certificate-errors': v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '60',
            ),
            v.metadata({ default: 60 }),
          ),
        ),
        retry: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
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
    .input(v.object({ 'security-code': v.string(), 'limit-by': v.optional(v.string()) }))
    .output(VerifySecurityCodeResponseSchema),
}
