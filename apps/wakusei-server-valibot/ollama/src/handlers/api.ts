import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BalanceResponseSchema,
  ChatRequestSchema,
  ChatResponseSchema,
  CopyRequestSchema,
  CreateRequestSchema,
  DeleteRequestSchema,
  EmbedRequestSchema,
  EmbedResponseSchema,
  GenerateRequestSchema,
  GenerateResponseSchema,
  ListResponseSchema,
  PsResponseSchema,
  PullRequestSchema,
  PushRequestSchema,
  ShowRequestSchema,
  ShowResponseSchema,
  StatusResponseSchema,
  UsageResponseSchema,
  VersionResponseSchema,
} from '../components'

export const postApiGenerate = os
  .route({
    method: 'POST',
    path: '/api/generate',
    summary: 'Generate a response',
    description: 'Generates a response for the provided prompt',
    successDescription: 'Generation responses',
  })
  .input(GenerateRequestSchema)
  .output(GenerateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiChat = os
  .route({
    method: 'POST',
    path: '/api/chat',
    summary: 'Generate a chat message',
    description:
      'Generate the next chat message in a conversation between a user and an assistant.',
    successDescription: 'Chat response',
  })
  .input(ChatRequestSchema)
  .output(ChatResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEmbed = os
  .route({
    method: 'POST',
    path: '/api/embed',
    summary: 'Generate embeddings',
    description: 'Creates vector embeddings representing the input text',
    successDescription: 'Vector embeddings for the input text',
  })
  .input(EmbedRequestSchema)
  .output(EmbedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTags = os
  .route({
    method: 'GET',
    path: '/api/tags',
    summary: 'List models',
    description: 'Fetch a list of models and their details',
    successDescription: 'List available models',
  })
  .output(ListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPs = os
  .route({
    method: 'GET',
    path: '/api/ps',
    summary: 'List running models',
    description: 'Retrieve a list of models that are currently running',
    successDescription: 'Models currently loaded into memory',
  })
  .output(PsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiShow = os
  .route({
    method: 'POST',
    path: '/api/show',
    summary: 'Show model details',
    successDescription: 'Model information',
  })
  .input(ShowRequestSchema)
  .output(ShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCreate = os
  .route({
    method: 'POST',
    path: '/api/create',
    summary: 'Create a model',
    successDescription: 'Stream of create status updates',
  })
  .input(CreateRequestSchema)
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiBlobsDigest = os
  .route({
    method: 'POST',
    path: '/api/blobs/{digest}',
    summary: 'Push a blob',
    successDescription: 'Blob already exists',
  })
  .input(v.object({ digest: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCopy = os
  .route({
    method: 'POST',
    path: '/api/copy',
    summary: 'Copy a model',
    successDescription: 'Model successfully copied',
  })
  .input(CopyRequestSchema)
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPull = os
  .route({
    method: 'POST',
    path: '/api/pull',
    summary: 'Pull a model',
    successDescription: 'Pull status updates.',
  })
  .input(PullRequestSchema)
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPush = os
  .route({
    method: 'POST',
    path: '/api/push',
    summary: 'Push a model',
    successDescription: 'Push status updates.',
  })
  .input(PushRequestSchema)
  .output(StatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDelete = os
  .route({
    method: 'DELETE',
    path: '/api/delete',
    summary: 'Delete a model',
    successDescription: 'Model successfully deleted',
  })
  .input(DeleteRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVersion = os
  .route({
    method: 'GET',
    path: '/api/version',
    summary: 'Get version',
    description: 'Retrieve the version of the Ollama',
    successDescription: 'Version information',
  })
  .output(VersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsage = os
  .route({
    method: 'GET',
    path: '/api/usage',
    summary: 'Cloud usage',
    description: 'Usage statistics for cloud inference, web search, and web fetch.',
    successDescription: 'Usage for the selected range and scope.',
  })
  .input(
    v.object({
      range: v.optional(v.optional(v.picklist(['24h', '7d', '30d']), '7d')),
      scope: v.optional(v.optional(v.picklist(['self', 'team']), 'self')),
      group_by: v.optional(v.literal('model')),
    }),
  )
  .output(UsageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBalance = os
  .route({
    method: 'GET',
    path: '/api/balance',
    summary: 'Balance',
    description: 'Check your remaining usage credits.',
    successDescription: 'Current included and purchased balances.',
  })
  .output(BalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
