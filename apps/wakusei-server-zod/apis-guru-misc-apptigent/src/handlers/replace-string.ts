import { os } from '@orpc/server'
import { InputReplaceStringSchema, OutputStringSchema } from '../components'

export const postReplaceString = os
  .route({
    method: 'POST',
    path: '/ReplaceString',
    tags: ['Text'],
    summary: 'Text - Replace string',
    description: 'Replace one value with another in a string',
  })
  .input(InputReplaceStringSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
