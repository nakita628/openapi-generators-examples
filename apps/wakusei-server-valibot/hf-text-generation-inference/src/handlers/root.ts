import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(GenerateResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
