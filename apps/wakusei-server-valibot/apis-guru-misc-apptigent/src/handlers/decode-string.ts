import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.object({
        source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
      }),
      v.metadata({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
    ),
  )
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
