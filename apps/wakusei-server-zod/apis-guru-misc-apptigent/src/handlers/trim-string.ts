import { os } from '@orpc/server'
import { InputTrimStringSchema, OutputStringSchema } from '../components'

export const postTrimString = os
  .route({
    method: 'POST',
    path: '/TrimString',
    tags: ['Text'],
    summary: 'Text - Trim string',
    description: 'Trim leading or trailing whitespace from a string',
  })
  .input(InputTrimStringSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
