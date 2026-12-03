import { os } from '@orpc/server'
import * as z from 'zod'

export const getQr = os
  .route({
    method: 'GET',
    path: '/qr',
    summary: 'Generate a QR code (GET)',
    description: 'Generate a QR code based on the provided parameters.',
    successDescription: 'A generated QR code image.',
  })
  .input(
    z.object({
      text: z.string().exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.string().exactOptional(),
      margin: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      format: z
        .string()
        .meta({ description: "The output format of the QR code, e.g., 'png' or 'svg'." })
        .exactOptional(),
      height: z.int().meta({ description: 'The height of the QR code in pixels.' }).exactOptional(),
      margin: z
        .int()
        .meta({ description: 'The margin around the QR code in pixels.' })
        .exactOptional(),
      text: z
        .string()
        .meta({ description: 'The text to be encoded in the QR code.' })
        .exactOptional(),
      width: z.int().meta({ description: 'The width of the QR code in pixels.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
