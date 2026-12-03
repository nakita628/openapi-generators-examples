import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiKeyOperationSchema, ApiKeySchema, GetApiKeyResponseSchema } from '../components'

export const getWaitForApiKey = os
  .route({
    method: 'GET',
    path: '/waitForApiKey',
    tags: ['search'],
    summary: 'Wait for an API key operation',
    description: 'Waits for an API key to be added, updated, or deleted.',
  })
  .input(
    v.object({
      key: v.string(),
      operation: ApiKeyOperationSchema,
      apiKey: v.optional(ApiKeySchema),
    }),
  )
  .output(GetApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
