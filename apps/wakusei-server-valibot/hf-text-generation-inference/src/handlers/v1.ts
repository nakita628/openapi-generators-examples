import { os } from '@orpc/server'
import {
  ChatCompletionSchema,
  ChatRequestSchema,
  CompletionFinalSchema,
  CompletionRequestSchema,
  ModelInfoSchema,
} from '../components'

export const postV1ChatCompletions = os
  .route({
    method: 'POST',
    path: '/v1/chat/completions',
    tags: ['Text Generation Inference'],
    summary: 'Generate tokens',
    successDescription: 'Generated Chat Completion',
  })
  .input(ChatRequestSchema)
  .output(ChatCompletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Completions = os
  .route({
    method: 'POST',
    path: '/v1/completions',
    tags: ['Text Generation Inference'],
    summary: 'Generate tokens',
    successDescription: 'Generated Chat Completion',
  })
  .input(CompletionRequestSchema)
  .output(CompletionFinalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Models = os
  .route({
    method: 'GET',
    path: '/v1/models',
    tags: ['Text Generation Inference'],
    summary: 'Get model info',
    successDescription: 'Served model info',
  })
  .output(ModelInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
