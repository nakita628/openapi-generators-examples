import { os } from '@orpc/server'
import * as v from 'valibot'

export const getQr = os
  .route({
    method: 'GET',
    path: '/qr',
    summary: 'Generate a QR code (GET)',
    description: 'Generate a QR code based on the provided parameters.',
    successDescription: 'A generated QR code image.',
  })
  .input(
    v.object({
      text: v.optional(v.string()),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.string()),
      margin: v.optional(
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
    v.partial(
      v.object({
        format: v.pipe(
          v.string(),
          v.description("The output format of the QR code, e.g., 'png' or 'svg'."),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The height of the QR code in pixels.'),
        ),
        margin: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The margin around the QR code in pixels.'),
        ),
        text: v.pipe(v.string(), v.description('The text to be encoded in the QR code.')),
        width: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The width of the QR code in pixels.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
