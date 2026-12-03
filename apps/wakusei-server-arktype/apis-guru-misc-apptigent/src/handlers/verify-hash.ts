import { os } from '@orpc/server'
import { InputVerifyHashSchema, OutputBooleanSchema } from '../components'

export const postVerifyHash = os
  .route({
    method: 'POST',
    path: '/VerifyHash',
    tags: ['Text'],
    summary: 'Text - Verify hash',
    description: 'Verify a hashed value against the original source string',
  })
  .input(InputVerifyHashSchema)
  .output(OutputBooleanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
