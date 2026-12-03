import { os } from '@orpc/server'
import { SagemakerRequestSchema, SagemakerResponseSchema } from '../components'

export const postInvocations = os
  .route({
    method: 'POST',
    path: '/invocations',
    tags: ['Text Generation Inference'],
    summary: 'Generate tokens from Sagemaker request',
    successDescription: 'Generated Chat Completion',
  })
  .input(SagemakerRequestSchema)
  .output(SagemakerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
