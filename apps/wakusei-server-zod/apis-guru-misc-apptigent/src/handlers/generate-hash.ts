import { os } from '@orpc/server'
import { InputGenerateHashSchema, OutputStringSchema } from '../components'

export const postGenerateHash = os
  .route({
    method: 'POST',
    path: '/GenerateHash',
    tags: ['Text'],
    summary: 'Text - Generate hash',
    description: 'Generate a hash value from a string',
  })
  .input(InputGenerateHashSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
