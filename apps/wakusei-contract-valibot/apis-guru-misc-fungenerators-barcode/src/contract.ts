import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        number: v.string(),
        barcodeformat: v.optional(v.string()),
        outputformat: v.optional(v.string()),
        widthfactor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        totalheight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
