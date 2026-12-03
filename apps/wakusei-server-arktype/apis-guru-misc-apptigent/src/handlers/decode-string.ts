import { os } from '@orpc/server'
import { type } from 'arktype'
import { OutputStringSchema } from '../components'

export const postDecodeString = os
  .route({
    method: 'POST',
    path: '/DecodeString',
    tags: ['Text'],
    summary: 'Text - Decode string',
    description: 'Decode a string encoded with Base64 encoding',
  })
  .input(type({ source: type('string').describe('Encoded string variable or text value') }))
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
