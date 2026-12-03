import { os } from '@orpc/server'
import { InputStringSchema, OutputStringSchema } from '../components'

export const postEncodeString = os
  .route({
    method: 'POST',
    path: '/EncodeString',
    tags: ['Text'],
    summary: 'Text - Encode string',
    description: 'Encode a string using Base64 encoding',
  })
  .input(InputStringSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
