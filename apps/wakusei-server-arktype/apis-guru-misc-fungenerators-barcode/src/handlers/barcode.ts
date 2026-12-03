import { os } from '@orpc/server'
import { type } from 'arktype'

export const postBarcodeDecode = os
  .route({
    method: 'POST',
    path: '/barcode/decode',
    tags: ['Barcode'],
    description: 'Decode a Barcode image and return the cotents if successful',
    successDescription: '200  response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBarcodeDecodeTypes = os
  .route({
    method: 'GET',
    path: '/barcode/decode/types',
    tags: ['Barcode'],
    description: 'Get the supported barcode types for the decoding process.',
    successDescription: '200  response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBarcodeEncode = os
  .route({
    method: 'GET',
    path: '/barcode/encode',
    tags: ['Barcode'],
    description: 'Get a Bar Code image for the given barcode number',
    successDescription: '200  response',
  })
  .input(
    type({
      number: type('string'),
      'barcodeformat?': type('string'),
      'outputformat?': type('string'),
      'widthfactor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'totalheight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBarcodeEncodeTypes = os
  .route({
    method: 'GET',
    path: '/barcode/encode/types',
    tags: ['Barcode'],
    description: 'Get the supported barcode types for encoding / image generation.',
    successDescription: '200  response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
