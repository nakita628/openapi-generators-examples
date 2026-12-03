import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(GenerateResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
