import { os } from '@orpc/server'
import { type } from 'arktype'
import { CompatGenerateRequestSchema, GenerateResponseSchema } from '../components'

export const post = os
  .route({
    method: 'POST',
    path: '/',
    tags: ['Text Generation Inference'],
    summary: 'Generate tokens if `stream == false` or a stream of token if `stream == true`',
    successDescription: 'Generated Text',
  })
  .input(CompatGenerateRequestSchema)
  .output(type(GenerateResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
