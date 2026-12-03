import { os } from '@orpc/server'
import {
  AutoQRCodeSchema,
  ContactQRCodeSchema,
  CryptoPaymentQRCodeSchema,
  EmailQRCodeSchema,
  GeolocationQRCodeSchema,
  PhoneQRCodeSchema,
  SMSQRCodeSchema,
  TextQRCodeSchema,
  WiFiQRCodeSchema,
} from '../components'

export const postQrcode = os
  .route({
    method: 'POST',
    path: '/qrcode',
    tags: ['Single QR Code'],
    summary: 'Arbitrary data type QR Code',
    description:
      'This endpoint aggregates the functionality of all other endpoints in the group. The data type in the `data` field is recognized automatically and the data is encoded in an appropriate way.',
    successDescription: 'Return a QR Code image',
  })
  .input(AutoQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQrcodeContact = os
  .route({
    method: 'POST',
    path: '/qrcode/contact',
    tags: ['Single QR Code'],
    summary: 'Contact QR Code',
    description:
      'This endpoint allows you to create a QR Code that allows user to quickly add contact information to the phone book. The code contains an appropriately encoded electronic business card. After scanning, the device prompts to save the contact in the phone book.',
    successDescription: 'Return a QR Code image',
  })
  .input(ContactQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQrcodeCrypto = os
  .route({
    method: 'POST',
    path: '/qrcode/crypto',
    tags: ['Single QR Code'],
    summary: 'Cryptocurrency payment QR Code',
    description:
      'This endpoint allows you to create a QR Code that allows user to make a quick cryptocurrency transfer. The code contains appropriately encoded data for the payment. After scanning the code, the cryptocurrency wallet application asks user to perform the transfer without rewriting all necessary data.',
    successDescription: 'Return a QR Code image',
  })
  .input(CryptoPaymentQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQrcodeEmail = os
  .route({
    method: 'POST',
    path: '/qrcode/email',
    tags: ['Single QR Code'],
    summary: 'Email QR Code',
    description:
      'This endpoint allows the creation of a QR Code allowing the user to quickly send an email. The code contains an appropriately encoded message template. After scanning, the device starts the e-mail client with pre-filled specified fields.',
    successDescription: 'Return a QR Code image',
  })
  .input(EmailQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQrcodeGeo = os
  .route({
    method: 'POST',
    path: '/qrcode/geo',
    tags: ['Single QR Code'],
    summary: 'Geolocation QR Code',
    description:
      'This endpoint allows you to create a QR Code that allows to share location with the user. The code contains appropriately encoded geographic coordinates. After scanning the code, device maps application is invoked, pointing to the selected location (address).',
    successDescription: 'Return a QR Code image',
  })
  .input(GeolocationQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQrcodePhone = os
  .route({
    method: 'POST',
    path: '/qrcode/phone',
    tags: ['Single QR Code'],
    summary: 'Telephone QR Code',
    description:
      'This endpoint allows you to create a QR Code that allows user to make quick telephone call. The code contains appropriately encoded telephone number. After scanning the code, device dialer is invoked with prefilled phone number. To make a call, the user only needs to press the green phone key.',
    successDescription: 'Return a QR Code image',
  })
  .input(PhoneQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQrcodeSms = os
  .route({
    method: 'POST',
    path: '/qrcode/sms',
    tags: ['Single QR Code'],
    summary: 'SMS QR Code',
    description:
      'This endpoint allows you to create a QR Code that allows user to quickly send SMS. The code contains appropriately encoded recipient number and message template. After scanning the code, device message application is invoked with prefilled phone number and text, ready to be sent. To send a SMS, the user only needs to press *Send* button.',
    successDescription: 'Return a QR Code image',
  })
  .input(SMSQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQrcodeText = os
  .route({
    method: 'POST',
    path: '/qrcode/text',
    tags: ['Single QR Code'],
    summary: 'Text QR Code',
    description:
      'This endpoint allows you to create a QR Code containing any text, in particular, an URL that may redirect the user to the website. After QR code is scanned, website will be displayed to the user.',
    successDescription: 'Return a QR Code image',
  })
  .input(TextQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQrcodeWifi = os
  .route({
    method: 'POST',
    path: '/qrcode/wifi',
    tags: ['Single QR Code'],
    summary: 'WiFi QR Code',
    description:
      'This endpoint allows you to create a QR Code that allows user to quickly connect to a WiFi network. The code contains properly encoded network credentials. After scanning, the device can automatically connect to the network without having to enter the password manually.',
    successDescription: 'Return a QR Code image',
  })
  .input(WiFiQRCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
