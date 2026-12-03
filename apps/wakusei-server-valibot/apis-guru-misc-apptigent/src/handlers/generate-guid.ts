import { os } from '@orpc/server'
import { InputGenerateUniqueIDSchema, OutputStringSchema } from '../components'

export const postGenerateGuid = os
  .route({
    method: 'POST',
    path: '/GenerateGuid',
    tags: ['Text'],
    summary: 'Text - Generate GUID',
    description: 'Generate a globally unique identifier',
  })
  .input(InputGenerateUniqueIDSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
