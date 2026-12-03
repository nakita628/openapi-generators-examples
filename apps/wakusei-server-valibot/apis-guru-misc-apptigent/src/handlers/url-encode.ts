import { os } from '@orpc/server'
import { InputStringSchema, OutputStringSchema } from '../components'

export const postURLEncode = os
  .route({
    method: 'POST',
    path: '/URLEncode',
    tags: ['Text'],
    summary: 'Text - Encode URL',
    description: 'Generate an encoded string from a complex hyperlink',
  })
  .input(InputStringSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
