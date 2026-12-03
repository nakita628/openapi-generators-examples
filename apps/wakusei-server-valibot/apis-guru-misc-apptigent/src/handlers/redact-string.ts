import { os } from '@orpc/server'
import { InputRedactStringSchema, OutputStringSchema } from '../components'

export const postRedactString = os
  .route({
    method: 'POST',
    path: '/RedactString',
    tags: ['Text'],
    summary: 'Text - Redact string',
    description: 'Redact a strng containing sensitive content',
  })
  .input(InputRedactStringSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
