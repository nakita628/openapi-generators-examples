import { os } from '@orpc/server'
import * as z from 'zod'
import { OutputStringSchema } from '../components'

export const postDecodeString = os
  .route({
    method: 'POST',
    path: '/DecodeString',
    tags: ['Text'],
    summary: 'Text - Decode string',
    description: 'Decode a string encoded with Base64 encoding',
  })
  .input(
    z
      .object({ source: z.string().meta({ description: 'Encoded string variable or text value' }) })
      .meta({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
  )
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
