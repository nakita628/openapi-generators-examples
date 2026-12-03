import { os } from '@orpc/server'
import { type } from 'arktype'

export const getQr = os
  .route({
    method: 'GET',
    path: '/qr',
    summary: 'Generate a QR code (GET)',
    description: 'Generate a QR code based on the provided parameters.',
    successDescription: 'A generated QR code image.',
  })
  .input(
    type({
      'text?': type('string'),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type('string'),
      'margin?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQr = os
  .route({
    method: 'POST',
    path: '/qr',
    summary: 'Generate a QR code (POST)',
    description: 'Generate a QR code based on the provided configuration in the request body.',
    successDescription: 'A generated QR code image.',
  })
  .input(
    type({
      'format?': type('string').describe("The output format of the QR code, e.g., 'png' or 'svg'."),
      'height?': type('number.integer').describe('The height of the QR code in pixels.'),
      'margin?': type('number.integer').describe('The margin around the QR code in pixels.'),
      'text?': type('string').describe('The text to be encoded in the QR code.'),
      'width?': type('number.integer').describe('The width of the QR code in pixels.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
