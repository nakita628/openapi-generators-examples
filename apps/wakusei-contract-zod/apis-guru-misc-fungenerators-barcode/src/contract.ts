import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postBarcodeDecode: oc.route({
    method: 'POST',
    path: '/barcode/decode',
    tags: ['Barcode'],
    description: 'Decode a Barcode image and return the cotents if successful',
    successDescription: '200  response',
  }),
  getBarcodeDecodeTypes: oc.route({
    method: 'GET',
    path: '/barcode/decode/types',
    tags: ['Barcode'],
    description: 'Get the supported barcode types for the decoding process.',
    successDescription: '200  response',
  }),
  getBarcodeEncode: oc
    .route({
      method: 'GET',
      path: '/barcode/encode',
      tags: ['Barcode'],
      description: 'Get a Bar Code image for the given barcode number',
      successDescription: '200  response',
    })
    .input(
      z.object({
        number: z.string(),
        barcodeformat: z.string().exactOptional(),
        outputformat: z.string().exactOptional(),
        widthfactor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        totalheight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getBarcodeEncodeTypes: oc.route({
    method: 'GET',
    path: '/barcode/encode/types',
    tags: ['Barcode'],
    description: 'Get the supported barcode types for encoding / image generation.',
    successDescription: '200  response',
  }),
}
